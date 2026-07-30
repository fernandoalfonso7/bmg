const axios = require('axios');
const https = require('https');
const path = require('path');
const FormData = require('form-data');
const fs = require('fs');
const { Buffer } = require('buffer');
require('dotenv').config();

class TestExecutionCicloV1Multipart {

    constructor() {

        // Reaproveitando exatamente as mesmas credenciais
        // já utilizadas pelo xrayJunitUploader

        this.baseURL = 'https://xray.cloud.getxray.app';

        this.usuario = 'E4E8E6705A3F4D6DA7CAEB2051F6F375';

        this.senha = 'dd36859bb25e9f45fe8beb24f2946f64c56b9076ec8f687428427ef7b071cc28';

        this.token = null;

        this.agent = new https.Agent({
            rejectUnauthorized: false
        });

        if (!this.baseURL || !this.usuario || !this.senha) {

            console.error(
                '❌ Configuração do Xray inválida.'
            );

            process.exit(1);
        }
    }

    async autenticar() {

        try {

            console.log('🔐 Autenticando no Xray Cloud');

            const url =
                `${this.baseURL.replace(/\/$/, '')}/api/v1/authenticate`;

            const response = await axios.post(
                url,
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

            console.log(
                '📝 Criando Test Execution via Xray API V1 (multipart)...'
            );

            const now = new Date().toISOString();

            const testsArray = [];

            const xrayJson = {
                tests: testsArray,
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
                Buffer.from(
                    JSON.stringify(xrayJson),
                    'utf8'
                ),
                {
                    filename: 'results.json',
                    contentType: 'application/json'
                }
            );

            form.append(
                'info',
                Buffer.from(
                    JSON.stringify(issueFields),
                    'utf8'
                ),
                {
                    filename: 'info.json',
                    contentType: 'application/json'
                }
            );

            const url =
                `${this.baseURL.replace(/\/$/, '')}/api/v1/import/execution/multipart`;

            const response = await axios.post(
                url,
                form,
                {
                    headers: {
                        ...form.getHeaders(),
                        Authorization: `Bearer ${this.token}`
                    },
                    httpsAgent: this.agent,
                    maxContentLength: Infinity,
                    maxBodyLength: Infinity
                }
            );

            const executionKey =
                response.data?.testExecutionKey ||
                response.data?.key ||
                null;

            console.log(
                `✅ Test Execution criado: ${executionKey}`
            );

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