const fs = require('fs')
const path = require('path')
const axios = require('axios')
const https = require('https');

async function xrayJunitUploader(spec, results, env) {
    // Define caminhos do spec
    const specPath = spec.absolute
    const source = fs.readFileSync(specPath, 'utf8')
    console.log('xrayJunitUploader chamado para o spec:', spec.relative);

    // Procura primeiro a TEST_EXECUTION_KEY gerada pela pipeline.
    // Caso não exista, tenta buscar o comentário do spec para manter compatibilidade local.
    const execMatch = source.match(/@testExecutionKey=([A-Z]+-\d+)/)

    const testExecKey =
        process.env.TEST_EXECUTION_KEY ||
        execMatch?.[1]

    if (!testExecKey) {
        console.log(
            `Nenhuma TEST_EXECUTION_KEY encontrada para ${spec.relative}. Upload cancelado.`
        )
        return
    }

    if (process.env.TEST_EXECUTION_KEY) {
        console.log(
            `TEST_EXECUTION_KEY recebida da pipeline: ${testExecKey}`
        )
    } else {
        console.log(
            `TEST_EXECUTION_KEY obtida do spec: ${testExecKey}`
        )
    }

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
    const clientId = 'E4E8E6705A3F4D6DA7CAEB2051F6F375'
    const clientSecret = 'dd36859bb25e9f45fe8beb24f2946f64c56b9076ec8f687428427ef7b071cc28'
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

module.exports = xrayJunitUploader