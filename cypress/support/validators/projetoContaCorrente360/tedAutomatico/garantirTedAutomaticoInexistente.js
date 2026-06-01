import { tedAutomaticoRoutes }
  from '../../../../../routes/projetoContaCorrente360/tedAutomatico.routes'

/**
 * Garante que um TED automático para o benefício informado não existe,
 * deletando-o caso esteja cadastrado.
 * @param {object} payload - { beneficioId, origem, usuario }
 */
Cypress.Commands.add('garantirTedAutomaticoInexistente', (payload) => {

  cy.log(`🔎 Verificando TED automático para benefício ${payload.beneficioId}`)

  const consultarRoute = tedAutomaticoRoutes.consultar
    .replace('{beneficioId}', payload.beneficioId)

  return cy.requestGlobal(
    'GET',
    Cypress.env('url').ceat.projetoContaCorrente360,
    consultarRoute,
    {
      auth: { bearer: Cypress.env('authTokenCeat') },
      failOnStatusCode: false
    }
  ).then((response) => {

    if (response.status === 200 && response.body?.success) {

      cy.log(`⚠️ TED automático encontrado para benefício ${payload.beneficioId} → realizando exclusão`)

      const deletarRoute = tedAutomaticoRoutes.deletar
        .replace('{beneficioId}', payload.beneficioId)

      return cy.requestGlobal(
        'DELETE',
        Cypress.env('url').ceat.projetoContaCorrente360,
        deletarRoute,
        {
          qs: {
            origem: payload.origem,
            usuario: payload.usuario
          },
          auth: { bearer: Cypress.env('authTokenCeat') },
          failOnStatusCode: false
        }
      ).then(() => {
        cy.log('✅ TED automático removido → pronto para cadastro')
      })

    } else {
      cy.log(`✅ TED automático não encontrado para benefício ${payload.beneficioId} → pode prosseguir`)
    }

    return null
  })
})
