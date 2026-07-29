import { tedAutomaticoRoutes }
  from '../../../../routes/ceat-conta-corrente-360-bff/tedAutomatico.routes'

import { cadastrarTedAutomaticoData }
  from '../../../data/ceat-conta-corrente-360-bff/tedAutomatico/cadastrarTedAutomatico.data'

/**
 * Garante que um TED automático para o benefício informado exista,
 * criando-o caso não esteja cadastrado.
 */
Cypress.Commands.add('garantirTedAutomaticoExistente', (payload) => {

  cy.log(`🔎 Verificando TED automático para benefício ${payload.beneficioId}`)

  const consultarRoute = tedAutomaticoRoutes.consultar
    .replace('{beneficioId}', payload.beneficioId)

  return cy.requestGlobal(
    'GET',
    Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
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

    if (response.status === 200 && response.body?.success) {
      cy.log(`✅ TED automático já existe para benefício ${payload.beneficioId}`)
      return null
    }

    cy.log('⚠️ TED automático NÃO encontrado → realizando inclusão')

    const incluirRoute = tedAutomaticoRoutes.cadastrar

    const body = payload.body || {
      ...cadastrarTedAutomaticoData.cadastroValido.body,
      numeroBeneficio: payload.beneficioId,
      origem: payload.origem,
      usuario: payload.usuario
    }

    return cy.requestGlobal(
      'POST',
      Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
      incluirRoute,
      {
        body,
        headers: {
          'x-api-documento': cadastrarTedAutomaticoData.documento
        },
        auth: {
          bearer: Cypress.env('authTokenCeat')
        },
        failOnStatusCode: false
      }
    ).then((responseInclusao) => {

      cy.validarStatusCode(responseInclusao, 200)

      cy.log('✅ TED automático criado → pronto para exclusão/atualização')

      return null
    })
  })
})