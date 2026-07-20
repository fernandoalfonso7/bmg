Cypress.Commands.add('validarMandalaVisaoCliente200', (response) => {

  const data = response.body.data
  const modulos = data.modulos

  cy.log('MANDALA | RESPONSE')

  cy.then(() => {
    expect(
      response.body.success,
      'Success deve ser true'
    ).to.be.true

    expect(
      response.body.code,
      'Code deve ser 200'
    ).to.eq(200)
  })

  cy.log('MANDALA | DADOS DO CLIENTE')

  cy.then(() => {
    expect(
      data,
      'Objeto data deve existir'
    ).to.be.an('object')

    expect(
      data,
      'Campo vip deve existir'
    ).to.have.property('vip')

    expect(
      data,
      'Campo isFuncionarioBmg deve existir'
    ).to.have.property('isFuncionarioBmg')
  })

  cy.log('MANDALA | ESTRUTURA DOS MÓDULOS')

  cy.then(() => {
    expect(
      modulos,
      'Lista de módulos deve existir'
    ).to.be.an('array')

    expect(
      modulos.length,
      'Devem existir exatamente 8 módulos'
    ).to.eq(8)
  })

  cy.log('MANDALA | SEQUÊNCIA DA MANDALA')

  cy.then(() => {

    const sequenciaEsperada = [
      { titulo: 'Impedimentos', prioridade: 1 },
      { titulo: 'Portal Negocie', prioridade: 2 },
      { titulo: 'Conta Corrente', prioridade: 3 },
      { titulo: 'Seguros', prioridade: 4 },
      { titulo: 'Investimentos', prioridade: 5 },
      { titulo: 'Propostas', prioridade: 6 },
      { titulo: 'Empréstimos', prioridade: 7 },
      { titulo: 'Cartões', prioridade: 8 }
    ]

    sequenciaEsperada.forEach((esperado, index) => {
      expect(
        modulos[index].titulo,
        `${esperado.prioridade} - ${esperado.titulo}`
      ).to.eq(esperado.titulo)

      expect(
        modulos[index].prioridade,
        `Prioridade do módulo "${esperado.titulo}"`
      ).to.eq(esperado.prioridade)
    })
  })

})