Cypress.Commands.add('validarLimiteOperacionalItem', (item) => {

  expect(
    item,
    '[LIMITES][ITEM] Item deve ser um objeto'
  ).to.be.an('object')

  expect(
    item,
    '[LIMITES][ITEM] Deve possuir tipoConta'
  ).to.have.property('tipoConta')

  expect(
    item,
    '[LIMITES][ITEM] Deve possuir codigoOperacao'
  ).to.have.property('codigoOperacao')

  expect(
    item,
    '[LIMITES][ITEM] Deve possuir descricaoOperacao'
  ).to.have.property('descricaoOperacao')

  expect(
    item,
    '[LIMITES][ITEM] Deve possuir horaInicio'
  ).to.have.property('horaInicio')

  expect(
    item,
    '[LIMITES][ITEM] Deve possuir horaFim'
  ).to.have.property('horaFim')

  expect(
    item,
    '[LIMITES][ITEM] Deve possuir valorMinimo'
  ).to.have.property('valorMinimo')

  expect(
    item,
    '[LIMITES][ITEM] Deve possuir valorMaximo'
  ).to.have.property('valorMaximo')

  expect(
    item.tipoConta,
    '[LIMITES][NEGÓCIO] tipoConta deve ser numérico'
  ).to.be.a('number')

  expect(
    item.codigoOperacao,
    '[LIMITES][NEGÓCIO] codigoOperacao deve ser numérico'
  ).to.be.a('number')

  expect(
    item.descricaoOperacao,
    '[LIMITES][NEGÓCIO] descricaoOperacao deve ser preenchida'
  ).to.be.a('string').and.not.be.empty

  expect(
    item.horaInicio,
    '[LIMITES][NEGÓCIO] horaInicio deve ser preenchida'
  ).to.be.a('string').and.not.be.empty

  expect(
    item.horaFim,
    '[LIMITES][NEGÓCIO] horaFim deve ser preenchida'
  ).to.be.a('string').and.not.be.empty

  expect(
    item.valorMinimo,
    '[LIMITES][NEGÓCIO] valorMinimo deve ser maior que zero'
  ).to.be.a('number').and.greaterThan(0)

  expect(
    item.valorMaximo,
    '[LIMITES][NEGÓCIO] valorMaximo deve ser maior que valorMinimo'
  ).to.be.a('number').and.greaterThan(item.valorMinimo)

})