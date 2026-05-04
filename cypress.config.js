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

  // Reporter HTML "executivo" para envio à gestão.
  // Não interfere na integração com o XRay (que roda em after:spec lendo o results do Cypress).
  reporter: "cypress-mochawesome-reporter",
  reporterOptions: {
    reportDir: "cypress/reports/mochawesome",
    reportPageTitle: "Relatório de Automação",
    charts: true,
    embeddedScreenshots: true,
    inlineAssets: true,
    saveAllAttempts: false,
    overwrite: true
  },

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
    async setupNodeEvents(on, config) {
      // Ativa o plugin de tags
      cypressGrepPlugin(config);

      // Ativa o plugin do reporter mochawesome (HTML executivo)
      require("cypress-mochawesome-reporter/plugin")(on);

      // Registra o writer de JUnit/XRay (cria a task xrayCollectJiraKey)
      const xrayWriter = require("./utils/xrayJunitWriter");
      xrayWriter.register(on);

      // Após cada spec: gera o XML e (se habilitado) envia para o XRay
      const xrayJunitUploader = require("./utils/xrayJunitUploader");
      on("after:spec", async (spec, results) => {
        try {
          await xrayWriter.writeXrayJunit(spec, results);
        } catch (err) {
          console.error("Falha ao gerar o XML do XRay:", err);
        }

        if (config.env.SEND_RESULTS === true) {
          try {
            await xrayJunitUploader(spec, results, config.env);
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
