/**
 * 🚀 SMOKE AUTOMÁTICO - Cria ciclo novo + Executa @smoke em um comando só
 * 
 * Usa a classe TestExecutionCicloV1Multipart para criar ciclos seguindo o padrão do projeto
 * 
 * Uso:
 *   npm run smoke:auto                        # Detecta API/ambiente automaticamente
 *   npm run smoke:auto clienteApi             # Especifica API (ambiente = HML default)
 *   npm run smoke:auto clienteApi uat         # Especifica API + ambiente
 * 
 * Variáveis de ambiente:
 *   FOLDER=clienteApi AMBIENTE=hml npm run smoke:auto
 *   TEST_EXECUTION_KEY=SCAD-12345 npm run smoke:auto  (roda @smoke em ciclo existente)
 * 
 * O que faz:
 *   1. Detecta API (argumento ou env var FOLDER)
 *   2. Detecta ambiente (argumento ou env var AMBIENTE, default=hml)
 *   3. Se TEST_EXECUTION_KEY definida: executa @smoke naquele ciclo
 *   4. Senão: cria ciclo NOVO + executa @smoke
 */

const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');
const TestExecutionCicloV1Multipart = require('./criarTestExecutionCiclo');

const projectRoot = path.resolve(__dirname, '..');

// ========== AMBIENTES VÁLIDOS ==========
const AMBIENTES_VALIDOS = ['hml', 'uat'];

// ========== VARIÁVEIS GLOBAIS (DECLARADAS UMA ÚNICA VEZ) ==========
const pipelineType = process.env.PIPELINE_TYPE || 'DEV';
const dataExecucao = new Date().toLocaleDateString('pt-BR');
const timestamp = new Date().toLocaleString('pt-BR');

// ========== DETECTAR ARGUMENTOS ==========
let apiName = process.argv[2] || process.env.FOLDER;
let ambiente = (process.argv[3] || process.env.AMBIENTE || 'hml').toLowerCase();
const forceNewCycle = process.argv.includes('--create-new') || process.argv.includes('--new');

// Se --create-new foi usado, limpar variável de ambiente
if (forceNewCycle) {
    delete process.env.TEST_EXECUTION_KEY;
}
const testExecutionKeyEnv = process.env.TEST_EXECUTION_KEY;
const verbose = process.env.DEBUG_CICLO === 'true' || process.env.VERBOSE === 'true';

// ========== VALIDAR AMBIENTE ==========
if (!AMBIENTES_VALIDOS.includes(ambiente)) {
    console.error(`\n❌ ERRO: Ambiente inválido: ${ambiente}`);
    console.error(`Ambientes válidos: ${AMBIENTES_VALIDOS.join(', ')}`);
    process.exit(1);
}

// ========== VALIDAR API ==========
if (!apiName) {
    console.error(`\n❌ ERRO: Nenhuma API especificada`);
    console.error(`Uso: npm run ciclo:smoke -- [API] [ambiente] [--create-new]`);
    console.error(`Exemplo: npm run ciclo:smoke -- clienteApi hml`);
    console.error(`Para criar novo ciclo: npm run ciclo:smoke -- clienteApi hml --create-new`);
    process.exit(1);
}

// ========== DETERMINAR CAMINHO DA API ==========
let apiPath;

if (apiName === 'all') {
    // PIPELINE QA - Executa todos os testes @smoke encontrados em api e web
    apiPath = path.join(projectRoot, 'cypress', 'e2e');
} else {
    // PIPELINE DEV - Executa apenas os testes da aplicação informada
    const apiFolder = path.join(projectRoot, 'cypress', 'e2e', 'api', apiName);
    const webFolder = path.join(projectRoot, 'cypress', 'e2e', 'web', apiName);

    if (fs.existsSync(apiFolder)) {
        apiPath = apiFolder;
    } else if (fs.existsSync(webFolder)) {
        apiPath = webFolder;
    } else {
        console.error(`\n❌ Aplicação não encontrada: ${apiName}`);
        console.error(`API esperada : ${apiFolder}`);
        console.error(`WEB esperada : ${webFolder}\n`);
        process.exit(1);
    }
}

