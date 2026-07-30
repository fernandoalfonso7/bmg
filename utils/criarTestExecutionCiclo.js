const axios = require('axios');
const https = require('https');
const FormData = require('form-data');
const { Buffer } = require('buffer');
require('dotenv').config();

class TestExecutionCicloV1Multipart {

    constructor() {

        this.baseURL = 'https://xray.cloud.getxray.app';

        this.usuario = 'E4E8E6705A3F4D6DA7CAEB2051F6F375';

        this.senha = 'dd36859bb25e9f45fe8beb24f2946f64c56b9076ec8f687428427ef7b071cc28';

        this.token = null;

        this.agent = new https.Agent({
            rejectUnauthorized: false
        });
    }

    async autenticar() {

        try {

            console.log('🔐 Autenticando no Xray Cloud');

            const response = await axios.post(
                `${this.baseURL}/api/v1/authenticate`,
                {
                    client_id: this.usuario,
                    client_secret: this.senha
                },
                {
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    httpsAgent: this.agent
                }
            );

            this.token = response.data.replace(/"/g, '');

            console.log('✅ Autenticação OK');

            return true;

        } catch (err) {

            console.error(
                '❌ Erro na autenticação:',
                err.response?.data || err.message
            );

            return false;
        }
    }

    async criarTestExecution(
        summary,
        description = '',
        projectKey = process.env.XRAY_PROJECT_KEY
    ) {

        try {

            if (!this.token) {
                await this.autenticar();
            }

            console.log('📝 Criando Test Execution...');

            const xrayJson = {
                tests: [],
                info: {
                    summary,
                    description,
                    project: projectKey
                }
            };

            const issueFields = {
                fields: {
                    project: {
                        key: projectKey
                    },
                    issuetype: {
                        name: 'Test Execution'
                    },
                    summary,
                    description
                }
            };

            const form = new FormData();

            form.append(
                'results',
                Buffer.from(JSON.stringify(xrayJson), 'utf8'),
                {
                    filename: 'results.json',
                    contentType: 'application/json'
                }
            );

            form.append(
                'info',
                Buffer.from(JSON.stringify(issueFields), 'utf8'),
                {
                    filename: 'info.json',
                    contentType: 'application/json'
                }
            );

            const response = await axios.post(
                `${this.baseURL}/api/v1/import/execution/multipart`,
                form,
                {
                    headers: {
                        ...form.getHeaders(),
                        Authorization: `Bearer ${this.token}`
                    },
                    httpsAgent: this.agent
                }
            );

            const executionKey =
                response.data?.testExecutionKey ||
                response.data?.key ||
                null;

            console.log(`✅ Test Execution criado: ${executionKey}`);

            return executionKey;

        } catch (err) {

            console.error(
                '❌ Erro ao criar Test Execution:',
                err.response?.data || err.message
            );

            return null;
        }
    }
}

module.exports = TestExecutionCicloV1Multipart;