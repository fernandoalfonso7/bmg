Cypress.Commands.add('validarLimiteOperacionalItem', (item) => {
  expect(item).to.have.property('tipoConta')
  expect(item).to.have.property('codigoOperacao')
  expect(item).to.have.property('valorMinimo')
  expect(item).to.have.property('valorMaximo')
})
