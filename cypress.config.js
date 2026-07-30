const { defineConfig } = require("cypress");
const fs = require("fs-extra");
const path = require("path");
const { plugin: cypressGrepPlugin } = require("@cypress/grep/plugin");

// ✅ Carrega config + secrets por ambiente
async function applyConfigurationByFile(config) {
  const file = config.env.configFile || "hml";

  const configFolder = path.resolve(".", "cypress/config");
  const pathToConfigFile = path.join(configFolder, `${file}.json`);
  const pathToSecretsFile = path.join(configFolder, `${file}-secrets.json`);

  // ✅ Config (não sensível)
  const customConfig = await fs.readJson(pathToConfigFile);

  // ✅ Secrets locais (se existirem)
  let secretsConfig = {};
  if (await fs.pathExists(pathToSecretsFile)) {
    secretsConfig = await fs.readJson(pathToSecretsFile);
  } else {
    console.warn(`[Cypress config] Arquivo de secrets não encontrado: ${pathToSecretsFile}`);
  }

  // ✅ Separação de env
  const { env: customEnv = {}, ...customConfigWithoutEnv } = customConfig;
  const { env: secretsEnv = {} } = secretsConfig;

  // ✅ Merge final
  Object.assign(config, customConfigWithoutEnv);
  Object.assign(config.env, customEnv, secretsEnv);

  // ✅ 🔥 PROTEÇÃO INTELIGENTE (mantendo compatibilidade total)
  const user =
    config.env["credentials.apis.ceat.username"] ||
    config.env.ceat_user;

  const password =
    config.env["credentials.apis.ceat.password"] ||
    config.env.ceat_password;

  if (!user || !password) {
    throw new Error(`
❌ ERRO DE CONFIGURAÇÃO - CREDENCIAIS CEAT NÃO ENCONTRADAS

Ambiente: ${file}

As credenciais CEAT não foram carregadas corretamente.

--------------------------------------------------

✅ COMO RESOLVER:

👉 Execução LOCAL:

Verifique se existe o arquivo:
cypress/config/${file}-secrets.json

E se contém:
{
  "env": {
    "credentials.apis.ceat.username": "...",
    "credentials.apis.ceat.password": "..."
  }
}

👉 Execução PIPELINE:

Verifique se as variáveis foram injetadas corretamente:

- ceat_user
- ceat_password

OU

se são carregadas via cypress.env.json

--------------------------------------------------

💡 POSSÍVEIS CAUSAS:

- Arquivo de secrets não existe
- Pipeline não injetou variáveis
- Nome das variáveis divergente
- Ambiente incorreto (configFile)

--------------------------------------------------
`);
  }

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
      

      // ✅ CORE: aplica config por ambiente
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

        if (
            config.env.SEND_RESULTS === true ||
            config.env.SEND_RESULTS === 'true'
          ) {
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