const { expect } = require("chai").use(require('chai-json-schema'));

/**
 * Comando unificado para realizar requisições HTTP.
 *
 * @param {'GET'|'POST'|'PUT'|'PATCH'|'DELETE'} method - Método HTTP
 * @param {string|null} url - URL base. Se null ou falsy, usa Cypress.env('env') automaticamente
 * @param {string} endpoint - Caminho do endpoint (ex: '/v1/recurso')
 * @param {object} [options={}] - Opções da requisição
 * @param {object} [options.body] - Corpo da requisição (JSON ou form data)
 * @param {object} [options.qs] - Parâmetros de query string
 * @param {object} [options.headers] - Headers adicionais ou de substituição
 * @param {object} [options.auth] - Configuração de autenticação:
 *   - { bearer: 'token' }               → Authorization: Bearer <token>
 *   - { xToken: 'token' }               → X-access-token: <token>
 *   - { basic: { user, pass } }         → Basic Auth via campo auth do cy.request
 *   - { dual: { auth, internalToken } } → Authorization + Authorization-internal (APIs internas)
 * @param {string} [options.contentType] - Substitui o Content-Type padrão (application/json)
 * @param {string} [options.idSuffix] - ID ou path extra adicionado ao final da URL
 * @param {boolean} [options.isForm=false] - Se true, serializa o body como application/x-www-form-urlencoded
 * @yields Resposta completa do cy.request
 *
 * @example
 * // GET com Bearer token
 * cy.requestGlobal('GET', rota.minhaApi, '/v1/clientes', { auth: { bearer: token } })
 *
 * @example
 * // POST com body e Bearer token
 * cy.requestGlobal('POST', rota.minhaApi, '/v1/cancelamento', { body: payload, auth: { bearer: token } })
 *
 * @example
 * // GET usando a URL padrão do ambiente (Cypress.env('env'))
 * cy.requestGlobal('GET', null, '/v1/recurso', { auth: { bearer: token } })
 *
 * @example
 * // DELETE com ID no path
 * cy.requestGlobal('DELETE', rota.minhaApi, '/v1/cliente/', { idSuffix: '123', auth: { xToken: token } })
 */
Cypress.Commands.add('requestGlobal', (method, url, endpoint, options = {}) => {
    const {
        body,
        qs,
        headers: extraHeaders = {},
        auth,
        contentType,
        idSuffix = '',
        isForm = false,
    } = options;

    const baseUrl = url ? url : Cypress.env('env');
    const requestUrl = baseUrl + endpoint + idSuffix;

    const defaultContentType = isForm
        ? 'application/x-www-form-urlencoded'
        : (contentType ?? 'application/json');

    const headers = { 'Content-Type': defaultContentType, ...extraHeaders };
    const requestOptions = { method, url: requestUrl, failOnStatusCode: false, headers };

    // Configura autenticação
    if (auth?.bearer) {
        headers['Authorization'] = `Bearer ${auth.bearer}`;
    } else if (auth?.xToken) {
        headers['X-access-token'] = auth.xToken;
    } else if (auth?.dual) {
        headers['Authorization'] = auth.dual.auth;
        headers['Authorization-internal'] = auth.dual.internalToken;
    } else if (auth?.basic) {
        requestOptions.auth = { username: auth.basic.user, password: auth.basic.pass };
    }

    // Configura body
    if (body !== undefined) {
        requestOptions.body = isForm ? new URLSearchParams(body).toString() : body;
    }

    if (qs !== undefined) {
        requestOptions.qs = qs;
    }

    return cy.request(requestOptions);
});

Cypress.Commands.add('validarStatusCode', (response, statusCode) => {
   expect(response.status).to.equal(statusCode)
   cy.log('Status code validado com sucesso: ' + statusCode)
});

Cypress.Commands.add('validarValorCampo', (response, campo, valor) => {
   expect(response).to.have.property(campo, valor);
   cy.log(`Valor do campo ${campo} validado com sucesso!`)
});

Cypress.Commands.add('validarContainsCampo', (response, campo, valor) => {
    expect(response).to.contains(valor);
    cy.log(`Valor do campo ${campo} validado com sucesso!`)
 });

Cypress.Commands.add('validarValorCampoVetor', (response, campo, valor) => {
   const tamanho = response.length;
   for (let i = 0; i < tamanho; i++) {
      expect(response[i]).to.have.property(campo, valor);
   }
   cy.log(`Valor do campo ${campo} validado com sucesso!`)
});

Cypress.Commands.add('validarContrato', (schemaPath, responseBody) => {
   cy.log('Response Body:', JSON.stringify(responseBody, null, 2));
   cy.readFile(`cypress/schemas/${schemaPath}`).then((schema) => {
      expect(responseBody).to.be.jsonSchema(schema);
      cy.log('Contrato validado com sucesso!')
   });
});

Cypress.Commands.add('obterDataAtual', () => {
   const dataAtual = new Date()
   const ano = dataAtual.getFullYear()
   const mes = (dataAtual.getMonth() + 1).toString().padStart(2,'0')
   const dia = dataAtual.getDate().toString().padStart(2,'0')
   return `${dia}/${mes}/${ano}`
})