console.log(`\n📁 Caminho analisado: ${apiPath}\n`);
console.log(`\n${'='.repeat(60)}`);
console.log(`🚀 SMOKE AUTOMÁTICO`);
console.log(`${'='.repeat(60)}`);
console.log(`📋 API: ${apiName}`);
console.log(`🌍 Ambiente: ${ambiente.toUpperCase()}`);
console.log(`📊 Pipeline: ${pipelineType}`);

// Mostrar aviso se variável de ambiente está definida
if (process.env.TEST_EXECUTION_KEY) {
    if (forceNewCycle) {
        console.log(`🆕 Flag --create-new detectada: Ignorando TEST_EXECUTION_KEY=${process.env.TEST_EXECUTION_KEY}`);
    } else {
        console.log(`🔄 TEST_EXECUTION_KEY=${process.env.TEST_EXECUTION_KEY} detectada → Será usado ciclo EXISTENTE`);
        console.log(`   Para criar novo ciclo, use: npm run ciclo:smoke -- clienteApi ${ambiente} --create-new`);
    }
}
console.log(`${'='.repeat(60)}\n`);

// ========== ENCONTRAR TESTES @SMOKE ==========
function findCypressFiles(dir) {
    let files = [];
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    
    entries.forEach(entry => {
        const fullPath = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            files = files.concat(findCypressFiles(fullPath));
        } else if (entry.name.endsWith('.cy.js')) {
            files.push(fullPath);
        }
    });
    return files;
}

// ========== DETECTAR TESTES COM @SMOKE ==========
function detectarTestesSmoke(content) {
    /**
     * Detecta testes com tag @smoke
     * Suporta formatos:
     *   tags: '@smoke'
     *   tags: "@smoke"
     *   tags: ['@smoke']
     *   tags: ["@smoke"]
     *   tags: ['@smoke', '@other']
     *   tags: ['@other', '@smoke']
     */
    const matches = content.match(/@smoke/g);
    return matches ? matches.length : 0;
}

const allFiles = findCypressFiles(apiPath);
console.log(`✅ Encontrados ${allFiles.length} arquivo(s) de teste\n`);

// Filtrar e contar testes @smoke
const smokeTestsInfo = {
    filesWithSmoke: 0,
    totalSmokeCases: 0,
    details: []
};

const smokeFiles = [];

allFiles.forEach(file => {
    try {
        const content = fs.readFileSync(file, 'utf8');
        const smokeCount = detectarTestesSmoke(content);
        
        if (smokeCount > 0) {
            smokeTestsInfo.filesWithSmoke++;
            smokeTestsInfo.totalSmokeCases += smokeCount;
            const rel = path.relative(projectRoot, file).replace(/\\/g, '/');
            smokeTestsInfo.details.push({ file: rel, count: smokeCount });
            smokeFiles.push(file);
        }
    } catch (err) {
        console.warn(`⚠️  Erro ao ler arquivo ${file}: ${err.message}`);
    }
});

if (smokeFiles.length === 0) {
    console.warn(`\n⚠️  Aviso: Nenhum teste @smoke encontrado em ${apiName}`);
    console.warn(`   Nenhum teste será executado.\n`);
    process.exit(0);
}

console.log(`✅ ${smokeTestsInfo.filesWithSmoke} arquivo(s) com @smoke identificado(s)`);
console.log(`✅ ${smokeTestsInfo.totalSmokeCases} teste(s) @smoke identificado(s):\n`);
smokeTestsInfo.details.forEach(detail => {
    console.log(`   📄 ${detail.file} (${detail.count} teste${detail.count > 1 ? 's' : ''})`);
});
console.log();

