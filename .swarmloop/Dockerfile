# Run environment of inshop-crm-api-nest: the new stack's toolchain and the legacy API and admin at pinned commits.
FROM ubuntu:22.04

ENV DEBIAN_FRONTEND=noninteractive

ARG NODE_VERSION=22.23.5
# Newest Node that installs the legacy admin's Nuxt 2 (webpack 4) lockfile and builds it without NODE_OPTIONS:
# Node 17 and newer fail the webpack 4 build on OpenSSL 3 (md4 digest), so 16 is the newest that builds.
ARG LEGACY_NODE_VERSION=16.20.2
ARG YARN_VERSION=1.22.22
ARG PLAYWRIGHT_VERSION=1.65.2

RUN apt-get update \
 && apt-get install -y --no-install-recommends ca-certificates curl gnupg git unzip xz-utils \
 && rm -rf /var/lib/apt/lists/*

# PHP 8.1 CLI and FPM with the extensions the legacy API's composer.json and composer.lock require
# (ctype, iconv, intl, mbstring, dom, simplexml, tokenizer, fileinfo, openssl, sodium, json, pdo_pgsql;
# gd is liip/imagine-bundle's default driver, curl and zip serve Composer and the AWS SDK).
# The loop fails the build and names the module when one is missing.
RUN apt-get update \
 && apt-get install -y --no-install-recommends \
      php8.1-cli php8.1-fpm php8.1-common php8.1-pgsql php8.1-intl php8.1-mbstring \
      php8.1-xml php8.1-curl php8.1-gd php8.1-zip \
 && rm -rf /var/lib/apt/lists/* \
 && for module in ctype iconv intl mbstring dom simplexml tokenizer fileinfo openssl sodium json pdo_pgsql; do \
      php -m | grep -qix "$module" || { echo "missing PHP module: $module" >&2; exit 1; }; \
    done
# Composer 2.4.1 (released 2022-08-20) is the release the getcomposer.org installer served on 23.08.2022,
# which the production image inshopgroup/docker-inshop-crm-api-php-fpm-prod:php8.1 installed; it serves only the legacy API's committed composer.lock.
COPY --from=composer:2.4.1 /usr/bin/composer /usr/bin/composer

# PostgreSQL 16 server and client tools from the PGDG repository; no cluster is created
# (force-confold keeps that setting when PGDG upgrades postgresql-common).
RUN apt-get update \
 && apt-get install -y --no-install-recommends postgresql-common \
 && curl -fsSL https://www.postgresql.org/media/keys/ACCC4CF8.asc | gpg --dearmor -o /usr/share/keyrings/pgdg.gpg \
 && echo "deb [signed-by=/usr/share/keyrings/pgdg.gpg] https://apt.postgresql.org/pub/repos/apt jammy-pgdg main" > /etc/apt/sources.list.d/pgdg.list \
 && sed -i 's/^#\?create_main_cluster.*/create_main_cluster = false/' /etc/postgresql-common/createcluster.conf \
 && apt-get update \
 && apt-get install -y --no-install-recommends -o Dpkg::Options::=--force-confold postgresql-16 postgresql-client-16 \
 && rm -rf /var/lib/apt/lists/*
ENV PATH=/usr/lib/postgresql/16/bin:$PATH

RUN apt-get update \
 && apt-get install -y --no-install-recommends nginx libfaketime faketime \
 && rm -rf /var/lib/apt/lists/*

# Node.js 22 LTS with npm as the default node, and the legacy admin's Node with yarn 1 under its own prefix.
RUN case "$(dpkg --print-architecture)" in amd64) NODE_ARCH=x64 ;; arm64) NODE_ARCH=arm64 ;; esac \
 && curl -fsSL "https://nodejs.org/dist/v${NODE_VERSION}/node-v${NODE_VERSION}-linux-${NODE_ARCH}.tar.xz" \
  | tar -xJ -C /usr/local --strip-components=1 \
 && mkdir -p /opt/node-legacy \
 && curl -fsSL "https://nodejs.org/dist/v${LEGACY_NODE_VERSION}/node-v${LEGACY_NODE_VERSION}-linux-${NODE_ARCH}.tar.xz" \
  | tar -xJ -C /opt/node-legacy --strip-components=1 \
 && PATH="/opt/node-legacy/bin:$PATH" npm install -g "yarn@${YARN_VERSION}"
ENV LEGACY_NODE_BIN=/opt/node-legacy/bin

# The run's user owns the PostgreSQL socket directory, so it can run initdb and pg_ctl.
RUN useradd --create-home --uid 1000 --shell /bin/bash sandbox \
 && mkdir -p /var/run/postgresql \
 && chown sandbox:sandbox /var/run/postgresql

ENV PLAYWRIGHT_BROWSERS_PATH=/opt/ms-playwright

# Playwright's Chromium: system libraries as root, the browser into /opt/ms-playwright,
# outside the run caches of .swarmloop.json, so no cache mount hides it.
RUN npx -y playwright@${PLAYWRIGHT_VERSION} install-deps chromium \
 && mkdir -p "$PLAYWRIGHT_BROWSERS_PATH" \
 && chown sandbox:sandbox "$PLAYWRIGHT_BROWSERS_PATH" \
 && rm -rf /var/lib/apt/lists/*
USER sandbox
RUN npx -y playwright@${PLAYWRIGHT_VERSION} install chromium
USER root

# Legacy API and admin at the commits pinned in legacy.lock, the only place that holds them.
COPY legacy.lock /tmp/legacy.lock
RUN . /tmp/legacy.lock \
 && git clone "$LEGACY_API_URL" /opt/legacy/api \
 && git -C /opt/legacy/api checkout --detach "$LEGACY_API_SHA" \
 && test "$(git -C /opt/legacy/api rev-parse HEAD)" = "$LEGACY_API_SHA" \
 && git clone "$LEGACY_ADMIN_URL" /opt/legacy/admin \
 && git -C /opt/legacy/admin checkout --detach "$LEGACY_ADMIN_SHA" \
 && test "$(git -C /opt/legacy/admin rev-parse HEAD)" = "$LEGACY_ADMIN_SHA" \
 && chown -R sandbox:sandbox /opt/legacy

USER sandbox
WORKDIR /opt/legacy/api
# The legacy API installs from its committed composer.lock, unchanged. A failed install ends the step with Composer's own error.
RUN composer install --no-interaction --prefer-dist > /tmp/composer-install.log 2>&1 \
 && cat /tmp/composer-install.log && rm /tmp/composer-install.log \
 || { status=$?; echo "composer install failed (exit $status); Composer's output:" >&2; tail -n 50 /tmp/composer-install.log >&2; exit "$status"; }
WORKDIR /opt/legacy/admin
RUN PATH="$LEGACY_NODE_BIN:$PATH" yarn install --frozen-lockfile

WORKDIR /home/sandbox
