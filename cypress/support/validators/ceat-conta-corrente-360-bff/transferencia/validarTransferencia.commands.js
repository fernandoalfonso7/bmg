Cypress.Commands.add('validarTransferenciaSucesso', (response) => {
  expect(response.body.success).to.eq(true)
  expect(response.body.code).to.eq(200)
  expect(response.body.data).to.have.property('idsRetorno')
  expect(response.body.data.idsRetorno).to.be.an('array')
})