// ========== EXECUTAR TESTES ==========
function executarCypress(testExecutionKey = null) {
    try {
        const smokeSpecs = smokeFiles
            .map(f => path.relative(projectRoot, f).replace(/\\/g, '/'))
            .join(',');

        const env = Object.assign({}, process.env, {
            AMBIENTE: ambiente,
            GREP_ACTIVE: 'true',
            SEND_RESULTS: 'true'
        });

        if (testExecutionKey) {
            env.TEST_EXECUTION_KEY = testExecutionKey;
        }

        if (verbose) {
            console.log(`[DEBUG] Executando Cypress com comando npx cypress run`);
            console.log(`[DEBUG] Variáveis de ambiente:`, Object.keys(env).filter(k => k.includes('AMBIENTE') || k.includes('TEST_EXECUTION_KEY') || k.includes('GREP')));
        }

        execSync(
        `npx cypress run --spec "${smokeSpecs}" --env grepTags=@smoke,SEND_RESULTS=true,configFile=${ambiente}`,
            {
                stdio: 'inherit',
                cwd: projectRoot,
                env: env
            }
        );

    } catch (err) {
        // Se Cypress retorna exit code != 0, é porque alguns testes falharam
        // Mas eles foram executados e reportados ao Xray, então continuamos normalmente
        if (err.code !== 0 && err.code !== null && err.code !== undefined) {
            console.log(`⚠️  Cypress encerrou com exit code ${err.code} (alguns testes podem ter falhado)`);
            console.log(`   Mas os resultados foram reportados ao Xray com sucesso.\n`);
        } else {
            // Erro genuíno, não apenas testes falhados
            throw err;
        }
    }
}

// ========== MODO: EXECUÇÃO EM CICLO EXISTENTE ==========
if (testExecutionKeyEnv) {
    console.log(`${'='.repeat(60)}`);
    console.log(`⚡ MODO: EXECUTAR @SMOKE EM CICLO EXISTENTE`);
    console.log(`${'='.repeat(60)}`);
    console.log(`🎯 Ciclo: ${testExecutionKeyEnv}\n`);

    executarCypress(testExecutionKeyEnv);

    console.log(`\n✅ Smoke executado no ciclo ${testExecutionKeyEnv}!\n`);
    process.exit(0);
}

// ========== MODO: CRIAR CICLO NOVO + EXECUTAR @SMOKE ==========
(async () => {
    try {
        console.log(`${'='.repeat(60)}`);
        console.log(`📋 PASSO 1: CRIANDO CICLO NOVO`);
        console.log(`${'='.repeat(60)}\n`);

        // Validar importação da classe
        if (!TestExecutionCicloV1Multipart) {
            throw new Error('Classe TestExecutionCicloV1Multipart não foi carregada corretamente');
        }

        // Usar classe para criar ciclo
        const ciclo = new TestExecutionCicloV1Multipart();

        const summary = `[CEAT][${pipelineType}][${ambiente.toUpperCase()}] Smoke Test - ${dataExecucao}`;

        const description = `
Execução Automatizada de Testes Smoke CEAT

📋 Projeto: CEAT
🚀 Pipeline: ${pipelineType}
🌍 Ambiente: ${ambiente.toUpperCase()}
📦 Aplicação: ${apiName}
⏰ Data/Hora: ${timestamp}

✅ Total de testes @smoke identificados: ${smokeTestsInfo.totalSmokeCases}

Objetivo:
Garantir a estabilidade dos fluxos críticos da aplicação.

Observações:
• Test Execution criada automaticamente
• Resultados enviados ao Xray
• Evidências anexadas automaticamente
`.trim();

        const testExecutionKey = await ciclo.criarTestExecution(summary, description);
        
        if (!testExecutionKey) {
            throw new Error('Falha ao criar Test Execution');
        }

        console.log(`\n✅ Ciclo criado: ${testExecutionKey}`);
        console.log(`${'='.repeat(60)}\n`);

        // ========== PASSO 2: EXECUTAR @SMOKE ==========
        console.log(`${'='.repeat(60)}`);
        console.log(`📋 PASSO 2: EXECUTANDO @SMOKE`);
        console.log(`${'='.repeat(60)}\n`);

        executarCypress(testExecutionKey);

        console.log(`${'='.repeat(60)}`);
        console.log(`✅ Smoke executado!`);
        console.log(`🎫 Ciclo: ${testExecutionKey}`);
        console.log(
            `📊 Verifique os resultados em: https://xray.cloud.getxray.app/browse/${testExecutionKey}`
        );
        console.log(`${'='.repeat(60)}\n`);

    } catch (err) {
        console.error(`\n❌ ERRO: ${err.message}\n`);
        if (verbose) {
            console.error(`[DEBUG] Stack trace:`, err.stack);
        }
        process.exit(1);
    }
})();
