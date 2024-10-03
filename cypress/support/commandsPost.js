Cypress.Commands.add('postQsBody', (endpoint, objetoQs, auth, token, objetoJson) => {
    const env = Cypress.env('env');
    const requestUrl = url ? url + endpoint : Cypress.env(env) + endpoint;
    cy.request({
        method: 'POST',
        url: Cypress.env(env) + endpoint,
        failOnStatusCode: false,
        qs: objetoQs,
        body: objetoJson,
        headers: {
            'Authorization': auth,
            'Authorization-internal': token,
            'Content-type': 'application/json; charset=UTF-8'
        },
    })
})

Cypress.Commands.add('postGenerico', (url, endpoint, auth, objetoJson) => {
    const env = Cypress.env('env');
    const requestUrl = url ? url + endpoint : Cypress.env(env) + endpoint;
    if (auth) { headers['Authorization'] = 'Bearer ' + auth; }

    cy.request({
        method: 'POST',
        url: requestUrl,
        failOnStatusCode: false,
        body: objetoJson,
        headers: {
            'Content-type': 'application/json-patch+json; x-api-version=1'
        },
    })
})

Cypress.Commands.add('postAuthCgp021', (login, senha) => {
    cy.request({
        method: 'POST',
        url: 'http://slah2137:8080/autenticacao-api/usuarios/login-gaia',
        failOnStatusCode: false,
        body: {
            'login': login,
            'senha': senha,
        },
        headers: {

            'Content-type': 'application/x-www-form-urlencoded'
        },
    })
})

Cypress.Commands.add('postAuth', (endPoint, user, pass) => {
    const env = Cypress.env('env');
    const requestUrl = url ? url + endpoint : Cypress.env(env) + endpoint;
    cy.request({
        method: 'POST',
        url: endPoint,
        failOnStatusCode: false,
        auth: {
            'username': user,
            'password': pass
        },
    })
})

Cypress.Commands.add('postBodyHeader', (endpoint, objetoJson, auth) => {
    const env = Cypress.env('env');
    const requestUrl = url ? url + endpoint : Cypress.env(env) + endpoint;
    cy.request({
        method: 'POST',
        url: Cypress.env(env) + endpoint,
        failOnStatusCode: false,
        body: objetoJson,
        headers: {
            'Authorization': 'Bearer ' + auth,
            'Content-type': 'application/json; charset=UTF-8'
        },
    })
})