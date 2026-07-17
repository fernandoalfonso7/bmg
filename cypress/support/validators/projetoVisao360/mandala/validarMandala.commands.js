Cypress.Commands.add('validarMandalaVisaoCliente200', (response) => {

  expect(
    response.body.success,
    'Response deve retornar success=true'
  ).to.eq(true)

  expect(
    response.body.code,
    'Response deve retornar status interno 200'
  ).to.eq(200)

  expect(
    response.body,
    'Response deve conter o objeto data'
  ).to.have.property('data')

  expect(
    response.body.data,
    'Data deve ser um objeto'
  ).to.be.an('object')

  expect(
    response.body.data,
    'Data deve possuir o campo vip'
  ).to.have.property('vip')

  expect(
    response.body.data,
    'Data deve possuir o campo isFuncionarioBmg'
  ).to.have.property('isFuncionarioBmg')

  if (response.body.data.modulos !== null) {

    expect(
      response.body.data.modulos,
      'Modulos deve ser uma lista'
    ).to.be.an('array')

    response.body.data.modulos.forEach((modulo, index) => {

      expect(
        modulo,
        `Modulo ${index + 1} deve possuir titulo`
      ).to.have.property('titulo')

      expect(
        modulo,
        `Modulo ${index + 1} deve possuir prioridade`
      ).to.have.property('prioridade')

      expect(
        modulo,
        `Modulo ${index + 1} deve possuir notificacao`
      ).to.have.property('notificacao')

      expect(
        modulo,
        `Modulo ${index + 1} deve possuir observacao`
      ).to.have.property('observacao')
    })
  }

})