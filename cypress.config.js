const { defineConfig } = require("cypress");
const fs = require("fs-extra");
const path = require("path");
const { plugin: cypressGrepPlugin } = require("@cypress/grep/plugin");

// ✅ Detecta se está rodando em pipeline
const isPipeline = !!process.env.BUILD_BUILDID;

// ✅ Carrega config + secrets por ambiente
async function applyConfigurationByFile(config) {
  const file = config.env.configFile || "hml";

  const configFolder = path.resolve(".", "cypress/config");
  const pathToConfigFile = path.join(configFolder, `${file}.json`);
  const pathToSecretsFile = path.join(configFolder, `${file}-secrets.json`);

  // ✅ Config base (não sensível)
  const customConfig = await fs.readJson(pathToConfigFile);
  const { env: customEnv = {}, ...customConfigWithoutEnv } = customConfig;

  let finalEnv = { ...customEnv };

  // ✅ LOCAL → usa arquivo de secrets
  if (!isPipeline) {
    if (await fs.pathExists(pathToSecretsFile)) {
      const secretsConfig = await fs.readJson(pathToSecretsFile);
      const { env: secretsEnv = {} } = secretsConfig;

      finalEnv = {
        ...finalEnv,
        ...secretsEnv
      };
    }
  }

  // ✅ PIPELINE → usa variáveis do AWS
  if (isPipeline) {
    finalEnv = {
      ...finalEnv,

      // CEAT (mapa direto do AWS)
      "credentials.apis.ceat.username": process.env.CREDENTIALS_APIS_CEAT_USER,
      "credentials.apis.ceat.password": process.env.CREDENTIALS_APIS_CEAT_PASSWORD,

      // Outros (se necessário)
      username: process.env.USERNAME,
      password: process.env.PASSWORD,
      clientId: process.env.CLIENT_ID,
      clientSecret: process.env.CLIENT_SECRET,
    };

    // ✅ 🔥 BLINDAGEM (AQUI ESTÁ A CHAVE)
    if (!process.env.CREDENTIALS_APIS_CEAT_USER || !process.env.CREDENTIALS_APIS_CEAT_PASSWORD) {
      throw new Error(`
❌ ERRO CRÍTICO DE PIPELINE

Credenciais CEAT não foram injetadas pelo AWS / Azure DevOps.

Verifique:
- get-secrets-variables step
- Nome das variáveis no AWS
- Permissões de acesso ao secret

Variáveis esperadas:
- CREDENTIALS_APIS_CEAT_USER
- CREDENTIALS_APIS_CEAT_PASSWORD
      `);
    }
  }

  // ✅ Merge final
  Object.assign(config, customConfigWithoutEnv);
  Object.assign(config.env, finalEnv);

  return config;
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

      // ✅ CORE
      await applyConfigurationByFile(config);

      // ✅ Plugin de tags
      cypressGrepPlugin(config);

      // ✅ Mochawesome Reporter
      require("cypress-mochawesome-reporter/plugin")(on);

      // ✅ XRay Writer
      const xrayWriter = require("./utils/xrayJunitWriter");
      xrayWriter.register(on);

      const xrayJunitUploader = require("./utils/xrayJunitUploader");

      on("after:spec", async (spec, results) => {
        try {
          await xrayWriter.writeXrayJunit(spec, results);
        } catch (err) {
          console.error("Falha ao gerar XML do XRay:", err);
        }

        if (config.env.SEND_RESULTS === true) {
          try {
            await xrayJunitUploader(spec, results, config.env);
          } catch (err) {
            console.error("Falha ao enviar resultados para o XRay:", err);
          }
        } else {
          console.log("SEND_RESULTS não definido como true. Pulando upload.");
        }
      });

      return config;
    },
  }
});