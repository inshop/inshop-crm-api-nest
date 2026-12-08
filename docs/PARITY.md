# Parity coverage list

The list of everything the legacy system has, one row per item, each with a stable id. It is the coverage list of rule 6 of Part 1 of [ARCHITECTURE.md](../ARCHITECTURE.md); the process is in [architecture/parity-coverage.md](../architecture/parity-coverage.md).

Tests that record a row put `[P:<id>]` in their title; the harness writes that id into the golden's `meta.rows`. Recording tasks never edit this file.

## Id forms

| Kind                 | Id form                                                                                         |
| -------------------- | ----------------------------------------------------------------------------------------------- |
| Endpoint             | `api:<METHOD> <path>`, the path as `php bin/console debug:router` prints it (`ANY` stays `ANY`) |
| Entity               | `entity:<Name>`                                                                                 |
| Screen               | `screen:<screen>:<state>`                                                                       |
| Command              | `command:<name>`                                                                                |
| Environment variable | `env:<NAME>`                                                                                    |
| Outside call         | `outside:<name>`                                                                                |
| API access           | `access-api:<group or role>`                                                                    |
| Admin access         | `access-admin:<group or role>`                                                                  |

## Status

`npm run parity:coverage` works out each row's status from the goldens; no row says `recorded` or `pending` in this file.

- `recorded`: a golden's `meta.rows` holds the row's id.
- `pending`: no golden holds it yet.
- `absent`: the item is named in the request but is not in the legacy code. It is the only status kept by hand, in the last section (a Status column). An `absent` row with a golden fails the check.

## Endpoints

One row per endpoint and method of `parity/coverage/legacy-routes.txt` (made by `npm run parity:routes`). The `Item` column is the route name.

| Id                                                            | Item                                        | Area             | Test folder                  |
| ------------------------------------------------------------- | ------------------------------------------- | ---------------- | ---------------------------- |
| `api:ANY /{index}.{_format}`                                  | api_entrypoint                              | docs             | parity/api/docs/             |
| `api:ANY /docs.{_format}`                                     | api_doc                                     | docs             | parity/api/docs/             |
| `api:ANY /contexts/{shortName}.{_format}`                     | api_jsonld_context                          | docs             | parity/api/docs/             |
| `api:GET /documents.{_format}`                                | api_documents_get_collection                | documents        | parity/api/documents/        |
| `api:POST /documents.{_format}`                               | api_documents_post_collection               | documents        | parity/api/documents/        |
| `api:GET /documents/{id}.{_format}`                           | api_documents_get_item                      | documents        | parity/api/documents/        |
| `api:PUT /documents/{id}.{_format}`                           | api_documents_put_item                      | documents        | parity/api/documents/        |
| `api:DELETE /documents/{id}.{_format}`                        | api_documents_delete_item                   | documents        | parity/api/documents/        |
| `api:GET /documents/{id}/files.{_format}`                     | api_documents_files_get_subresource         | documents        | parity/api/documents/        |
| `api:GET /project_statuses.{_format}`                         | api_project_statuses_get_collection         | project_statuses | parity/api/project_statuses/ |
| `api:POST /project_statuses.{_format}`                        | api_project_statuses_post_collection        | project_statuses | parity/api/project_statuses/ |
| `api:GET /project_statuses/{id}.{_format}`                    | api_project_statuses_get_item               | project_statuses | parity/api/project_statuses/ |
| `api:PUT /project_statuses/{id}.{_format}`                    | api_project_statuses_put_item               | project_statuses | parity/api/project_statuses/ |
| `api:DELETE /project_statuses/{id}.{_format}`                 | api_project_statuses_delete_item            | project_statuses | parity/api/project_statuses/ |
| `api:GET /files.{_format}`                                    | api_files_get_collection                    | files            | parity/api/files/            |
| `api:POST /files`                                             | api_files_post_collection                   | files            | parity/api/files/            |
| `api:GET /files/{id}.{_format}`                               | api_files_get_item                          | files            | parity/api/files/            |
| `api:PUT /files/{id}.{_format}`                               | api_files_put_item                          | files            | parity/api/files/            |
| `api:DELETE /files/{id}.{_format}`                            | api_files_delete_item                       | files            | parity/api/files/            |
| `api:GET /projects.{_format}`                                 | api_projects_get_collection                 | projects         | parity/api/projects/         |
| `api:POST /projects.{_format}`                                | api_projects_post_collection                | projects         | parity/api/projects/         |
| `api:GET /projects/{id}.{_format}`                            | api_projects_get_item                       | projects         | parity/api/projects/         |
| `api:PUT /projects/{id}.{_format}`                            | api_projects_put_item                       | projects         | parity/api/projects/         |
| `api:DELETE /projects/{id}.{_format}`                         | api_projects_delete_item                    | projects         | parity/api/projects/         |
| `api:GET /clients.{_format}`                                  | api_clients_get_collection                  | clients          | parity/api/clients/          |
| `api:POST /clients.{_format}`                                 | api_clients_post_collection                 | clients          | parity/api/clients/          |
| `api:POST /frontend/signup`                                   | api_clients_signup_collection               | auth             | parity/api/auth/             |
| `api:GET /clients/{id}.{_format}`                             | api_clients_get_item                        | clients          | parity/api/clients/          |
| `api:PUT /clients/{id}.{_format}`                             | api_clients_put_item                        | clients          | parity/api/clients/          |
| `api:DELETE /clients/{id}.{_format}`                          | api_clients_delete_item                     | clients          | parity/api/clients/          |
| `api:GET /frontend/profile/me`                                | api_clients_clientGet_item                  | auth             | parity/api/auth/             |
| `api:PUT /frontend/profile/me`                                | api_clients_clientPut_item                  | auth             | parity/api/auth/             |
| `api:GET /frontend/login/{token}`                             | api_clients_loginByToken_item               | auth             | parity/api/auth/             |
| `api:POST /frontend/remind/password`                          | api_clients_remindPassword_item             | auth             | parity/api/smoke/            |
| `api:GET /clients/{id}/addresses.{_format}`                   | api_clients_addresses_get_subresource       | clients          | parity/api/clients/          |
| `api:GET /clients/{id}/contacts.{_format}`                    | api_clients_contacts_get_subresource        | clients          | parity/api/clients/          |
| `api:GET /clients/{id}/projects.{_format}`                    | api_clients_projects_get_subresource        | clients          | parity/api/clients/          |
| `api:GET /clients/{id}/documents.{_format}`                   | api_clients_documents_get_subresource       | clients          | parity/api/clients/          |
| `api:GET /clients/{id}/documents/{documents}/files.{_format}` | api_clients_documents_files_get_subresource | clients          | parity/api/clients/          |
| `api:GET /groups.{_format}`                                   | api_groups_get_collection                   | groups           | parity/api/groups/           |
| `api:POST /groups.{_format}`                                  | api_groups_post_collection                  | groups           | parity/api/groups/           |
| `api:GET /groups/{id}.{_format}`                              | api_groups_get_item                         | groups           | parity/api/groups/           |
| `api:PUT /groups/{id}.{_format}`                              | api_groups_put_item                         | groups           | parity/api/groups/           |
| `api:DELETE /groups/{id}.{_format}`                           | api_groups_delete_item                      | groups           | parity/api/groups/           |
| `api:GET /labels.{_format}`                                   | api_labels_get_collection                   | labels           | parity/api/labels/           |
| `api:POST /labels.{_format}`                                  | api_labels_post_collection                  | labels           | parity/api/labels/           |
| `api:GET /labels/{id}.{_format}`                              | api_labels_get_item                         | labels           | parity/api/labels/           |
| `api:PUT /labels/{id}.{_format}`                              | api_labels_put_item                         | labels           | parity/api/labels/           |
| `api:DELETE /labels/{id}.{_format}`                           | api_labels_delete_item                      | labels           | parity/api/labels/           |
| `api:GET /contact_types.{_format}`                            | api_contact_types_get_collection            | contact_types    | parity/api/contact_types/    |
| `api:POST /contact_types.{_format}`                           | api_contact_types_post_collection           | contact_types    | parity/api/contact_types/    |
| `api:GET /contact_types/{id}.{_format}`                       | api_contact_types_get_item                  | contact_types    | parity/api/contact_types/    |
| `api:PUT /contact_types/{id}.{_format}`                       | api_contact_types_put_item                  | contact_types    | parity/api/contact_types/    |
| `api:DELETE /contact_types/{id}.{_format}`                    | api_contact_types_delete_item               | contact_types    | parity/api/contact_types/    |
| `api:GET /languages.{_format}`                                | api_languages_get_collection                | languages        | parity/api/languages/        |
| `api:POST /languages.{_format}`                               | api_languages_post_collection               | languages        | parity/api/languages/        |
| `api:GET /languages/{id}.{_format}`                           | api_languages_get_item                      | languages        | parity/api/languages/        |
| `api:PUT /languages/{id}.{_format}`                           | api_languages_put_item                      | languages        | parity/api/languages/        |
| `api:DELETE /languages/{id}.{_format}`                        | api_languages_delete_item                   | languages        | parity/api/languages/        |
| `api:GET /contacts.{_format}`                                 | api_contacts_get_collection                 | contacts         | parity/api/contacts/         |
| `api:POST /contacts.{_format}`                                | api_contacts_post_collection                | contacts         | parity/api/contacts/         |
| `api:GET /contacts/{id}.{_format}`                            | api_contacts_get_item                       | contacts         | parity/api/contacts/         |
| `api:PUT /contacts/{id}.{_format}`                            | api_contacts_put_item                       | contacts         | parity/api/contacts/         |
| `api:DELETE /contacts/{id}.{_format}`                         | api_contacts_delete_item                    | contacts         | parity/api/contacts/         |
| `api:GET /users.{_format}`                                    | api_users_get_collection                    | users            | parity/api/users/            |
| `api:POST /users.{_format}`                                   | api_users_post_collection                   | users            | parity/api/users/            |
| `api:GET /users/dashboard`                                    | api_users_dashboard_collection              | users            | parity/api/users/            |
| `api:GET /users/{id}.{_format}`                               | api_users_get_item                          | users            | parity/api/users/            |
| `api:PUT /users/{id}.{_format}`                               | api_users_put_item                          | users            | parity/api/users/            |
| `api:DELETE /users/{id}.{_format}`                            | api_users_delete_item                       | users            | parity/api/users/            |
| `api:GET /tasks.{_format}`                                    | api_tasks_get_collection                    | tasks            | parity/api/tasks/            |
| `api:POST /tasks.{_format}`                                   | api_tasks_post_collection                   | tasks            | parity/api/tasks/            |
| `api:GET /tasks/deadline`                                     | api_tasks_deadline_collection               | tasks            | parity/api/tasks/            |
| `api:GET /tasks/{id}.{_format}`                               | api_tasks_get_item                          | tasks            | parity/api/tasks/            |
| `api:PUT /tasks/{id}.{_format}`                               | api_tasks_put_item                          | tasks            | parity/api/tasks/            |
| `api:DELETE /tasks/{id}.{_format}`                            | api_tasks_delete_item                       | tasks            | parity/api/tasks/            |
| `api:GET /modules.{_format}`                                  | api_modules_get_collection                  | modules          | parity/api/modules/          |
| `api:POST /modules.{_format}`                                 | api_modules_post_collection                 | modules          | parity/api/modules/          |
| `api:GET /modules/{id}.{_format}`                             | api_modules_get_item                        | modules          | parity/api/modules/          |
| `api:PUT /modules/{id}.{_format}`                             | api_modules_put_item                        | modules          | parity/api/modules/          |
| `api:DELETE /modules/{id}.{_format}`                          | api_modules_delete_item                     | modules          | parity/api/modules/          |
| `api:GET /countries.{_format}`                                | api_countries_get_collection                | countries        | parity/api/countries/        |
| `api:POST /countries.{_format}`                               | api_countries_post_collection               | countries        | parity/api/countries/        |
| `api:GET /countries/{id}.{_format}`                           | api_countries_get_item                      | countries        | parity/api/countries/        |
| `api:PUT /countries/{id}.{_format}`                           | api_countries_put_item                      | countries        | parity/api/countries/        |
| `api:DELETE /countries/{id}.{_format}`                        | api_countries_delete_item                   | countries        | parity/api/countries/        |
| `api:GET /project_types.{_format}`                            | api_project_types_get_collection            | project_types    | parity/api/project_types/    |
| `api:POST /project_types.{_format}`                           | api_project_types_post_collection           | project_types    | parity/api/project_types/    |
| `api:GET /project_types/{id}.{_format}`                       | api_project_types_get_item                  | project_types    | parity/api/project_types/    |
| `api:PUT /project_types/{id}.{_format}`                       | api_project_types_put_item                  | project_types    | parity/api/project_types/    |
| `api:DELETE /project_types/{id}.{_format}`                    | api_project_types_delete_item               | project_types    | parity/api/project_types/    |
| `api:GET /task_statuses.{_format}`                            | api_task_statuses_get_collection            | task_statuses    | parity/api/task_statuses/    |
| `api:POST /task_statuses.{_format}`                           | api_task_statuses_post_collection           | task_statuses    | parity/api/task_statuses/    |
| `api:GET /task_statuses/{id}.{_format}`                       | api_task_statuses_get_item                  | task_statuses    | parity/api/task_statuses/    |
| `api:PUT /task_statuses/{id}.{_format}`                       | api_task_statuses_put_item                  | task_statuses    | parity/api/task_statuses/    |
| `api:DELETE /task_statuses/{id}.{_format}`                    | api_task_statuses_delete_item               | task_statuses    | parity/api/task_statuses/    |
| `api:GET /roles.{_format}`                                    | api_roles_get_collection                    | roles            | parity/api/smoke/            |
| `api:POST /roles.{_format}`                                   | api_roles_post_collection                   | roles            | parity/api/roles/            |
| `api:GET /roles/{id}.{_format}`                               | api_roles_get_item                          | roles            | parity/api/roles/            |
| `api:PUT /roles/{id}.{_format}`                               | api_roles_put_item                          | roles            | parity/api/roles/            |
| `api:DELETE /roles/{id}.{_format}`                            | api_roles_delete_item                       | roles            | parity/api/roles/            |
| `api:GET /addresses.{_format}`                                | api_addresses_get_collection                | addresses        | parity/api/addresses/        |
| `api:POST /addresses.{_format}`                               | api_addresses_post_collection               | addresses        | parity/api/addresses/        |
| `api:GET /addresses/{id}.{_format}`                           | api_addresses_get_item                      | addresses        | parity/api/addresses/        |
| `api:PUT /addresses/{id}.{_format}`                           | api_addresses_put_item                      | addresses        | parity/api/addresses/        |
| `api:DELETE /addresses/{id}.{_format}`                        | api_addresses_delete_item                   | addresses        | parity/api/addresses/        |
| `api:GET /histories.{_format}`                                | api_histories_get_collection                | histories        | parity/api/histories/        |
| `api:GET /histories/{entity}/{entityId}`                      | api_histories_getEntity_collection          | histories        | parity/api/histories/        |
| `api:GET /histories/{id}.{_format}`                           | api_histories_get_item                      | histories        | parity/api/histories/        |
| `api:POST /login`                                             | login                                       | auth             | parity/api/smoke/            |
| `api:POST /frontend/login`                                    | client_login                                | auth             | parity/api/auth/             |
| `api:ANY /frontend/token/refresh`                             | gesdinet_jwt_refresh_token                  | auth             | parity/api/auth/             |

