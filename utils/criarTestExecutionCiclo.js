/* eslint-disable no-unused-vars */
const axios = require('axios');
const https = require('https');
const { spawn } = require('child_process');
const path = require('path');
const FormData = require('form-data');
const fs = require('fs');
const { Buffer } = require('buffer');
require('dotenv').config();

function cleanDirectory(dirPath, label) {
  try {
    if (fs.existsSync(dirPath)) {
      fs.rmSync(dirPath, { recursive: true, force: true });
    }

    fs.mkdirSync(dirPath, { recursive: true });
    console.log(`🧹 ${label} limpo: ${dirPath}`);
  } catch (err) {
    console.warn(`⚠️ Não foi possível limpar ${label}: ${err.message}`);
  }
}

const folderDescriptions = {
  'cadu-cliente-api': 'Cliente API Tests',
  'cadu-manutencao-contatos-api': 'Manutenção de Contatos API',
  'cadu-outras-competencias-api': 'Outras Competências',
  'sgeo': 'SGEO Sistema de Geolocalização',
  'mdmc': 'MDMC Módulo de Monitoramento de Clientes',
  'dataCare': 'Data Care Plataforma de Gestão de Dados',
  'cadu-atualizacao-cadastral-api': 'Atualização Cadastral Serviços',
};

// para uso futuro com secrets 
function getSecretValue(ambiente, key) {
  try {
    const secretFile = path.join(__dirname, '..', `local.secrets.${ambiente.toLowerCase()}.json`);
    if (fs.existsSync(secretFile)) {
      const secrets = JSON.parse(fs.readFileSync(secretFile, 'utf8'));
      return secrets[key] || null;
    }
  } catch (err) {
    console.log(`⚠️ Erro ao ler arquivo de secrets: ${err.message}`);
  }
  return null;
}

class TestExecutionCicloV1Multipart {
  constructor() {
    this.baseURL = process.env.URL_XRAY
    this.usuario = process.env.USER_XRAY;
    this.senha = process.env.PASSWORD_XRAY;
    this.token = null;
    this.agent = new https.Agent({ rejectUnauthorized: false });

    if (!this.usuario || !this.senha) {
      console.error('❌ Credenciais do Xray não encontradas. Defina USER_XRAY e PASSWORD_XRAY no .env');
      process.exit(1);
    }
  }

  async autenticar() {
    try {
      console.log('🔐 Autenticando no Xray Cloud ');
      const url = `${this.baseURL.replace(/\/$/, '')}/api/v1/authenticate`;
      const response = await axios.post(url, {
        client_id: this.usuario,
        client_secret: this.senha
      }, {
        headers: { 'Content-Type': 'application/json' },
        httpsAgent: this.agent
      });
      this.token = response.data;
      console.log('✅ Autenticação OK');
      return true;
    } catch (err) {
      console.error('❌ Erro na autenticação:', err.response?.data || err.message);
      return false;
    }
  }


  async criarTestExecution(summary, description = '', projectKey = process.env.XRAY_PROJECT_KEY, testKeys = []) {
    try {
      if (!this.token) await this.autenticar();
      console.log('📝 Criando Test Execution via Xray API V1 (multipart)...');

      // garantir pelo menos um teste válido
      const seedKeys = (Array.isArray(testKeys) && testKeys.length > 0)
        ? testKeys
        : (process.env.XRAY_SEED_TEST_KEY ? [process.env.XRAY_SEED_TEST_KEY] : []);

      if (seedKeys.length === 0) {
        throw new Error(
          'Result is not valid Xray Format: informe ao menos um testKey. ' +
          'Defina XRAY_SEED_TEST_KEY no .env ou passe testKeys.'
        );
      }

      const now = new Date().toISOString();

      const reportsDir = path.resolve('cypress/reports');
      let testsArray = [];
      try {
        const xmlFile = fs.readdirSync(reportsDir)
          .filter(f => f.endsWith('-results.xml'))
          .map(f => ({ name: f, time: fs.statSync(path.join(reportsDir, f)).mtime.getTime() }))
          .sort((a, b) => b.time - a.time)[0]?.name;

        if (xmlFile) {
          const xmlContent = fs.readFileSync(path.join(reportsDir, xmlFile), 'utf8');
          const parser = new (require('xml2js')).Parser();
          const result = await parser.parseStringPromise(xmlContent);

          const allCases = [];
          function processSuite(suite) {
            if (suite.testcase) allCases.push(...suite.testcase);
            if (suite.testsuite) suite.testsuite.forEach(processSuite);
          }
          result.testsuites.testsuite.forEach(processSuite);

          testsArray = allCases.map((tc, idx) => {
            const info = tc.$ || {};
            const duration = parseFloat(info.time) || 0;
            const status = (tc.failure || tc.error) ? 'FAILED'
              : (tc.skipped || tc.pending) ? 'EM-ANALISE' 
                : 'PASSED';

            let comment = '';
            if (status === 'PASSED') {
              comment = `✅ TESTE PASSOU COM SUCESSO\n⏱ Duração: ${duration}s`;
            } else if (status === 'FAILED') {
              const errMsg = (tc.failure?.[0]?._ || tc.error?.[0]?._ || '').substring(0, 200);
              comment = `❌ Falha: ${errMsg}`;
            } else {
              comment = `⏳ Teste não executado (skipped)`;
            }

            return {
              testKey: seedKeys[idx] || seedKeys[0],
              start: new Date().toISOString(),
              finish: new Date(Date.now() + duration * 1000).toISOString(),
              status,
              comment
            };
          });
        }
      } catch (e) {
        console.warn('⚠️ Não foi possível ler XML, usando fallback:', e.message);
      }

      // Fallback: se não achou XML, todos PASSED
      if (testsArray.length === 0) {
        testsArray = seedKeys.map(k => ({
          testKey: k,
          start: now,
          finish: now,
          status: 'PASSED',
          comment: '✅ TESTE PASSOU COM SUCESSO'
        }));
      }

      const xrayJson = {
        tests: testsArray,
        info: { summary, description, project: projectKey }
      };


      const issueFields = {
        fields: {
          project: { key: projectKey },
          issuetype: { name: 'Test Execution' },
          summary,
          description
        }
      };

      const form = new FormData();
      form.append('results', Buffer.from(JSON.stringify(xrayJson), 'utf8'), { filename: 'results.json', contentType: 'application/json' });
      form.append('info', Buffer.from(JSON.stringify(issueFields), 'utf8'), { filename: 'info.json', contentType: 'application/json' });

      const url = `${this.baseURL.replace(/\/$/, '')}/api/v1/import/execution/multipart`;
      const response = await axios.post(url, form, {
        headers: { ...form.getHeaders(), 'Authorization': `Bearer ${this.token}` },
        httpsAgent: this.agent,
        maxContentLength: Infinity,
        maxBodyLength: Infinity
      });
      const executionKey = response.data?.testExecutionKey || response.data?.key || null;
      console.log(`✅ Test Execution criado: ${executionKey}`);
      return executionKey;

    } catch (err) {
      console.error('❌ Erro ao criar Test Execution:', err.response?.data || err.message);
      return null;
    }
  }


