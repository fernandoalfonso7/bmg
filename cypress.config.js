const { defineConfig } = require("cypress");
const fs = require("fs-extra");
const path = require("path");
const { plugin: cypressGrepPlugin } = require("@cypress/grep/plugin");

// ✅ Função oficial para carregar config + secrets por ambiente
async function applyConfigurationByFile(config) {
  const file = config.env.configFile || "hml";

  const configFolder = path.resolve(".", "cypress/config");
  const pathToConfigFile = path.join(configFolder, `${file}.json`);
  const pathToSecretsFile = path.join(configFolder, `${file}-secrets.json`);

  // ✅ Config do ambiente (não sensível)
  const customConfig = await fs.readJson(pathToConfigFile);

  // ✅ Secrets (se existir)
  let secretsConfig = {};
  if (await fs.pathExists(pathToSecretsFile)) {
    secretsConfig = await fs.readJson(pathToSecretsFile);
  } else {
    console.warn(`[Cypress config] Arquivo de secrets não encontrado: ${pathToSecretsFile}`);
  }

  // ✅ Separação de env e restante
  const { env: customEnv = {}, ...customConfigWithoutEnv } = customConfig;
  const { env: secretsEnv = {} } = secretsConfig;

  // ✅ Merge final (ordem correta)
  Object.assign(config, customConfigWithoutEnv);
  Object.assign(config.env, customEnv, secretsEnv);
}

module.exports = defineConfig({
  defaultCommandTimeout: 40000,
  watchForFileChanges: false,
  chromeWebSecurity: false,
  screenshotOnRunFailure: false,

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

      // ✅ 🔥 APLICA CONFIG POR AMBIENTE (CORE DA SOLUÇÃO)
      await applyConfigurationByFile(config);

      // ✅ Plugin de tags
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

      // ✅ Override via variável de ambiente (pipeline / Azure)
      const awsCeatBasicAuth =
        process.env.Credentials__Apis__Ceat__BasicAuth ||
        process.env.CREDENTIALS__APIS__CEAT__BASICAUTH ||
        process.env.credentials__apis__ceat__basicauth;

      config.env.ceat_basic_auth =
        awsCeatBasicAuth ||
        config.env.ceat_basic_auth;

      if (!config.env.ceat_basic_auth) {
        console.warn("⚠️ ceat_basic_auth não está definido em nenhum lugar");
      }

      // ✅ RETORNO FINAL (OBRIGATÓRIO)
      return config;
    },
  }
});