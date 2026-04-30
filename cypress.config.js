const { defineConfig } = require("cypress");
const fs = require("fs-extra");
const path = require("path");
const { plugin: cypressGrepPlugin } = require("@cypress/grep/plugin");

// Função para carregar o arquivo de configuração personalizado
function getConfigurationByFile(file) {
  const pathToConfigFile = path.resolve(".", "cypress/config", `${file}.json`);
  return fs.readJson(pathToConfigFile);
}

module.exports = defineConfig({
  defaultCommandTimeout: 40000,

  watchForFileChanges: false,
  chromeWebSecurity: false,
  screenshotOnRunFailure: false,

  betterRetries: true,
  retries: 1,

  viewportWidth: 1280,
  viewportHeight: 720,

  env: {
    requestMode: true,
    hideCredentials: true,
    hideCredentialsOptions: {
      headers: ['Authorization', 'authorization'],
      body: ['password'],
      auth: ['password']
    },
    grepFilterSpecs: true,
    grepOmitFiltered: true
  },

  e2e: {
    reporter: "cypress-xray-junit-reporter",
    reporterOptions: {
      mochaFile: "cypress/reports/[suiteFilename]-results.xml",
      xrayMode: true,
      shortenLogMode: true,
      attachScreenshot: true
    },

    async setupNodeEvents(on, config) {
      // Ativa o plugin de tags
      cypressGrepPlugin(config);

      // Ativa o plugin do XRay
      require("cypress-xray-junit-reporter/plugin")(on, config, {});

      // Configura o envio dos resultados para o XRay
      const uploadResultsToXray = require("./utils/resultsXrayUpload");
      on("after:spec", async (spec, results) => {
        if (config.env.SEND_RESULTS === true) {
          try {
            await uploadResultsToXray(spec, results, config.env);
          } catch (err) {
            console.error("Falha no envio dos reports para o XRay:", err);
          }
        } else {
          console.log("SEND_RESULTS não definido como true. Pulando upload de resultados.");
        }
      });

      // Carrega e retorna o arquivo de configuração personalizado
      const file = config.env.configFile || "hml";
      const customConfig = await getConfigurationByFile(file);

      // Mescla o config original com o personalizado
      return {
        ...config,
        ...customConfig,
        env: {
          ...config.env,
          ...customConfig.env
        }
      };

    },
  }
});
