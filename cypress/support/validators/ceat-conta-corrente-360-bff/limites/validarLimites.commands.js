Cypress.Commands.add('validarHistoricoLimitePix200', (response) => {

  expect(response.body.success).to.eq(true)
  expect(response.body.code).to.eq(200)

  expect(response.body.data).to.have.property('itens')
  expect(response.body.data).to.have.property('total')
  expect(response.body.data).to.have.property('tamanhoPagina')
  expect(response.body.data).to.have.property('paginaAtual')
  expect(response.body.data).to.have.property('totalPaginas')

  expect(response.body.data.itens).to.be.an('array')

})