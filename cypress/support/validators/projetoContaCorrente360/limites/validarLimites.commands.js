Cypress.Commands.add('validarLimiteOperacionalItem', (item) => {
  expect(item).to.have.property('tipoConta')
  expect(item).to.have.property('codigoOperacao')
  expect(item).to.have.property('valorMinimo')
  expect(item).to.have.property('valorMaximo')
})

Cypress.Commands.add('validarHistoricoLimitePixItem', (item) => {
  expect(item).to.have.property('id')
  expect(item).to.have.property('tipoLimite')
  expect(item).to.have.property('dataSolicitacao')
  expect(item).to.have.property('origem')
  expect(item).to.have.property('usuarioSolicitante')
  expect(item).to.have.property('usuarioAlteracao')
  expect(item).to.have.property('dataAlteracao')
  expect(item).to.have.property('solicitacao')

  expect(item.id).to.be.a('string')
  expect(item.dataSolicitacao).to.be.a('string')
  expect(item.solicitacao).to.be.an('object')

  if (item.tipoLimite !== null) {
    expect(item.tipoLimite).to.be.a('string')
  }

  if (item.origem !== null) {
    expect(item.origem).to.be.a('string')
  }

  if (item.usuarioSolicitante !== null) {
    expect(item.usuarioSolicitante).to.be.a('string')
  }

  if (item.usuarioAlteracao !== null) {
    expect(item.usuarioAlteracao).to.be.a('string')
  }

  if (item.dataAlteracao !== null) {
    expect(item.dataAlteracao).to.be.a('string')
  }
})
