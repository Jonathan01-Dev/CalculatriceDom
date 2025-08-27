const { defineConfig } = require("cypress");
const registerCodeCoverageTasks = require('@cypress/code-coverage/task.js');

module.exports = defineConfig({
  e2e: {
    baseUrl: 'http://localhost:3000',
    includeShadowDom: true,
    setupNodeEvents(on, config) {
    registerCodeCoverageTasks(on,config)
     // require('@cypress/code-coverage/task')(on, config);
      return config;
    },
  },
});
