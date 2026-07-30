import { contasRoutes }
  from '../../../../routes/ceat-conta-corrente-360-bff/contas.routes'

Cypress.Commands.add('garantirContaBloqueada', (payload, documento) => {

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

    if (!bloqueioExistente) {

      cy.log(`⚠️ Não existe bloqueio → realizando bloqueio`)

      return cy.requestGlobal(
        'POST',
        Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
        contasRoutes.bloquearConta,
        {
          body: payload,
          auth: { bearer: Cypress.env('authTokenCeat') },
          headers: {
            'X-Api-Documento': documento
          },
          failOnStatusCode: false
        }
      ).then((res) => {

        if (!(res.status === 200 && res.body.success)) {
          throw new Error(`Erro no bloqueio: ${res.status}`)
        }

        cy.log('✅ Bloqueio realizado')
      })

    } else {
      cy.log(`✅ Conta já bloqueada`)
    }

    return null
  })
})