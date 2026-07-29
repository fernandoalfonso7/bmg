Cypress.Commands.add('validarStatusSessao200', (response) => {

  expect(response.body.success).to.eq(true)
  expect(response.body.code).to.eq(200)
  expect(response.body).to.have.property('data')

})