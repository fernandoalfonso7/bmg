const { defineConfig } = require("cypress");

/**
 * @type {Cypress.PluginConfig}
 */

const fs = require('fs-extra');
const path = require('path')

function getConfigurationByFile(file) {
  const pathToConfigFile = path.resolve('.', 'cypress/config', `${file}.json`);

  return fs.readJson(pathToConfigFile);
}


module.exports = defineConfig({
  env:{
    cadastroUnico: ''
  },
  e2e: {
    defaultCommandTimeout: 10000,
    setupNodeEvents(on, config) {
      // Setando o ambiente para homolog
      const file = config.env.configFile || 'hml';

      return getConfigurationByFile(file);
    },
    "defaultCommandTimeout": 30000,
    "chromeWebSecurity": false
  },
});