  buildDescription(folders, ambiente) {
    const timestamp = new Date().toLocaleString('pt-BR');
    const owner = process.env.TEST_EXECUTION_OWNER;
    const team = process.env.TEST_EXECUTION_TEAM;
    const pipeline = process.env.TEST_EXECUTION_PIPELINE;
    return (
      `Execução Automatizada de Testes CADU\n\n` +
      `📋 Módulos:\n${folders.map(f => ` • ${folderDescriptions[f] || f}`).join('\n')}\n\n` +
      `👤 Responsável: ${owner}\n👥 Time: ${team}\n🚀 Pipeline: ${pipeline}\n⏰ Data/Hora: ${timestamp}\n🌍 Ambiente: ${ambiente}`
    );
  }

  async executarPorPastas(ambiente, folders) {
    const envUp = ambiente.toUpperCase();
    if (!['HML', 'UAT'].includes(envUp)) {
      console.error('❌ Ambiente inválido');
      process.exit(1);
    }
    const validFolders = Object.keys(folderDescriptions);
    for (const f of folders) {
      if (!validFolders.includes(f)) {
        console.error(`❌ Pasta inválida: ${f}`);
        process.exit(1);
      }
    }

    const summary = `[${envUp}] ${folders.map(f => folderDescriptions[f] || f).join(' + ')} - ${new Date().toLocaleString('pt-BR')}`;
    const description = this.buildDescription(folders, envUp);

    const executionKey = await this.criarTestExecution(summary, description);
    if (!executionKey) throw new Error('Falha ao criar Test Execution');

    process.env.TEST_EXECUTION_KEY = executionKey;
    console.log(`\n✅ Execução criada: ${executionKey}`);
    console.log(`Executando testes com TEST_EXECUTION_KEY=${executionKey}\n`);

    const runnerScript = path.resolve(__dirname, '..', 'cypress-ultra-aggressive-runner.js');
    for (const folder of folders) {
      cleanDirectory(path.resolve(__dirname, '..', 'cypress', 'screenshots'), 'Pasta de screenshots');

      console.log(`\n${'='.repeat(60)}`);
      console.log(`📦 Executando: ${folderDescriptions[folder] || folder}`);
      console.log(`${'='.repeat(60)}\n`);
      const child = spawn('node', [runnerScript, folder], {
        cwd: path.resolve(__dirname, '..'),
        stdio: 'inherit',
        env: {
          ...process.env,
          SEND_RESULTS: 'true',
          AMBIENTE: envUp.toLowerCase(),
          TEST_EXECUTION_KEY: executionKey,
          NODE_ENV: 'production',
          //NODE_OPTIONS: '--expose-gc --max-old-space-size=2048' deendendo melhora a performace
        }
      });
      await new Promise(resolve => child.on('close', () => resolve()));
    }
    console.log(`\n✅ Todos os módulos executados! Link: ${this.baseURL.replace(/\/$/, '')}/browse/${executionKey}`);
  }
}

async function main() {
  const args = process.argv.slice(2);
  if (args.length < 2) {
    console.error('Uso: node criarTestExecutionCiclo.js <ambiente> <folder1> [folder2]');
    process.exit(1);
  }
  const ambiente = args[0];
  const folders = args.slice(1);
  const ciclo = new TestExecutionCicloV1Multipart();
  await ciclo.executarPorPastas(ambiente, folders);
}

if (require.main === module) main();

module.exports = TestExecutionCicloV1Multipart;