## Entities

One row per class of the legacy API `src/Entity`. An entity is recorded by the stored state after the scenarios of its area.

| Id                     | Item                         | Area             | Test folder                  |
| ---------------------- | ---------------------------- | ---------------- | ---------------------------- |
| `entity:Address`       | src/Entity/Address.php       | addresses        | parity/api/addresses/        |
| `entity:Client`        | src/Entity/Client.php        | clients          | parity/api/clients/          |
| `entity:Contact`       | src/Entity/Contact.php       | contacts         | parity/api/contacts/         |
| `entity:ContactType`   | src/Entity/ContactType.php   | contact_types    | parity/api/contact_types/    |
| `entity:Country`       | src/Entity/Country.php       | countries        | parity/api/countries/        |
| `entity:Document`      | src/Entity/Document.php      | documents        | parity/api/documents/        |
| `entity:File`          | src/Entity/File.php          | files            | parity/api/files/            |
| `entity:Group`         | src/Entity/Group.php         | groups           | parity/api/groups/           |
| `entity:History`       | src/Entity/History.php       | histories        | parity/api/histories/        |
| `entity:Label`         | src/Entity/Label.php         | labels           | parity/api/labels/           |
| `entity:Language`      | src/Entity/Language.php      | languages        | parity/api/languages/        |
| `entity:Module`        | src/Entity/Module.php        | modules          | parity/api/modules/          |
| `entity:Project`       | src/Entity/Project.php       | projects         | parity/api/projects/         |
| `entity:ProjectStatus` | src/Entity/ProjectStatus.php | project_statuses | parity/api/project_statuses/ |
| `entity:ProjectType`   | src/Entity/ProjectType.php   | project_types    | parity/api/project_types/    |
| `entity:RefreshToken`  | src/Entity/RefreshToken.php  | auth             | parity/api/auth/             |
| `entity:Role`          | src/Entity/Role.php          | roles            | parity/api/roles/            |
| `entity:Task`          | src/Entity/Task.php          | tasks            | parity/api/tasks/            |
| `entity:TaskStatus`    | src/Entity/TaskStatus.php    | task_statuses    | parity/api/task_statuses/    |
| `entity:User`          | src/Entity/User.php          | users            | parity/api/users/            |

## Screens

One row per page of the legacy admin `pages/` and its states. The admin has no search box (`table/ColumnQ.vue` is unused), so search is part of `filter`.

