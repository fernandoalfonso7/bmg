
Cypress.Commands.add('deleteGenerico', (endpoint1, id, auth) => {
    const env = Cypress.env('env');
    const requestUrl = url ? url + endpoint : Cypress.env(env) + endpoint;
    cy.request({
       method: 'DELETE',
       url: Cypress.env(env) + endpoint1 + `${id}`,
       failOnStatusCode: false,
       headers: {
            'Authorization': auth,
            'Content-type': 'application/json; charset=UTF-8'
       },
    })
 })