import { contasRoutes }
  from '../../../../routes/projetoContaCorrente360/contas.routes'

Cypress.Commands.add('garantirContaBloqueada', (payload) => {

  cy.log(`🔎 Consultando bloqueios da conta ${payload.agencia}/${payload.numeroConta}`)

  return cy.requestGlobal(
    'GET',
    Cypress.env('url').ceat.projetoContaCorrente360,
    contasRoutes.buscarBloqueioContasAgCc,
    {
      qs: {
        agencia: payload.agencia,
        conta: payload.numeroConta
      },
      auth: { bearer: Cypress.env('authTokenCeat') },
      failOnStatusCode: false
    }
  ).then((response) => {

    const bloqueios = response.body?.data || []

    const bloqueioExistente = bloqueios.find(
      b => b.motivoBloqueio === payload.motivoBloqueio
    )

    if (!bloqueioExistente) {

      cy.log(`⚠️ Não existe bloqueio com motivo ${payload.motivoBloqueio} → realizando bloqueio`)

      return cy.requestGlobal(
        'POST',
        Cypress.env('url').ceat.projetoContaCorrente360,
        contasRoutes.bloquearConta,
        {
          body: payload,
          auth: { bearer: Cypress.env('authTokenCeat') },
          failOnStatusCode: false
        }
      ).then(() => {
        cy.log('✅ Bloqueio realizado → pronto para desbloquear')
      })

    } else {
      cy.log(`✅ Já existe bloqueio com motivo ${payload.motivoBloqueio} → pode seguir para desbloqueio`)
    }

    return null
  })
})