| Id                                     | Item                                                                       | Area           | Test folder                |
| -------------------------------------- | -------------------------------------------------------------------------- | -------------- | -------------------------- |
| `screen:address:list-empty`            | pages/address/: list page with no rows                                     | address        | parity/e2e/address/        |
| `screen:address:list-full`             | pages/address/: list page with rows                                        | address        | parity/e2e/address/        |
| `screen:address:filter`                | pages/address/: column filters of the list                                 | address        | parity/e2e/address/        |
| `screen:address:sort`                  | pages/address/: sortable columns of the list                               | address        | parity/e2e/address/        |
| `screen:address:pagination`            | pages/address/: pages of 30 rows                                           | address        | parity/e2e/address/        |
| `screen:address:create-errors`         | pages/address/: create form with API errors                                | address        | parity/e2e/address/        |
| `screen:address:create-success`        | pages/address/: create form saved                                          | address        | parity/e2e/address/        |
| `screen:address:edit-errors`           | pages/address/: edit form with API errors                                  | address        | parity/e2e/address/        |
| `screen:address:edit-success`          | pages/address/: edit form saved                                            | address        | parity/e2e/address/        |
| `screen:address:show`                  | pages/address/: show page                                                  | address        | parity/e2e/address/        |
| `screen:address:delete-confirm`        | pages/address/: delete from show or edit, after the confirm dialog         | address        | parity/e2e/address/        |
| `screen:client:list-empty`             | pages/client/: list page with no rows                                      | client         | parity/e2e/client/         |
| `screen:client:list-full`              | pages/client/: list page with rows                                         | client         | parity/e2e/client/         |
| `screen:client:filter`                 | pages/client/: column filters of the list                                  | client         | parity/e2e/client/         |
| `screen:client:sort`                   | pages/client/: sortable columns of the list                                | client         | parity/e2e/client/         |
| `screen:client:pagination`             | pages/client/: pages of 30 rows                                            | client         | parity/e2e/client/         |
| `screen:client:create-errors`          | pages/client/: create form with API errors                                 | client         | parity/e2e/client/         |
| `screen:client:create-success`         | pages/client/: create form saved                                           | client         | parity/e2e/client/         |
| `screen:client:edit-errors`            | pages/client/: edit form with API errors                                   | client         | parity/e2e/client/         |
| `screen:client:edit-success`           | pages/client/: edit form saved                                             | client         | parity/e2e/client/         |
| `screen:client:show`                   | pages/client/: show page                                                   | client         | parity/e2e/client/         |
| `screen:client:delete-confirm`         | pages/client/: delete from show or edit, after the confirm dialog          | client         | parity/e2e/client/         |
| `screen:contact:list-empty`            | pages/contact/: list page with no rows                                     | contact        | parity/e2e/contact/        |
| `screen:contact:list-full`             | pages/contact/: list page with rows                                        | contact        | parity/e2e/contact/        |
| `screen:contact:filter`                | pages/contact/: column filters of the list                                 | contact        | parity/e2e/contact/        |
| `screen:contact:sort`                  | pages/contact/: sortable columns of the list                               | contact        | parity/e2e/contact/        |
| `screen:contact:pagination`            | pages/contact/: pages of 30 rows                                           | contact        | parity/e2e/contact/        |
| `screen:contact:create-errors`         | pages/contact/: create form with API errors                                | contact        | parity/e2e/contact/        |
| `screen:contact:create-success`        | pages/contact/: create form saved                                          | contact        | parity/e2e/contact/        |
| `screen:contact:edit-errors`           | pages/contact/: edit form with API errors                                  | contact        | parity/e2e/contact/        |
| `screen:contact:edit-success`          | pages/contact/: edit form saved                                            | contact        | parity/e2e/contact/        |
| `screen:contact:show`                  | pages/contact/: show page                                                  | contact        | parity/e2e/contact/        |
| `screen:contact:delete-confirm`        | pages/contact/: delete from show or edit, after the confirm dialog         | contact        | parity/e2e/contact/        |
| `screen:contact_type:list-empty`       | pages/contact_type/: list page with no rows                                | contact_type   | parity/e2e/contact_type/   |
| `screen:contact_type:list-full`        | pages/contact_type/: list page with rows                                   | contact_type   | parity/e2e/contact_type/   |
| `screen:contact_type:filter`           | pages/contact_type/: column filters of the list                            | contact_type   | parity/e2e/contact_type/   |
| `screen:contact_type:sort`             | pages/contact_type/: sortable columns of the list                          | contact_type   | parity/e2e/contact_type/   |
| `screen:contact_type:pagination`       | pages/contact_type/: pages of 30 rows                                      | contact_type   | parity/e2e/contact_type/   |
| `screen:contact_type:create-errors`    | pages/contact_type/: create form with API errors                           | contact_type   | parity/e2e/contact_type/   |
| `screen:contact_type:create-success`   | pages/contact_type/: create form saved                                     | contact_type   | parity/e2e/contact_type/   |
| `screen:contact_type:edit-errors`      | pages/contact_type/: edit form with API errors                             | contact_type   | parity/e2e/contact_type/   |
| `screen:contact_type:edit-success`     | pages/contact_type/: edit form saved                                       | contact_type   | parity/e2e/contact_type/   |
| `screen:contact_type:show`             | pages/contact_type/: show page                                             | contact_type   | parity/e2e/contact_type/   |
| `screen:contact_type:delete-confirm`   | pages/contact_type/: delete from show or edit, after the confirm dialog    | contact_type   | parity/e2e/contact_type/   |
| `screen:country:list-empty`            | pages/country/: list page with no rows                                     | country        | parity/e2e/country/        |
| `screen:country:list-full`             | pages/country/: list page with rows                                        | country        | parity/e2e/country/        |
| `screen:country:filter`                | pages/country/: column filters of the list                                 | country        | parity/e2e/country/        |
| `screen:country:sort`                  | pages/country/: sortable columns of the list                               | country        | parity/e2e/country/        |
| `screen:country:pagination`            | pages/country/: pages of 30 rows                                           | country        | parity/e2e/country/        |
| `screen:country:create-errors`         | pages/country/: create form with API errors                                | country        | parity/e2e/country/        |
| `screen:country:create-success`        | pages/country/: create form saved                                          | country        | parity/e2e/country/        |
| `screen:country:edit-errors`           | pages/country/: edit form with API errors                                  | country        | parity/e2e/country/        |
| `screen:country:edit-success`          | pages/country/: edit form saved                                            | country        | parity/e2e/country/        |
| `screen:country:show`                  | pages/country/: show page                                                  | country        | parity/e2e/country/        |
| `screen:country:delete-confirm`        | pages/country/: delete from show or edit, after the confirm dialog         | country        | parity/e2e/country/        |
| `screen:document:list-empty`           | pages/document/: list page with no rows                                    | document       | parity/e2e/document/       |
| `screen:document:list-full`            | pages/document/: list page with rows                                       | document       | parity/e2e/document/       |
| `screen:document:filter`               | pages/document/: column filters of the list                                | document       | parity/e2e/document/       |
| `screen:document:sort`                 | pages/document/: sortable columns of the list                              | document       | parity/e2e/document/       |
| `screen:document:pagination`           | pages/document/: pages of 30 rows                                          | document       | parity/e2e/document/       |
| `screen:document:create-errors`        | pages/document/: create form with API errors                               | document       | parity/e2e/document/       |
| `screen:document:create-success`       | pages/document/: create form saved                                         | document       | parity/e2e/document/       |
| `screen:document:edit-errors`          | pages/document/: edit form with API errors                                 | document       | parity/e2e/document/       |
| `screen:document:edit-success`         | pages/document/: edit form saved                                           | document       | parity/e2e/document/       |
| `screen:document:show`                 | pages/document/: show page                                                 | document       | parity/e2e/document/       |
| `screen:document:delete-confirm`       | pages/document/: delete from show or edit, after the confirm dialog        | document       | parity/e2e/document/       |
| `screen:group:list-empty`              | pages/group/: list page with no rows                                       | group          | parity/e2e/group/          |
| `screen:group:list-full`               | pages/group/: list page with rows                                          | group          | parity/e2e/group/          |
| `screen:group:filter`                  | pages/group/: column filters of the list                                   | group          | parity/e2e/group/          |
| `screen:group:sort`                    | pages/group/: sortable columns of the list                                 | group          | parity/e2e/group/          |
| `screen:group:pagination`              | pages/group/: pages of 30 rows                                             | group          | parity/e2e/group/          |
| `screen:group:create-errors`           | pages/group/: create form with API errors                                  | group          | parity/e2e/group/          |
| `screen:group:create-success`          | pages/group/: create form saved                                            | group          | parity/e2e/group/          |
| `screen:group:edit-errors`             | pages/group/: edit form with API errors                                    | group          | parity/e2e/group/          |
| `screen:group:edit-success`            | pages/group/: edit form saved                                              | group          | parity/e2e/group/          |
| `screen:group:show`                    | pages/group/: show page                                                    | group          | parity/e2e/group/          |
| `screen:group:delete-confirm`          | pages/group/: delete from show or edit, after the confirm dialog           | group          | parity/e2e/group/          |
| `screen:label:list-empty`              | pages/label/: list page with no rows                                       | label          | parity/e2e/label/          |
| `screen:label:list-full`               | pages/label/: list page with rows                                          | label          | parity/e2e/label/          |
| `screen:label:filter`                  | pages/label/: column filters of the list                                   | label          | parity/e2e/label/          |
| `screen:label:sort`                    | pages/label/: sortable columns of the list                                 | label          | parity/e2e/label/          |
| `screen:label:pagination`              | pages/label/: pages of 30 rows                                             | label          | parity/e2e/label/          |
| `screen:label:create-errors`           | pages/label/: create form with API errors                                  | label          | parity/e2e/label/          |
| `screen:label:create-success`          | pages/label/: create form saved                                            | label          | parity/e2e/label/          |
| `screen:label:edit-errors`             | pages/label/: edit form with API errors                                    | label          | parity/e2e/label/          |
| `screen:label:edit-success`            | pages/label/: edit form saved                                              | label          | parity/e2e/label/          |
| `screen:label:show`                    | pages/label/: show page                                                    | label          | parity/e2e/label/          |
| `screen:label:delete-confirm`          | pages/label/: delete from show or edit, after the confirm dialog           | label          | parity/e2e/label/          |
| `screen:project:list-empty`            | pages/project/: list page with no rows                                     | project        | parity/e2e/project/        |
| `screen:project:list-full`             | pages/project/: list page with rows                                        | project        | parity/e2e/project/        |
| `screen:project:filter`                | pages/project/: column filters of the list                                 | project        | parity/e2e/project/        |
| `screen:project:sort`                  | pages/project/: sortable columns of the list                               | project        | parity/e2e/project/        |
| `screen:project:pagination`            | pages/project/: pages of 30 rows                                           | project        | parity/e2e/project/        |
| `screen:project:create-errors`         | pages/project/: create form with API errors                                | project        | parity/e2e/project/        |
| `screen:project:create-success`        | pages/project/: create form saved                                          | project        | parity/e2e/project/        |
| `screen:project:edit-errors`           | pages/project/: edit form with API errors                                  | project        | parity/e2e/project/        |
| `screen:project:edit-success`          | pages/project/: edit form saved                                            | project        | parity/e2e/project/        |
| `screen:project:show`                  | pages/project/: show page                                                  | project        | parity/e2e/project/        |
| `screen:project:delete-confirm`        | pages/project/: delete from show or edit, after the confirm dialog         | project        | parity/e2e/project/        |
| `screen:project_status:list-empty`     | pages/project_status/: list page with no rows                              | project_status | parity/e2e/project_status/ |
| `screen:project_status:list-full`      | pages/project_status/: list page with rows                                 | project_status | parity/e2e/project_status/ |
| `screen:project_status:filter`         | pages/project_status/: column filters of the list                          | project_status | parity/e2e/project_status/ |
| `screen:project_status:sort`           | pages/project_status/: sortable columns of the list                        | project_status | parity/e2e/project_status/ |
| `screen:project_status:pagination`     | pages/project_status/: pages of 30 rows                                    | project_status | parity/e2e/project_status/ |
| `screen:project_status:create-errors`  | pages/project_status/: create form with API errors                         | project_status | parity/e2e/project_status/ |
| `screen:project_status:create-success` | pages/project_status/: create form saved                                   | project_status | parity/e2e/project_status/ |
| `screen:project_status:edit-errors`    | pages/project_status/: edit form with API errors                           | project_status | parity/e2e/project_status/ |
| `screen:project_status:edit-success`   | pages/project_status/: edit form saved                                     | project_status | parity/e2e/project_status/ |
| `screen:project_status:show`           | pages/project_status/: show page                                           | project_status | parity/e2e/project_status/ |
| `screen:project_status:delete-confirm` | pages/project_status/: delete from show or edit, after the confirm dialog  | project_status | parity/e2e/project_status/ |
| `screen:project_type:list-empty`       | pages/project_type/: list page with no rows                                | project_type   | parity/e2e/project_type/   |
| `screen:project_type:list-full`        | pages/project_type/: list page with rows                                   | project_type   | parity/e2e/project_type/   |
| `screen:project_type:filter`           | pages/project_type/: column filters of the list                            | project_type   | parity/e2e/project_type/   |
| `screen:project_type:sort`             | pages/project_type/: sortable columns of the list                          | project_type   | parity/e2e/project_type/   |
| `screen:project_type:pagination`       | pages/project_type/: pages of 30 rows                                      | project_type   | parity/e2e/project_type/   |
| `screen:project_type:create-errors`    | pages/project_type/: create form with API errors                           | project_type   | parity/e2e/project_type/   |
| `screen:project_type:create-success`   | pages/project_type/: create form saved                                     | project_type   | parity/e2e/project_type/   |
| `screen:project_type:edit-errors`      | pages/project_type/: edit form with API errors                             | project_type   | parity/e2e/project_type/   |
| `screen:project_type:edit-success`     | pages/project_type/: edit form saved                                       | project_type   | parity/e2e/project_type/   |
| `screen:project_type:show`             | pages/project_type/: show page                                             | project_type   | parity/e2e/project_type/   |
| `screen:project_type:delete-confirm`   | pages/project_type/: delete from show or edit, after the confirm dialog    | project_type   | parity/e2e/project_type/   |
| `screen:task:list-empty`               | pages/task/: list page with no rows                                        | task           | parity/e2e/task/           |
| `screen:task:list-full`                | pages/task/: list page with rows                                           | task           | parity/e2e/task/           |
| `screen:task:filter`                   | pages/task/: column filters of the list                                    | task           | parity/e2e/task/           |
| `screen:task:sort`                     | pages/task/: sortable columns of the list                                  | task           | parity/e2e/task/           |
| `screen:task:pagination`               | pages/task/: pages of 30 rows                                              | task           | parity/e2e/task/           |
| `screen:task:create-errors`            | pages/task/: create form with API errors                                   | task           | parity/e2e/task/           |
| `screen:task:create-success`           | pages/task/: create form saved                                             | task           | parity/e2e/task/           |
| `screen:task:edit-errors`              | pages/task/: edit form with API errors                                     | task           | parity/e2e/task/           |
| `screen:task:edit-success`             | pages/task/: edit form saved                                               | task           | parity/e2e/task/           |
| `screen:task:show`                     | pages/task/: show page                                                     | task           | parity/e2e/task/           |
| `screen:task:delete-confirm`           | pages/task/: delete from show or edit, after the confirm dialog            | task           | parity/e2e/task/           |
| `screen:task_status:list-empty`        | pages/task_status/: list page with no rows                                 | task_status    | parity/e2e/task_status/    |
| `screen:task_status:list-full`         | pages/task_status/: list page with rows                                    | task_status    | parity/e2e/task_status/    |
| `screen:task_status:filter`            | pages/task_status/: column filters of the list                             | task_status    | parity/e2e/task_status/    |
| `screen:task_status:sort`              | pages/task_status/: sortable columns of the list                           | task_status    | parity/e2e/task_status/    |
| `screen:task_status:pagination`        | pages/task_status/: pages of 30 rows                                       | task_status    | parity/e2e/task_status/    |
| `screen:task_status:create-errors`     | pages/task_status/: create form with API errors                            | task_status    | parity/e2e/task_status/    |
| `screen:task_status:create-success`    | pages/task_status/: create form saved                                      | task_status    | parity/e2e/task_status/    |
| `screen:task_status:edit-errors`       | pages/task_status/: edit form with API errors                              | task_status    | parity/e2e/task_status/    |
| `screen:task_status:edit-success`      | pages/task_status/: edit form saved                                        | task_status    | parity/e2e/task_status/    |
| `screen:task_status:show`              | pages/task_status/: show page                                              | task_status    | parity/e2e/task_status/    |
| `screen:task_status:delete-confirm`    | pages/task_status/: delete from show or edit, after the confirm dialog     | task_status    | parity/e2e/task_status/    |
| `screen:user:list-empty`               | pages/user/: list page with no rows                                        | user           | parity/e2e/user/           |
| `screen:user:list-full`                | pages/user/: list page with rows                                           | user           | parity/e2e/user/           |
| `screen:user:filter`                   | pages/user/: column filters of the list                                    | user           | parity/e2e/user/           |
| `screen:user:sort`                     | pages/user/: sortable columns of the list                                  | user           | parity/e2e/user/           |
| `screen:user:pagination`               | pages/user/: pages of 30 rows                                              | user           | parity/e2e/user/           |
| `screen:user:create-errors`            | pages/user/: create form with API errors                                   | user           | parity/e2e/user/           |
| `screen:user:create-success`           | pages/user/: create form saved                                             | user           | parity/e2e/user/           |
| `screen:user:edit-errors`              | pages/user/: edit form with API errors                                     | user           | parity/e2e/user/           |
| `screen:user:edit-success`             | pages/user/: edit form saved                                               | user           | parity/e2e/user/           |
| `screen:user:show`                     | pages/user/: show page                                                     | user           | parity/e2e/user/           |
| `screen:user:delete-confirm`           | pages/user/: delete from show or edit, after the confirm dialog            | user           | parity/e2e/user/           |
| `screen:client:address-modal`          | pages/client/ModalAddressForm.vue: address added from the client edit page | client         | parity/e2e/client/         |
| `screen:client:contact-modal`          | pages/client/ModalContactForm.vue: contact added from the client edit page | client         | parity/e2e/client/         |
| `screen:document:files-table`          | pages/document/FilesTable.vue: files of a document                         | document       | parity/e2e/document/       |
| `screen:history:list-empty`            | pages/history.vue: list with no rows                                       | history        | parity/e2e/history/        |
| `screen:history:list-full`             | pages/history.vue: list with rows                                          | history        | parity/e2e/history/        |
| `screen:history:filter`                | pages/history.vue: column filters                                          | history        | parity/e2e/history/        |
| `screen:history:sort`                  | pages/history.vue: sortable columns                                        | history        | parity/e2e/history/        |
| `screen:history:pagination`            | pages/history.vue: pages of 30 rows                                        | history        | parity/e2e/history/        |
| `screen:calendar:empty`                | pages/calendar.vue: month with no events                                   | calendar       | parity/e2e/calendar/       |
| `screen:calendar:events`               | pages/calendar.vue: month with events and navigation                       | calendar       | parity/e2e/calendar/       |
| `screen:dashboard:empty`               | pages/dashboard.vue: charts with no data                                   | dashboard      | parity/e2e/dashboard/      |
| `screen:dashboard:charts`              | pages/dashboard.vue: charts with data                                      | dashboard      | parity/e2e/dashboard/      |
| `screen:login:form`                    | pages/index.vue: the sign-in form                                          | login          | parity/e2e/login/          |
| `screen:login:errors`                  | pages/index.vue: sign-in refused                                           | login          | parity/e2e/login/          |
| `screen:login:success`                 | pages/index.vue: signed in, redirect to /dashboard                         | login          | parity/e2e/login/          |
| `screen:login:redirect`                | middleware/authenticated.js: a page without a valid token goes to /        | login          | parity/e2e/login/          |

