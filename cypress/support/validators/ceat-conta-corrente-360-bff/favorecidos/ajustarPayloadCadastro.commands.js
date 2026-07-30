import { favorecidosRoutes } from '../../../../routes/ceat-conta-corrente-360-bff/favorecidos.routes'

Cypress.Commands.add('ajustarPayloadCadastroFavorecido', (params) => {

  const route = favorecidosRoutes.consulta
    .replace('{agencia}', params.path.agencia)
    .replace('{conta}', params.path.conta)

  return cy.requestGlobal(
    'GET',
    Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
    route,
    {
      failOnStatusCode: false,
      auth: { bearer: Cypress.env('authTokenCeat') }
    }
  ).then((response) => {

    const payload = { ...params.body }
    const contas = response.body?.data?.contas || []

    // 🔥 NORMALIZAÇÃO COMPLETA
    const normalize = (v) => String(v).trim()

    const existeDuplicado = contas.some(c =>
      normalize(c.banco) === normalize(payload.banco) &&
      normalize(c.agencia) === normalize(payload.agencia) &&
      normalize(c.conta) === normalize(payload.conta) &&
      normalize(c.digitoConta) === normalize(payload.digitoConta)
    )

    // ✅ NÃO EXISTE
    if (!existeDuplicado) {
      cy.log('✅ Não existe duplicidade exata — segue payload original')
      return cy.wrap(payload)
    }

    // 🚨 EXISTE
    cy.log('⚠️ Já existe favorecido com dados idênticos — ajustando dígito')

    const digitosExistentes = contas
      .filter(c =>
        normalize(c.banco) === normalize(payload.banco) &&
        normalize(c.agencia) === normalize(payload.agencia) &&
        normalize(c.conta) === normalize(payload.conta)
      )
      .map(c => normalize(c.digitoConta))

    let novoDigito

    do {
      novoDigito = Math.floor(Math.random() * 90 + 10).toString()
    } while (digitosExistentes.includes(novoDigito))

    payload.digitoConta = novoDigito

    cy.log(`✅ Novo dígito gerado: ${novoDigito}`)

    return cy.wrap(payload)
  })
})