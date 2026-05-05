import { contasRoutes }
  from '../../../../routes/projetoContaCorrente360/contas.routes'

Cypress.Commands.add('garantirContaDesbloqueada', (payload) => {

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

    if (bloqueioExistente) {

      cy.log(`⚠️ Já existe bloqueio com motivo ${payload.motivoBloqueio} → realizando desbloqueio`)

      return cy.requestGlobal(
        'POST',
        Cypress.env('url').ceat.projetoContaCorrente360,
        contasRoutes.desbloquearConta,
        {
          body: payload,
          auth: { bearer: Cypress.env('authTokenCeat') },
          failOnStatusCode: false
        }
      ).then(() => {
        cy.log('✅ Desbloqueio realizado → pronto para bloquear novamente')
      })

    } else {
      cy.log(`✅ Motivo ${payload.motivoBloqueio} NÃO existe → pode seguir com bloqueio`)
    }

    return null
  })
})