## Commands

The legacy API defines no command of its own (there is no `src/Command`). The rows are the console commands its `setup.sh` runs and its `composer.json` auto-scripts run. The commented `lexik:jwt:generate-keypair` line of `setup.sh` is not run.

| Id                                   | Item                                                       | Area    | Test folder               |
| ------------------------------------ | ---------------------------------------------------------- | ------- | ------------------------- |
| `command:make:entity`                | `setup.sh`: `make:entity App --regenerate -n`              | console | parity/scenarios/console/ |
| `command:doctrine:database:drop`     | `setup.sh`: `--if-exists --force`                          | console | parity/scenarios/console/ |
| `command:doctrine:database:create`   | `setup.sh`                                                 | console | parity/scenarios/console/ |
| `command:doctrine:schema:update`     | `setup.sh`: `--force`                                      | console | parity/scenarios/console/ |
| `command:doctrine:schema:validate`   | `setup.sh`                                                 | console | parity/scenarios/console/ |
| `command:doctrine:migration:migrate` | `setup.sh`: `--no-interaction`                             | console | parity/scenarios/console/ |
| `command:doctrine:fixtures:load`     | `setup.sh`: `--append`                                     | console | parity/scenarios/console/ |
| `command:cache:clear`                | `composer.json` auto-scripts, run after install and update | console | parity/scenarios/console/ |
| `command:assets:install`             | `composer.json` auto-scripts, run after install and update | console | parity/scenarios/console/ |

