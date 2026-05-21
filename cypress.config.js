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

      // ✅ Plugin tags
      cypressGrepPlugin(config);

      // ✅ Reporter
      require("cypress-mochawesome-reporter/plugin")(on);

      // ✅ XRay writer
      const xrayWriter = require("./utils/xrayJunitWriter");
      xrayWriter.register(on);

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

      // ✅ Carrega config custom (hml, dev, etc)
      const file = config.env.configFile || "hml";
      const customConfig = await getConfigurationByFile(file);

      // ✅ 🔥 AJUSTE IMPORTANTE (AWS → Cypress ENV)
      const awsCeatBasicAuth = process.env.Credentials__Apis__Ceat__BasicAuth;

      // ✅ Fallback inteligente
      config.env.ceat_basic_auth =
        awsCeatBasicAuth ||
        customConfig.env?.ceat_basic_auth ||
        config.env.ceat_basic_auth;

      // ✅ Debug controlado (opcional)
      if (!config.env.ceat_basic_auth) {
        console.warn("⚠️ ceat_basic_auth NÃO está definido em nenhum lugar");
      }

      // ✅ Merge final
      return {
        ...config,
        ...customConfig,
        env: {
          ...config.env,
          ...customConfig.env,
          ceat_basic_auth: config.env.ceat_basic_auth
        }
      };
    },
  }
});