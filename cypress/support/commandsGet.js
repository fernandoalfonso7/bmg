Cypress.Commands.add('getGenerico', (endPoint, id, auth) => {
    const env = Cypress.env('env');
    const requestUrl = url ? url + endpoint : Cypress.env(env) + endpoint;
    cy.request({
        method: 'GET',
        url: Cypress.env(env) + endPoint + `${id}`,
        failOnStatusCode: false,
        headers: {
            'Authorization': auth,
            'Content-type': 'application/json; charset=UTF-8'
        },
    })
})

Cypress.Commands.add('getManipulaQs', (endpoint, objetoQs, auth) => {
    const env = Cypress.env('env');
    const requestUrl = url ? url + endpoint : Cypress.env(env) + endpoint;
    cy.request({
        method: 'GET',
        url: Cypress.env(env) + endpoint,
        failOnStatusCode: false,
        qs: objetoQs,
        headers: {
            'Authorization': 'Bearer ' + auth,
            'Content-type': 'application/json; charset=UTF-8'
        },
    })
})

Cypress.Commands.add('getOutraURL', (url, objetoQs, auth) => {
    cy.request({
        method: 'GET',
        url: url,
        failOnStatusCode: false,
        qs: objetoQs,
        headers: {
            'Authorization': 'Bearer ' + auth,
            'Content-type': 'application/json; charset=UTF-8'
        },
    })
})