## Environment variables

Every variable of the legacy API `.env`, of the admin `.env.dist` and of `process.env` in the admin `nuxt.config.js`, and the variables the API config reads that `.env` does not set.

| Id                                   | Item                                                                                     | Area   | Test folder              |
| ------------------------------------ | ---------------------------------------------------------------------------------------- | ------ | ------------------------ |
| `env:PORT_DATABASE`                  | API `.env`: host port of the database container                                          | config | parity/scenarios/config/ |
| `env:PORT_API`                       | API `.env`: host port of the API container                                               | config | parity/scenarios/config/ |
| `env:PORT_ELASTIC`                   | API `.env`: host port of Elasticsearch; used by nothing else                             | config | parity/scenarios/config/ |
| `env:APP_ENV`                        | API `.env`: Symfony environment                                                          | config | parity/scenarios/config/ |
| `env:APP_SECRET`                     | API `.env`: Symfony secret                                                               | config | parity/scenarios/config/ |
| `env:TRUSTED_PROXIES`                | API `.env`: trusted proxies                                                              | config | parity/scenarios/config/ |
| `env:TRUSTED_HOSTS`                  | API `.env`: trusted hosts                                                                | config | parity/scenarios/config/ |
| `env:CORS_ALLOW_ORIGIN`              | API `.env`: CORS origin pattern                                                          | config | parity/scenarios/config/ |
| `env:DATABASE_URL`                   | API `.env`: database URL (empty)                                                         | config | parity/scenarios/config/ |
| `env:DATABASE_DRIVER`                | API `.env`: Doctrine driver                                                              | config | parity/scenarios/config/ |
| `env:DATABASE_HOST`                  | API `.env`: database host                                                                | config | parity/scenarios/config/ |
| `env:DATABASE_PORT`                  | API `.env`: database port                                                                | config | parity/scenarios/config/ |
| `env:DATABASE_NAME`                  | API `.env`: database name                                                                | config | parity/scenarios/config/ |
| `env:DATABASE_USER`                  | API `.env`: database user                                                                | config | parity/scenarios/config/ |
| `env:DATABASE_PASSWORD`              | API `.env`: database password                                                            | config | parity/scenarios/config/ |
| `env:JWT_PASSPHRASE`                 | API `.env`: passphrase of the JWT key                                                    | config | parity/scenarios/config/ |
| `env:COMPOSE_PROJECT_NAME`           | API `.env`: docker compose project name                                                  | config | parity/scenarios/config/ |
| `env:CLIENT_URL`                     | API `.env`: URL of the client site, for links in mails                                   | config | parity/scenarios/config/ |
| `env:GOOGLE_API_KEY`                 | API `.env`: not read by any code                                                         | config | parity/scenarios/config/ |
| `env:GOOGLE_CLIENT_ID`               | API `.env`: not read by any code                                                         | config | parity/scenarios/config/ |
| `env:GOOGLE_CLIENT_SECRET`           | API `.env`: not read by any code                                                         | config | parity/scenarios/config/ |
| `env:AWS_S3_ACCESS_ID`               | API `.env`: not read by any code                                                         | config | parity/scenarios/config/ |
| `env:AWS_S3_ACCESS_SECRET`           | API `.env`: not read by any code                                                         | config | parity/scenarios/config/ |
| `env:AWS_S3_BUCKET_FILE_NAME`        | API `.env`: not read by any code                                                         | config | parity/scenarios/config/ |
| `env:AWS_S3_BUCKET_IMAGE_NAME`       | API `.env`: not read by any code                                                         | config | parity/scenarios/config/ |
| `env:AWS_S3_BUCKET_REGION`           | API `.env`: not read by any code                                                         | config | parity/scenarios/config/ |
| `env:SEND_EMAIL_TO`                  | API `.env`: not read by any code                                                         | config | parity/scenarios/config/ |
| `env:MAILER_DSN`                     | API config: config/packages/mailer.yaml; not in `.env`                                   | config | parity/scenarios/config/ |
| `env:JWT_SECRET_KEY`                 | API config: config/packages/lexik_jwt_authentication.yaml, commented out; not in `.env`  | config | parity/scenarios/config/ |
| `env:JWT_PUBLIC_KEY`                 | API config: config/packages/lexik_jwt_authentication.yaml, commented out; not in `.env`  | config | parity/scenarios/config/ |
| `env:TEST_TOKEN`                     | API config: `%env(default::TEST_TOKEN)%` in config; not in `.env`                        | config | parity/scenarios/config/ |
| `env:CROWDIN_DSN`                    | API config: config/packages/translation.yaml, commented out; not in `.env`               | config | parity/scenarios/config/ |
| `env:LOCO_DSN`                       | API config: config/packages/translation.yaml, commented out; not in `.env`               | config | parity/scenarios/config/ |
| `env:LOKALISE_DSN`                   | API config: config/packages/translation.yaml, commented out; not in `.env`               | config | parity/scenarios/config/ |
| `env:NUXT_ENV_API_URL`               | Admin `.env.dist`; base URL of every API call                                            | config | parity/scenarios/config/ |
| `env:NUXT_ENV_API_PROXY_URL`         | Admin `.env.dist` and `nuxt.config.js` (`process.env`); target of the `/api/proxy` proxy | config | parity/scenarios/config/ |
| `env:NUXT_ENV_APP_GA`                | Admin `.env.dist`; not read by any code                                                  | config | parity/scenarios/config/ |
| `env:NUXT_ENV_APP_SENTRY_PUBLIC_KEY` | Admin `.env.dist`; not read by any code                                                  | config | parity/scenarios/config/ |
| `env:NUXT_ENV_APP_SENTRY_PROJECT_ID` | Admin `.env.dist`; not read by any code                                                  | config | parity/scenarios/config/ |
| `env:NUXT_ENV_APP_SENTRY_SERVER`     | Admin `.env.dist`; not read by any code                                                  | config | parity/scenarios/config/ |
| `env:NUXT_ENV_APP_SENTRY_PROTOCOL`   | Admin `.env.dist`; not read by any code                                                  | config | parity/scenarios/config/ |

## Outside calls

Calls from the legacy system to something outside the PHP process. The ones named in the request that the code does not have are in the last section.

| Id                     | Item                                                                                                                   | Area  | Test folder             |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------- | ----- | ----------------------- |
| `outside:mail`         | mail through `src/Service/Email/EmailSender.php` (Symfony Mailer, `MAILER_DSN`), sent by signup and remind-password    | mail  | parity/scenarios/mail/  |
| `outside:file-storage` | file storage: `vich_uploader` mapping `files` over `oneup_flysystem` filesystem `default` (local adapter, `var/files`) | files | parity/scenarios/files/ |
| `outside:liip-imagine` | `liip/imagine-bundle`: only the two service aliases in `config/services.yaml`; no `liip_imagine` config                | files | parity/scenarios/files/ |
| `outside:jwt-keys`     | JWT signing keys read from `config/jwt/` by `lexik_jwt_authentication`                                                 | auth  | parity/api/auth/        |

## Access

One row per group and role of the harness login helpers (`parity/harness/auth/principals.ts`): the group Demo and every role it holds. The admin signs in through the API `POST /login`, so the admin rows use the same group and roles as the API rows.

