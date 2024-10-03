Cypress.Commands.add('patchGenerico', (endpoint, id, objetoJson, auth) => {
    const env = Cypress.env('env');
    const requestUrl = url ? url + endpoint : Cypress.env(env) + endpoint;
    cy.request({
       method: 'PATCH',
       url: Cypress.env(env) + endpoint + `${id}`,
       failOnStatusCode: false,
       body: objetoJson,
       headers: {
            'Authorization': auth,
            'Content-type': 'application/json; charset=UTF-8'
       },
    })
 })

 Cypress.Commands.add('patchGenericoId', (endpoint1, endpoint2, id, objetoJson, auth) => {
    const env = Cypress.env('env');
    const requestUrl = url ? url + endpoint : Cypress.env(env) + endpoint;
    cy.request({
       method: 'PATCH',
       url: Cypress.env(env) + endpoint1 + `${id}` + endpoint2,
       failOnStatusCode: false,
       body: objetoJson,
       headers: {
            'Authorization': auth,
            'Content-type': 'application/json; charset=UTF-8'
       },
    })
 })