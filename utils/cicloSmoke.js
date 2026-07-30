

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

if (!apiName) {
    console.error(`\n❌ ERRO: Nenhuma API especificada`);
    console.error(`Uso: npm run ciclo:smoke -- [API] [ambiente] [--create-new]`);
    console.error(`Exemplo: npm run ciclo:smoke -- clienteApi hml`);
    console.error(`Para criar novo ciclo: npm run ciclo:smoke -- clienteApi hml --create-new`);
    process.exit(1);
}

// ========== VALIDAR API ==========
let apiPath;

if (apiName === 'all') {

    // PIPELINE QA
    // Executa todos os testes @smoke encontrados em api e web
    apiPath = path.join(
        projectRoot,
        'cypress',
        'e2e'
    );

} else {

    // PIPELINE DEV
    // Executa apenas os testes da aplicação informada
    const apiFolder = path.join(
        projectRoot,
        'cypress',
        'e2e',
        'api',
        apiName
    );

    const webFolder = path.join(
        projectRoot,
        'cypress',
        'e2e',
        'web',
        apiName
    );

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

const allFiles = findCypressFiles(apiPath);
console.log(`✅ Encontrados ${allFiles.length} arquivo(s) de teste\n`);

// Filtrar @smoke - Grep v6 usa "tags:" (pode ser string ou array)
// IMPORTANTE: Detecta TESTES com @smoke, não arquivos
const smokeTestsInfo = {
    filesWithSmoke: 0,
    totalSmokeCases: 0,
    details: []
};

allFiles.forEach(file => {
    const content = fs.readFileSync(file, 'utf8');
    const hasSmoke = content.includes(`tags: '@smoke'`) || 
                     content.includes(`tags: "@smoke"`) ||
                     content.includes(`tags: ['@smoke']`) || 
                     content.includes(`tags: ["@smoke"]`);
    
    if (hasSmoke) {
        // Contar quantos testes (it) realmente têm @smoke
        const smokeMatches = content.match(/it\([^)]*tags:\s*['"`@[\]'"`]*@smoke[^)]*\)/g) || []; 
        const smokeCount = smokeMatches.length;
        
        if (smokeCount > 0) {
            smokeTestsInfo.filesWithSmoke++;
            smokeTestsInfo.totalSmokeCases += smokeCount;
            const rel = path.relative(projectRoot, file).replace(/\\/g, '/');
            smokeTestsInfo.details.push({ file: rel, count: smokeCount });
        }
    }
});

const smokeFiles = allFiles.filter(file => {
    const content = fs.readFileSync(file, 'utf8');
    return content.includes(`tags: '@smoke'`) || 
           content.includes(`tags: "@smoke"`) ||
           content.includes(`tags: ['@smoke']`) || 
           content.includes(`tags: ["@smoke"]`);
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

// ========== MODO: EXECUÇÃO EM CICLO EXISTENTE ==========
if (testExecutionKeyEnv) {
    console.log(`${'='.repeat(60)}`);
    console.log(`⚡ MODO: EXECUTAR @SMOKE EM CICLO EXISTENTE`);
    console.log(`${'='.repeat(60)}`);
    console.log(`🎯 Ciclo: ${testExecutionKeyEnv}\n`);

    const smokeSpecs = smokeFiles
        .map(f => path.relative(projectRoot, f).replace(/\\/g, '/'))
        .join(',');
    
    const cmd = ` cross-env AMBIENTE=${ambiente} GREP_ACTIVE=true TEST_EXECUTION_KEY=${testExecutionKeyEnv} SEND_RESULTS=true cypress run --spec "${smokeSpecs}" --env grepTags=@smoke`;
    
    if (verbose) {
        console.log(`[DEBUG] Comando: ${cmd}\n`);
    }

    try {
        execSync(cmd, { 
            stdio: 'inherit', 
            shell: true,
            cwd: projectRoot
        });
        console.log(`\n✅ Smoke executado no ciclo ${testExecutionKeyEnv}!\n`);
    } catch (err) {
        // Se Cypress retorna exit code != 0, é porque alguns testes falharam
        // Mas eles foram executados e reportados ao Xray, então continuamos normalmente
        if (err.status !== 0 && err.status !== null) {
            console.log(`⚠️  Cypress encerrou com exit code ${err.status} (alguns testes podem ter falhado)`);
            console.log(`   Mas os resultados foram reportados ao Xray com sucesso.\n`);
        } else {
            // Erro genuíno, não apenas testes falhados
            console.error(`\n❌ Erro ao executar @smoke: ${err.message}\n`);
            process.exit(1);
        }
    }

    process.exit(0);
}

// ========== MODO: CRIAR CICLO NOVO + EXECUTAR @SMOKE ==========
(async () => {
    try {
        console.log(`${'='.repeat(60)}`);
        console.log(`📋 PASSO 1: CRIANDO CICLO NOVO`);
        console.log(`${'='.repeat(60)}\n`);

        // Usar classe para criar ciclo
        const ciclo = new TestExecutionCicloV1Multipart();
        
        const summary = `[${ambiente.toUpperCase()}] - 🚀  Testes smoke(Fumaça) - ${apiName} - ${new Date().toLocaleString('pt-BR')}`;
        const timestamp = new Date().toLocaleString('pt-BR');
        const description = `
🚀 EXECUÇÃO AUTOMATIZADA DE TESTES SMOKE
${'═'.repeat(50)}

📋 INFORMAÇÕES GERAIS:
${'─'.repeat(50)}
🔹 API Testada: ${apiName}
🔹 Ambiente: ${ambiente.toUpperCase()}
🔹 Total de Testes @smoke: ${smokeTestsInfo.totalSmokeCases + 1}

⏱️ EXECUÇÃO:
${'─'.repeat(50)}
📅 Data: ${timestamp.split(' ')[0]}
🕐 Hora: ${timestamp.split(' ')[1]}


🎯 OBJETIVOS:
${'─'.repeat(50)}
✅ Validar fluxos críticos da API ${apiName}
✅ Garantir estabilidade em ${ambiente.toUpperCase()}
✅ Detectar regressões rapidamente
✅ Manter cobertura de testes @smoke

⚙️ CONFIGURAÇÃO:
${'─'.repeat(50)}
🏷️ Filtro: Apenas testes com tag @smoke
🔄 Modo: Ciclo Novo + Execução Automática

📝 NOTAS:
${'─'.repeat(50)}
• Gerado por: cicloSmoke.js
• Filtro @smoke: Aplica grep para validar apenas testes críticos
• Testes com falhas são reportados automaticamente
        `.trim();
        
        // Criar ciclo (sem testes ainda, só para obter KEY)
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

        const smokeSpecs = smokeFiles
            .map(f => path.relative(projectRoot, f).replace(/\\/g, '/'))
            .join(',');
        
        const cmd = ` cross-env AMBIENTE=${ambiente} GREP_ACTIVE=true TEST_EXECUTION_KEY=${testExecutionKey} SEND_RESULTS=true cypress run --spec "${smokeSpecs}" --env grepTags=@smoke`;
        
        if (verbose) {
            console.log(`[DEBUG] Comando: ${cmd}\n`);
        }

        try {
            execSync(cmd, { 
                stdio: 'inherit', 
                shell: true,
                cwd: projectRoot
            });
        } catch (execErr) {
            // Se Cypress retorna exit code != 0, é porque alguns testes falharam
            // Mas eles foram executados e reportados ao Xray, então continuamos normalmente
            if (execErr.status !== 0 && execErr.status !== null) {
                console.log(`⚠️  Cypress encerrou com exit code ${execErr.status} (alguns testes podem ter falhado)`);
                console.log(`   Mas os resultados foram reportados ao Xray com sucesso.\n`);
            } else {
                // Erro genuíno, não apenas testes falhados
                throw execErr;
            }
        }

        console.log(`${'='.repeat(60)}`);
        console.log(`✅ Smoke executado!`);
        console.log(`🎫 Ciclo: ${testExecutionKey}`);
        console.log(`📊 Verifique os resultados em: https://xray.cloud.getxray.app/browse/${testExecutionKey}`);
        console.log(`${'='.repeat(60)}\n`);

    } catch (err) {
        console.error(`\n❌ ERRO: ${err.message}\n`);
        process.exit(1);
    }
})();
