import { contasRoutes }
  from '../../../../routes/ceat-conta-corrente-360-bff/contas.routes'

Cypress.Commands.add('garantirContaDesbloqueada', (payload, documento) => {

  cy.log(`🔎 Consultando bloqueios da conta ${payload.agencia}/${payload.numeroConta}`)

  return cy.requestGlobal(
    'GET',
    Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
    contasRoutes.buscarBloqueioContasAgCc,
    {
      qs: {
        agencia: payload.agencia,
        conta: payload.numeroConta
      },
      auth: { bearer: Cypress.env('authTokenCeat') },
      headers: {
        'X-Api-Documento': documento
      },
      failOnStatusCode: false
    }
  ).then((response) => {

    const bloqueios = response.body?.data || []

    const bloqueioExistente = bloqueios.find(
      b => b.motivoBloqueio === payload.motivoBloqueio
    )

    if (bloqueioExistente) {

      cy.log(`⚠️ Já existe bloqueio → realizando desbloqueio`)

      return cy.requestGlobal(
        'POST',
        Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
        contasRoutes.desbloquearConta,
        {
          body: payload,
          auth: { bearer: Cypress.env('authTokenCeat') },
          headers: {
            'X-Api-Documento': documento
          },
          failOnStatusCode: false
        }
      ).then((res) => {

        if (res.status === 200 && res.body.success) {
          cy.log('✅ Desbloqueio realizado → pronto para bloquear novamente')
        }

      })

    } else {

      cy.log(`✅ Nenhum bloqueio encontrado → pode seguir com bloqueio`)
    }

    return null
  })
})