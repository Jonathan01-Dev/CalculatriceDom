// cypress/plugins/index.js
import '@cypress/code-coverage/support';

const codeCoverageTask = require('@cypress/code-coverage/task');
const { startDevServer } = require('@cypress/vite-dev-server');

module.exports = (on, config) => {
  // 1) branche le task qui collecte les données de coverage
  codeCoverageTask(on, config);

  // 2) démarre un serveur Vite instrumenté par vite-plugin-istanbul
  on('dev-server:start', (options) =>
    startDevServer({ options, viteConfig: require('../../vite.config.js') })
  );

  // retourne la config pour que Cypress l'utilise
  return config;
};