| Id                                        | Item                                                     | Area   | Test folder        |
| ----------------------------------------- | -------------------------------------------------------- | ------ | ------------------ |
| `access-api:Demo`                         | group Demo, which holds every role                       | access | parity/api/access/ |
| `access-api:ROLE_ADDRESS_LIST`            | role ROLE_ADDRESS_LIST (Address, List)                   | access | parity/api/access/ |
| `access-api:ROLE_ADDRESS_CREATE`          | role ROLE_ADDRESS_CREATE (Address, Create)               | access | parity/api/access/ |
| `access-api:ROLE_ADDRESS_SHOW`            | role ROLE_ADDRESS_SHOW (Address, Show)                   | access | parity/api/access/ |
| `access-api:ROLE_ADDRESS_UPDATE`          | role ROLE_ADDRESS_UPDATE (Address, Update)               | access | parity/api/access/ |
| `access-api:ROLE_ADDRESS_DELETE`          | role ROLE_ADDRESS_DELETE (Address, Delete)               | access | parity/api/access/ |
| `access-api:ROLE_CLIENT_LIST`             | role ROLE_CLIENT_LIST (Client, List)                     | access | parity/api/access/ |
| `access-api:ROLE_CLIENT_CREATE`           | role ROLE_CLIENT_CREATE (Client, Create)                 | access | parity/api/access/ |
| `access-api:ROLE_CLIENT_SHOW`             | role ROLE_CLIENT_SHOW (Client, Show)                     | access | parity/api/access/ |
| `access-api:ROLE_CLIENT_UPDATE`           | role ROLE_CLIENT_UPDATE (Client, Update)                 | access | parity/api/access/ |
| `access-api:ROLE_CLIENT_DELETE`           | role ROLE_CLIENT_DELETE (Client, Delete)                 | access | parity/api/access/ |
| `access-api:ROLE_CONTACT_LIST`            | role ROLE_CONTACT_LIST (Contact, List)                   | access | parity/api/access/ |
| `access-api:ROLE_CONTACT_CREATE`          | role ROLE_CONTACT_CREATE (Contact, Create)               | access | parity/api/access/ |
| `access-api:ROLE_CONTACT_SHOW`            | role ROLE_CONTACT_SHOW (Contact, Show)                   | access | parity/api/access/ |
| `access-api:ROLE_CONTACT_UPDATE`          | role ROLE_CONTACT_UPDATE (Contact, Update)               | access | parity/api/access/ |
| `access-api:ROLE_CONTACT_DELETE`          | role ROLE_CONTACT_DELETE (Contact, Delete)               | access | parity/api/access/ |
| `access-api:ROLE_CONTACT_TYPE_LIST`       | role ROLE_CONTACT_TYPE_LIST (Contact type, List)         | access | parity/api/access/ |
| `access-api:ROLE_CONTACT_TYPE_CREATE`     | role ROLE_CONTACT_TYPE_CREATE (Contact type, Create)     | access | parity/api/access/ |
| `access-api:ROLE_CONTACT_TYPE_SHOW`       | role ROLE_CONTACT_TYPE_SHOW (Contact type, Show)         | access | parity/api/access/ |
| `access-api:ROLE_CONTACT_TYPE_UPDATE`     | role ROLE_CONTACT_TYPE_UPDATE (Contact type, Update)     | access | parity/api/access/ |
| `access-api:ROLE_CONTACT_TYPE_DELETE`     | role ROLE_CONTACT_TYPE_DELETE (Contact type, Delete)     | access | parity/api/access/ |
| `access-api:ROLE_COUNTRY_LIST`            | role ROLE_COUNTRY_LIST (Country, List)                   | access | parity/api/access/ |
| `access-api:ROLE_COUNTRY_CREATE`          | role ROLE_COUNTRY_CREATE (Country, Create)               | access | parity/api/access/ |
| `access-api:ROLE_COUNTRY_SHOW`            | role ROLE_COUNTRY_SHOW (Country, Show)                   | access | parity/api/access/ |
| `access-api:ROLE_COUNTRY_UPDATE`          | role ROLE_COUNTRY_UPDATE (Country, Update)               | access | parity/api/access/ |
| `access-api:ROLE_COUNTRY_DELETE`          | role ROLE_COUNTRY_DELETE (Country, Delete)               | access | parity/api/access/ |
| `access-api:ROLE_DOCUMENT_LIST`           | role ROLE_DOCUMENT_LIST (Document, List)                 | access | parity/api/access/ |
| `access-api:ROLE_DOCUMENT_CREATE`         | role ROLE_DOCUMENT_CREATE (Document, Create)             | access | parity/api/access/ |
| `access-api:ROLE_DOCUMENT_SHOW`           | role ROLE_DOCUMENT_SHOW (Document, Show)                 | access | parity/api/access/ |
| `access-api:ROLE_DOCUMENT_UPDATE`         | role ROLE_DOCUMENT_UPDATE (Document, Update)             | access | parity/api/access/ |
| `access-api:ROLE_DOCUMENT_DELETE`         | role ROLE_DOCUMENT_DELETE (Document, Delete)             | access | parity/api/access/ |
| `access-api:ROLE_LABEL_LIST`              | role ROLE_LABEL_LIST (Label, List)                       | access | parity/api/access/ |
| `access-api:ROLE_LABEL_CREATE`            | role ROLE_LABEL_CREATE (Label, Create)                   | access | parity/api/access/ |
| `access-api:ROLE_LABEL_SHOW`              | role ROLE_LABEL_SHOW (Label, Show)                       | access | parity/api/access/ |
| `access-api:ROLE_LABEL_UPDATE`            | role ROLE_LABEL_UPDATE (Label, Update)                   | access | parity/api/access/ |
| `access-api:ROLE_LABEL_DELETE`            | role ROLE_LABEL_DELETE (Label, Delete)                   | access | parity/api/access/ |
| `access-api:ROLE_FILE_LIST`               | role ROLE_FILE_LIST (File, List)                         | access | parity/api/access/ |
| `access-api:ROLE_FILE_CREATE`             | role ROLE_FILE_CREATE (File, Create)                     | access | parity/api/access/ |
| `access-api:ROLE_FILE_SHOW`               | role ROLE_FILE_SHOW (File, Show)                         | access | parity/api/access/ |
| `access-api:ROLE_FILE_UPDATE`             | role ROLE_FILE_UPDATE (File, Update)                     | access | parity/api/access/ |
| `access-api:ROLE_FILE_DELETE`             | role ROLE_FILE_DELETE (File, Delete)                     | access | parity/api/access/ |
| `access-api:ROLE_FILE_DOWNLOAD`           | role ROLE_FILE_DOWNLOAD (File, Download)                 | access | parity/api/access/ |
| `access-api:ROLE_GROUP_LIST`              | role ROLE_GROUP_LIST (Group, List)                       | access | parity/api/access/ |
| `access-api:ROLE_GROUP_CREATE`            | role ROLE_GROUP_CREATE (Group, Create)                   | access | parity/api/access/ |
| `access-api:ROLE_GROUP_SHOW`              | role ROLE_GROUP_SHOW (Group, Show)                       | access | parity/api/access/ |
| `access-api:ROLE_GROUP_UPDATE`            | role ROLE_GROUP_UPDATE (Group, Update)                   | access | parity/api/access/ |
| `access-api:ROLE_GROUP_DELETE`            | role ROLE_GROUP_DELETE (Group, Delete)                   | access | parity/api/access/ |
| `access-api:ROLE_HISTORY_LIST`            | role ROLE_HISTORY_LIST (History, List)                   | access | parity/api/access/ |
| `access-api:ROLE_MODULE_LIST`             | role ROLE_MODULE_LIST (Module, List)                     | access | parity/api/access/ |
| `access-api:ROLE_MODULE_CREATE`           | role ROLE_MODULE_CREATE (Module, Create)                 | access | parity/api/access/ |
| `access-api:ROLE_MODULE_SHOW`             | role ROLE_MODULE_SHOW (Module, Show)                     | access | parity/api/access/ |
| `access-api:ROLE_MODULE_UPDATE`           | role ROLE_MODULE_UPDATE (Module, Update)                 | access | parity/api/access/ |
| `access-api:ROLE_MODULE_DELETE`           | role ROLE_MODULE_DELETE (Module, Delete)                 | access | parity/api/access/ |
| `access-api:ROLE_PROJECT_LIST`            | role ROLE_PROJECT_LIST (Project, List)                   | access | parity/api/access/ |
| `access-api:ROLE_PROJECT_CREATE`          | role ROLE_PROJECT_CREATE (Project, Create)               | access | parity/api/access/ |
| `access-api:ROLE_PROJECT_SHOW`            | role ROLE_PROJECT_SHOW (Project, Show)                   | access | parity/api/access/ |
| `access-api:ROLE_PROJECT_UPDATE`          | role ROLE_PROJECT_UPDATE (Project, Update)               | access | parity/api/access/ |
| `access-api:ROLE_PROJECT_DELETE`          | role ROLE_PROJECT_DELETE (Project, Delete)               | access | parity/api/access/ |
| `access-api:ROLE_PROJECT_STATUS_LIST`     | role ROLE_PROJECT_STATUS_LIST (Project status, List)     | access | parity/api/access/ |
| `access-api:ROLE_PROJECT_STATUS_CREATE`   | role ROLE_PROJECT_STATUS_CREATE (Project status, Create) | access | parity/api/access/ |
| `access-api:ROLE_PROJECT_STATUS_SHOW`     | role ROLE_PROJECT_STATUS_SHOW (Project status, Show)     | access | parity/api/access/ |
| `access-api:ROLE_PROJECT_STATUS_UPDATE`   | role ROLE_PROJECT_STATUS_UPDATE (Project status, Update) | access | parity/api/access/ |
| `access-api:ROLE_PROJECT_STATUS_DELETE`   | role ROLE_PROJECT_STATUS_DELETE (Project status, Delete) | access | parity/api/access/ |
| `access-api:ROLE_PROJECT_TYPE_LIST`       | role ROLE_PROJECT_TYPE_LIST (Project type, List)         | access | parity/api/access/ |
| `access-api:ROLE_PROJECT_TYPE_CREATE`     | role ROLE_PROJECT_TYPE_CREATE (Project type, Create)     | access | parity/api/access/ |
| `access-api:ROLE_PROJECT_TYPE_SHOW`       | role ROLE_PROJECT_TYPE_SHOW (Project type, Show)         | access | parity/api/access/ |
| `access-api:ROLE_PROJECT_TYPE_UPDATE`     | role ROLE_PROJECT_TYPE_UPDATE (Project type, Update)     | access | parity/api/access/ |
| `access-api:ROLE_PROJECT_TYPE_DELETE`     | role ROLE_PROJECT_TYPE_DELETE (Project type, Delete)     | access | parity/api/access/ |
| `access-api:ROLE_ROLE_LIST`               | role ROLE_ROLE_LIST (Role, List)                         | access | parity/api/access/ |
| `access-api:ROLE_ROLE_CREATE`             | role ROLE_ROLE_CREATE (Role, Create)                     | access | parity/api/access/ |
| `access-api:ROLE_ROLE_SHOW`               | role ROLE_ROLE_SHOW (Role, Show)                         | access | parity/api/access/ |
| `access-api:ROLE_ROLE_UPDATE`             | role ROLE_ROLE_UPDATE (Role, Update)                     | access | parity/api/access/ |
| `access-api:ROLE_ROLE_DELETE`             | role ROLE_ROLE_DELETE (Role, Delete)                     | access | parity/api/access/ |
| `access-api:ROLE_TASK_LIST`               | role ROLE_TASK_LIST (Task, List)                         | access | parity/api/access/ |
| `access-api:ROLE_TASK_CREATE`             | role ROLE_TASK_CREATE (Task, Create)                     | access | parity/api/access/ |
| `access-api:ROLE_TASK_SHOW`               | role ROLE_TASK_SHOW (Task, Show)                         | access | parity/api/access/ |
| `access-api:ROLE_TASK_UPDATE`             | role ROLE_TASK_UPDATE (Task, Update)                     | access | parity/api/access/ |
| `access-api:ROLE_TASK_DELETE`             | role ROLE_TASK_DELETE (Task, Delete)                     | access | parity/api/access/ |
| `access-api:ROLE_TASK_DEADLINE`           | role ROLE_TASK_DEADLINE (Task, Deadline)                 | access | parity/api/access/ |
| `access-api:ROLE_TASK_STATUS_LIST`        | role ROLE_TASK_STATUS_LIST (Task status, List)           | access | parity/api/access/ |
| `access-api:ROLE_TASK_STATUS_CREATE`      | role ROLE_TASK_STATUS_CREATE (Task status, Create)       | access | parity/api/access/ |
| `access-api:ROLE_TASK_STATUS_SHOW`        | role ROLE_TASK_STATUS_SHOW (Task status, Show)           | access | parity/api/access/ |
| `access-api:ROLE_TASK_STATUS_UPDATE`      | role ROLE_TASK_STATUS_UPDATE (Task status, Update)       | access | parity/api/access/ |
| `access-api:ROLE_TASK_STATUS_DELETE`      | role ROLE_TASK_STATUS_DELETE (Task status, Delete)       | access | parity/api/access/ |
| `access-api:ROLE_USER_LIST`               | role ROLE_USER_LIST (User, List)                         | access | parity/api/access/ |
| `access-api:ROLE_USER_CREATE`             | role ROLE_USER_CREATE (User, Create)                     | access | parity/api/access/ |
| `access-api:ROLE_USER_SHOW`               | role ROLE_USER_SHOW (User, Show)                         | access | parity/api/access/ |
| `access-api:ROLE_USER_UPDATE`             | role ROLE_USER_UPDATE (User, Update)                     | access | parity/api/access/ |
| `access-api:ROLE_USER_DELETE`             | role ROLE_USER_DELETE (User, Delete)                     | access | parity/api/access/ |
| `access-api:ROLE_USER_DASHBOARD`          | role ROLE_USER_DASHBOARD (User, Dashboard)               | access | parity/api/access/ |
| `access-api:ROLE_OTHER_SEARCH`            | role ROLE_OTHER_SEARCH (Other, Search)                   | access | parity/api/access/ |
| `access-api:ROLE_OTHER_CALENDAR`          | role ROLE_OTHER_CALENDAR (Other, Calendar)               | access | parity/api/access/ |
| `access-admin:Demo`                       | group Demo, which holds every role                       | access | parity/e2e/access/ |
| `access-admin:ROLE_ADDRESS_LIST`          | role ROLE_ADDRESS_LIST (Address, List)                   | access | parity/e2e/access/ |
| `access-admin:ROLE_ADDRESS_CREATE`        | role ROLE_ADDRESS_CREATE (Address, Create)               | access | parity/e2e/access/ |
| `access-admin:ROLE_ADDRESS_SHOW`          | role ROLE_ADDRESS_SHOW (Address, Show)                   | access | parity/e2e/access/ |
| `access-admin:ROLE_ADDRESS_UPDATE`        | role ROLE_ADDRESS_UPDATE (Address, Update)               | access | parity/e2e/access/ |
| `access-admin:ROLE_ADDRESS_DELETE`        | role ROLE_ADDRESS_DELETE (Address, Delete)               | access | parity/e2e/access/ |
| `access-admin:ROLE_CLIENT_LIST`           | role ROLE_CLIENT_LIST (Client, List)                     | access | parity/e2e/access/ |
| `access-admin:ROLE_CLIENT_CREATE`         | role ROLE_CLIENT_CREATE (Client, Create)                 | access | parity/e2e/access/ |
| `access-admin:ROLE_CLIENT_SHOW`           | role ROLE_CLIENT_SHOW (Client, Show)                     | access | parity/e2e/access/ |
| `access-admin:ROLE_CLIENT_UPDATE`         | role ROLE_CLIENT_UPDATE (Client, Update)                 | access | parity/e2e/access/ |
| `access-admin:ROLE_CLIENT_DELETE`         | role ROLE_CLIENT_DELETE (Client, Delete)                 | access | parity/e2e/access/ |
| `access-admin:ROLE_CONTACT_LIST`          | role ROLE_CONTACT_LIST (Contact, List)                   | access | parity/e2e/access/ |
| `access-admin:ROLE_CONTACT_CREATE`        | role ROLE_CONTACT_CREATE (Contact, Create)               | access | parity/e2e/access/ |
| `access-admin:ROLE_CONTACT_SHOW`          | role ROLE_CONTACT_SHOW (Contact, Show)                   | access | parity/e2e/access/ |
| `access-admin:ROLE_CONTACT_UPDATE`        | role ROLE_CONTACT_UPDATE (Contact, Update)               | access | parity/e2e/access/ |
| `access-admin:ROLE_CONTACT_DELETE`        | role ROLE_CONTACT_DELETE (Contact, Delete)               | access | parity/e2e/access/ |
| `access-admin:ROLE_CONTACT_TYPE_LIST`     | role ROLE_CONTACT_TYPE_LIST (Contact type, List)         | access | parity/e2e/access/ |
| `access-admin:ROLE_CONTACT_TYPE_CREATE`   | role ROLE_CONTACT_TYPE_CREATE (Contact type, Create)     | access | parity/e2e/access/ |
| `access-admin:ROLE_CONTACT_TYPE_SHOW`     | role ROLE_CONTACT_TYPE_SHOW (Contact type, Show)         | access | parity/e2e/access/ |
| `access-admin:ROLE_CONTACT_TYPE_UPDATE`   | role ROLE_CONTACT_TYPE_UPDATE (Contact type, Update)     | access | parity/e2e/access/ |
| `access-admin:ROLE_CONTACT_TYPE_DELETE`   | role ROLE_CONTACT_TYPE_DELETE (Contact type, Delete)     | access | parity/e2e/access/ |
| `access-admin:ROLE_COUNTRY_LIST`          | role ROLE_COUNTRY_LIST (Country, List)                   | access | parity/e2e/access/ |
| `access-admin:ROLE_COUNTRY_CREATE`        | role ROLE_COUNTRY_CREATE (Country, Create)               | access | parity/e2e/access/ |
| `access-admin:ROLE_COUNTRY_SHOW`          | role ROLE_COUNTRY_SHOW (Country, Show)                   | access | parity/e2e/access/ |
| `access-admin:ROLE_COUNTRY_UPDATE`        | role ROLE_COUNTRY_UPDATE (Country, Update)               | access | parity/e2e/access/ |
| `access-admin:ROLE_COUNTRY_DELETE`        | role ROLE_COUNTRY_DELETE (Country, Delete)               | access | parity/e2e/access/ |
| `access-admin:ROLE_DOCUMENT_LIST`         | role ROLE_DOCUMENT_LIST (Document, List)                 | access | parity/e2e/access/ |
| `access-admin:ROLE_DOCUMENT_CREATE`       | role ROLE_DOCUMENT_CREATE (Document, Create)             | access | parity/e2e/access/ |
| `access-admin:ROLE_DOCUMENT_SHOW`         | role ROLE_DOCUMENT_SHOW (Document, Show)                 | access | parity/e2e/access/ |
| `access-admin:ROLE_DOCUMENT_UPDATE`       | role ROLE_DOCUMENT_UPDATE (Document, Update)             | access | parity/e2e/access/ |
| `access-admin:ROLE_DOCUMENT_DELETE`       | role ROLE_DOCUMENT_DELETE (Document, Delete)             | access | parity/e2e/access/ |
| `access-admin:ROLE_LABEL_LIST`            | role ROLE_LABEL_LIST (Label, List)                       | access | parity/e2e/access/ |
| `access-admin:ROLE_LABEL_CREATE`          | role ROLE_LABEL_CREATE (Label, Create)                   | access | parity/e2e/access/ |
| `access-admin:ROLE_LABEL_SHOW`            | role ROLE_LABEL_SHOW (Label, Show)                       | access | parity/e2e/access/ |
| `access-admin:ROLE_LABEL_UPDATE`          | role ROLE_LABEL_UPDATE (Label, Update)                   | access | parity/e2e/access/ |
| `access-admin:ROLE_LABEL_DELETE`          | role ROLE_LABEL_DELETE (Label, Delete)                   | access | parity/e2e/access/ |
| `access-admin:ROLE_FILE_LIST`             | role ROLE_FILE_LIST (File, List)                         | access | parity/e2e/access/ |
| `access-admin:ROLE_FILE_CREATE`           | role ROLE_FILE_CREATE (File, Create)                     | access | parity/e2e/access/ |
| `access-admin:ROLE_FILE_SHOW`             | role ROLE_FILE_SHOW (File, Show)                         | access | parity/e2e/access/ |
| `access-admin:ROLE_FILE_UPDATE`           | role ROLE_FILE_UPDATE (File, Update)                     | access | parity/e2e/access/ |
| `access-admin:ROLE_FILE_DELETE`           | role ROLE_FILE_DELETE (File, Delete)                     | access | parity/e2e/access/ |
| `access-admin:ROLE_FILE_DOWNLOAD`         | role ROLE_FILE_DOWNLOAD (File, Download)                 | access | parity/e2e/access/ |
| `access-admin:ROLE_GROUP_LIST`            | role ROLE_GROUP_LIST (Group, List)                       | access | parity/e2e/access/ |
| `access-admin:ROLE_GROUP_CREATE`          | role ROLE_GROUP_CREATE (Group, Create)                   | access | parity/e2e/access/ |
| `access-admin:ROLE_GROUP_SHOW`            | role ROLE_GROUP_SHOW (Group, Show)                       | access | parity/e2e/access/ |
| `access-admin:ROLE_GROUP_UPDATE`          | role ROLE_GROUP_UPDATE (Group, Update)                   | access | parity/e2e/access/ |
| `access-admin:ROLE_GROUP_DELETE`          | role ROLE_GROUP_DELETE (Group, Delete)                   | access | parity/e2e/access/ |
| `access-admin:ROLE_HISTORY_LIST`          | role ROLE_HISTORY_LIST (History, List)                   | access | parity/e2e/access/ |
| `access-admin:ROLE_MODULE_LIST`           | role ROLE_MODULE_LIST (Module, List)                     | access | parity/e2e/access/ |
| `access-admin:ROLE_MODULE_CREATE`         | role ROLE_MODULE_CREATE (Module, Create)                 | access | parity/e2e/access/ |
| `access-admin:ROLE_MODULE_SHOW`           | role ROLE_MODULE_SHOW (Module, Show)                     | access | parity/e2e/access/ |
| `access-admin:ROLE_MODULE_UPDATE`         | role ROLE_MODULE_UPDATE (Module, Update)                 | access | parity/e2e/access/ |
| `access-admin:ROLE_MODULE_DELETE`         | role ROLE_MODULE_DELETE (Module, Delete)                 | access | parity/e2e/access/ |
| `access-admin:ROLE_PROJECT_LIST`          | role ROLE_PROJECT_LIST (Project, List)                   | access | parity/e2e/access/ |
| `access-admin:ROLE_PROJECT_CREATE`        | role ROLE_PROJECT_CREATE (Project, Create)               | access | parity/e2e/access/ |
| `access-admin:ROLE_PROJECT_SHOW`          | role ROLE_PROJECT_SHOW (Project, Show)                   | access | parity/e2e/access/ |
| `access-admin:ROLE_PROJECT_UPDATE`        | role ROLE_PROJECT_UPDATE (Project, Update)               | access | parity/e2e/access/ |
| `access-admin:ROLE_PROJECT_DELETE`        | role ROLE_PROJECT_DELETE (Project, Delete)               | access | parity/e2e/access/ |
| `access-admin:ROLE_PROJECT_STATUS_LIST`   | role ROLE_PROJECT_STATUS_LIST (Project status, List)     | access | parity/e2e/access/ |
| `access-admin:ROLE_PROJECT_STATUS_CREATE` | role ROLE_PROJECT_STATUS_CREATE (Project status, Create) | access | parity/e2e/access/ |
| `access-admin:ROLE_PROJECT_STATUS_SHOW`   | role ROLE_PROJECT_STATUS_SHOW (Project status, Show)     | access | parity/e2e/access/ |
| `access-admin:ROLE_PROJECT_STATUS_UPDATE` | role ROLE_PROJECT_STATUS_UPDATE (Project status, Update) | access | parity/e2e/access/ |
| `access-admin:ROLE_PROJECT_STATUS_DELETE` | role ROLE_PROJECT_STATUS_DELETE (Project status, Delete) | access | parity/e2e/access/ |
| `access-admin:ROLE_PROJECT_TYPE_LIST`     | role ROLE_PROJECT_TYPE_LIST (Project type, List)         | access | parity/e2e/access/ |
| `access-admin:ROLE_PROJECT_TYPE_CREATE`   | role ROLE_PROJECT_TYPE_CREATE (Project type, Create)     | access | parity/e2e/access/ |
| `access-admin:ROLE_PROJECT_TYPE_SHOW`     | role ROLE_PROJECT_TYPE_SHOW (Project type, Show)         | access | parity/e2e/access/ |
| `access-admin:ROLE_PROJECT_TYPE_UPDATE`   | role ROLE_PROJECT_TYPE_UPDATE (Project type, Update)     | access | parity/e2e/access/ |
| `access-admin:ROLE_PROJECT_TYPE_DELETE`   | role ROLE_PROJECT_TYPE_DELETE (Project type, Delete)     | access | parity/e2e/access/ |
| `access-admin:ROLE_ROLE_LIST`             | role ROLE_ROLE_LIST (Role, List)                         | access | parity/e2e/access/ |
| `access-admin:ROLE_ROLE_CREATE`           | role ROLE_ROLE_CREATE (Role, Create)                     | access | parity/e2e/access/ |
| `access-admin:ROLE_ROLE_SHOW`             | role ROLE_ROLE_SHOW (Role, Show)                         | access | parity/e2e/access/ |
| `access-admin:ROLE_ROLE_UPDATE`           | role ROLE_ROLE_UPDATE (Role, Update)                     | access | parity/e2e/access/ |
| `access-admin:ROLE_ROLE_DELETE`           | role ROLE_ROLE_DELETE (Role, Delete)                     | access | parity/e2e/access/ |
| `access-admin:ROLE_TASK_LIST`             | role ROLE_TASK_LIST (Task, List)                         | access | parity/e2e/access/ |
| `access-admin:ROLE_TASK_CREATE`           | role ROLE_TASK_CREATE (Task, Create)                     | access | parity/e2e/access/ |
| `access-admin:ROLE_TASK_SHOW`             | role ROLE_TASK_SHOW (Task, Show)                         | access | parity/e2e/access/ |
| `access-admin:ROLE_TASK_UPDATE`           | role ROLE_TASK_UPDATE (Task, Update)                     | access | parity/e2e/access/ |
| `access-admin:ROLE_TASK_DELETE`           | role ROLE_TASK_DELETE (Task, Delete)                     | access | parity/e2e/access/ |
| `access-admin:ROLE_TASK_DEADLINE`         | role ROLE_TASK_DEADLINE (Task, Deadline)                 | access | parity/e2e/access/ |
| `access-admin:ROLE_TASK_STATUS_LIST`      | role ROLE_TASK_STATUS_LIST (Task status, List)           | access | parity/e2e/access/ |
| `access-admin:ROLE_TASK_STATUS_CREATE`    | role ROLE_TASK_STATUS_CREATE (Task status, Create)       | access | parity/e2e/access/ |
| `access-admin:ROLE_TASK_STATUS_SHOW`      | role ROLE_TASK_STATUS_SHOW (Task status, Show)           | access | parity/e2e/access/ |
| `access-admin:ROLE_TASK_STATUS_UPDATE`    | role ROLE_TASK_STATUS_UPDATE (Task status, Update)       | access | parity/e2e/access/ |
| `access-admin:ROLE_TASK_STATUS_DELETE`    | role ROLE_TASK_STATUS_DELETE (Task status, Delete)       | access | parity/e2e/access/ |
| `access-admin:ROLE_USER_LIST`             | role ROLE_USER_LIST (User, List)                         | access | parity/e2e/access/ |
| `access-admin:ROLE_USER_CREATE`           | role ROLE_USER_CREATE (User, Create)                     | access | parity/e2e/access/ |
| `access-admin:ROLE_USER_SHOW`             | role ROLE_USER_SHOW (User, Show)                         | access | parity/e2e/access/ |
| `access-admin:ROLE_USER_UPDATE`           | role ROLE_USER_UPDATE (User, Update)                     | access | parity/e2e/access/ |
| `access-admin:ROLE_USER_DELETE`           | role ROLE_USER_DELETE (User, Delete)                     | access | parity/e2e/access/ |
| `access-admin:ROLE_USER_DASHBOARD`        | role ROLE_USER_DASHBOARD (User, Dashboard)               | access | parity/e2e/access/ |
| `access-admin:ROLE_OTHER_SEARCH`          | role ROLE_OTHER_SEARCH (Other, Search)                   | access | parity/e2e/access/ |
| `access-admin:ROLE_OTHER_CALENDAR`        | role ROLE_OTHER_CALENDAR (Other, Calendar)               | access | parity/e2e/access/ |

