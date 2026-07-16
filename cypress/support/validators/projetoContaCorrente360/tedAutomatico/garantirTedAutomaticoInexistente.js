import { tedAutomaticoRoutes }
  from '../../../../routes/projetoContaCorrente360/tedAutomatico.routes'

import { cadastrarTedAutomaticoData }
  from '../../../data/projetoContaCorrente360/tedAutomatico/cadastrarTedAutomatico.data'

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
      headers: {
        'x-api-documento': cadastrarTedAutomaticoData.documento
      },
      auth: {
        bearer: Cypress.env('authTokenCeat')
      },
      failOnStatusCode: false
    }
  ).then((response) => {

    const registroExiste = response.body?.data

    if (registroExiste) {

      cy.log('⚠️ TED encontrado → realizando exclusão')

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
          headers: {
            'x-api-documento': cadastrarTedAutomaticoData.documento
          },
          auth: {
            bearer: Cypress.env('authTokenCeat')
          },
          failOnStatusCode: false
        }
      ).then(() => {
        cy.log('✅ TED removido → pronto para cadastro')
      })

    } else {
      cy.log('✅ TED não existe → pode cadastrar')
    }

    return null
  })
})