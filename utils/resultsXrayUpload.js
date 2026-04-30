const fs = require('fs')
const path = require('path')
const axios = require('axios')
const https = require('https');

async function uploadResultsToXray(spec, results, env) {
    // Define caminhos do spec
    const specPath = spec.absolute
    const source = fs.readFileSync(specPath, 'utf8')
    console.log('uploadResultsToXray chamado para o spec:', spec.relative);

    // Extrai o valor da execution key procurando por @testExecutionKey=ABCD-1234 no arquivo de teste
    const execMatch = source.match(/@testExecutionKey=([A-Z]+-\d+)/)
    if (!execMatch) {
        console.log(`@testExecutionKey nao encontrada em ${spec.relative}. Upload cancelado.`)
        return
    }
    const testExecKey = execMatch[1]
    console.log('Chave do Test Execution encontrada:', testExecKey);

    // Constroi o caminho do XML
    const suiteFilename = path.basename(spec.relative)
    const xmlFilename = `${suiteFilename}-results.xml`
    const xmlPath = path.resolve('cypress/reports', xmlFilename)
    if (!fs.existsSync(xmlPath)) {
        console.log(`Report nao encontrado em ${xmlPath}. Cancelando envio para chave ${testExecKey}`)
        return
    }
    console.log('Arquivo XML encontrado no caminho:', xmlPath);

    // Pega credenciais de autenticacao
    const clientId = 'DB5ED45233CA4C8C9450C1AE713C1933'
    const clientSecret = '479bd8406cd611e374bb696b8d81ad911897a6e4d17229714c8a38ba7a72e91b'
    if (!clientId || !clientSecret) {
        console.log ('Credenciais nao encontradas.')
        return
    }

    // Faz a autenticacao com o Xray e pega o Bearer Token
    console.log('Credenciais encontradas. Autenticando...');
    let token
    try {
        const response = await axios.post(
            'https://xray.cloud.getxray.app/api/v1/authenticate',
            {
              client_id: clientId,
              client_secret: clientSecret,
            },
            {
              httpsAgent: new https.Agent({ rejectUnauthorized: false }),
              headers: {
                'Content-Type': 'application/json',
              },
              timeout: 20000,
            }
        );
        token = response.data.replace(/"/g, '');
        console.log('Atenticado com sucesso');
    } catch (err) {
        console.log('Falha na autenticacao com o Xray:', err.response?.data || err.message)
        return
    }

    // Prepara o arquivo e faz o envio
    const xmlContent = fs.readFileSync(xmlPath, 'utf8');
    if (!xmlContent.trim()) {
        console.log('O arquivo XML está vazio. Cancelando envio.');
        return;
    }
    console.log('XML pronto para envio. Tamanho:', xmlContent.length);

    // Define a URL para o envio com base na ${testExecKey}, e faz o envio do arquvi definido no xmlContent.
    const url = `https://xray.cloud.getxray.app/api/v1/import/execution/junit?testExecKey=${testExecKey}`
    console.log('URL definida, fazendo envio: ', url);
    try {
        const resp = await axios.post(url, xmlContent, {
            httpsAgent: new https.Agent({ rejectUnauthorized: false }),
            headers: {
                'Content-Type': 'text/xml',
                Authorization: `Bearer ${token}`,
            },
            timeout: 20000,
        });

        console.log(`Report ${xmlFilename} enviado para ${testExecKey}. Resposta:`, resp.data)
    } catch (err) {
        console.log(`Envio de resultado falhou para ${testExecKey}:`, err.response?.data || err.message)
    }
}

module.exports = uploadResultsToXray