/** @type {import('dependency-cruiser').IConfiguration} */
module.exports = {
  forbidden: [
    {
      name: 'no-circular',
      severity: 'error',
      comment:
        'An import cycle makes the load order depend on which file loads first.',
      from: {},
      to: { circular: true },
    },
    {
      name: 'src-not-to-parity',
      severity: 'error',
      comment: 'The product code never imports the parity suite.',
      from: { path: '^src/' },
      to: { path: '^parity/' },
    },
    {
      name: 'parity-not-to-src',
      severity: 'error',
      comment:
        'The parity suite reaches a target only through HTTP, the browser and SQL reads.',
      from: { path: '^parity/' },
      to: { path: '^src/' },
    },
  ],
  options: {
    doNotFollow: { path: 'node_modules' },
    exclude: {
      path: '^(node_modules|dist|coverage)/|^scripts/checks/fixtures/',
    },
    tsPreCompilationDeps: true,
  },
};