## Named in the request but not in the legacy code

Items the request names that the legacy code at the commit pinned in `.swarmloop/legacy.lock` does not have, with the file evidence. These rows are `absent`, kept by hand; a golden for one of them fails the check.

| Id                        | Item                  | Evidence                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Status |
| ------------------------- | --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| `outside:elasticsearch`   | Elasticsearch         | `.env` has `PORT_ELASTIC=9222` and nothing else: no bundle in `composer.json`, no file in `config/packages/`, no use in `src/`.                                                                                                                                                                                                                                                                                                                                       | absent |
| `outside:redis`           | Redis                 | `config/packages/cache.yaml`: the `cache.adapter.redis` and `default_redis_provider` lines are comments; the cache is the filesystem default.                                                                                                                                                                                                                                                                                                                         | absent |
| `outside:google-calendar` | Google Calendar calls | Only stored fields: `src/Entity/User.php` (`isGoogleSyncEnabled`, `googleAccessToken`, `googleCalendars`, `googleCalendarId`) and `src/Entity/Task.php` (`googleEventId`). `GOOGLE_*` is set in `.env` and read by no code; `google/apiclient` is not in `composer.json`; no client call.                                                                                                                                                                             | absent |
| `screen:invoices`         | Invoice screens       | No page in the admin `pages/`. Only translation strings in `lang/en.js` (`invoice_header_add`, `invoice_header_list`, `invoice_status_*`, `invoice_type_*`, `invoice_line_add`) and the `invoice_header_*` serializer groups on `src/Entity/Document.php` and `src/Entity/Language.php`; no invoice entity or route.                                                                                                                                                  | absent |
| `screen:templates`        | Template screens      | No page in the admin `pages/`. Only `template_add`, `template_list`, `template_type_add` and related strings in `lang/en.js`; no template entity or route.                                                                                                                                                                                                                                                                                                            | absent |
| `screen:language-switch`  | Admin language switch | `nuxt.config.js` configures `nuxt-i18n` with one locale (`en`, `lang/en.js`), and no page or component switches it. The API has `translations/messages.en.yaml` and `messages.pl.yaml`, but it selects no locale per request: `EmailSender` sets `en`, `framework.default_locale` is `en`, and the user language is only returned by the login listener. The api-rec tasks record the `en` mails, and the `pl` file stays unrecorded unless a locale choice is found. | absent |
