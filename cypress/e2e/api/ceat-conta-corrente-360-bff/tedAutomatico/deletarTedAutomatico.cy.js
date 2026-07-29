// @testExecutionKey=SOCT-3619

import { tedAutomaticoRoutes }
  from '../../../../routes/ceat-conta-corrente-360-bff/tedAutomatico.routes'

import { deletarTedAutomaticoData as data }
  from '../../../../support/data/ceat-conta-corrente-360-bff/tedAutomatico/deletarTedAutomatico.data'

describe('CEAT - Conta Corrente 360', () => {

  const documento = data.documento

  function executarRequest(route, qs, failOnStatusCode = false) {
    return cy.requestGlobal(
      'DELETE',
      Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
      route,
      {
        qs,
        failOnStatusCode,
        headers: {
          'x-api-documento': documento
        },
        auth: {
          bearer: Cypress.env('authTokenCeat')
        }
      }
    )
  }

  context('Grupo: TED Automático', () => {

    before(() => {
      cy.gerarTokenCeat()
      cy.autenticarCpf()
    })

    beforeEach(() => {
      Cypress.env('tipoTeste', 'api')
      Cypress.env('apiProjeto', 'ceat-conta-corrente-360-bff')
      Cypress.env('apiGrupo', 'tedAutomatico')
    })

    it('CT001 - Deletar TED automático com beneficioId válido - retorna 200', {

      jiraKey: 'SOCT-4276',
      tags: ['@regressivo-contaCorrente360', '@smoke', '@ceat-conta-corrente-360-bff']

    }, () => {

      const params = data.valido

      const route = tedAutomaticoRoutes.deletar
        .replace('{beneficioId}', params.beneficioId)

      // ✅ GARANTIA DE DADO
      cy.garantirTedAutomaticoExistente({
        beneficioId: params.beneficioId,
        origem: params.origem,
        usuario: params.usuario,
        body: params.body
      })

      executarRequest(route, {
        origem: params.origem,
        usuario: params.usuario
      }).then((response) => {

        cy.validarStatusCode(response, 200)

        cy.validarSchemaResposta(
          'ceat-conta-corrente-360-bff/tedAutomatico/deleteTed200.json',
          response.body
        )

        expect(response.body.success).to.eq(true)
      })
    })

    it('CT002 - Deletar TED automático com beneficioId inexistente - retorna 422', {
      jiraKey: 'SOCT-4277',
      tags: ['@regressivo-contaCorrente360']
    }, () => {

      const params = data.beneficioIdInexistente

      const route = tedAutomaticoRoutes.deletar
        .replace('{beneficioId}', params.beneficioId)

      executarRequest(
        route,
        {
          origem: params.origem,
          usuario: params.usuario
        },
        false
      ).then((response) => {

        cy.validarStatusCode(response, 422)

        cy.validarSchemaResposta(
          'ceat-conta-corrente-360-bff/tedAutomatico/deleteTed422.json',
          response.body
        )

        cy.validarErro422Padrao(response, [
          {
            key: 'Erro',
            messages: ['Registro não encontrado.']
          }
        ])

        expect(response.body.success).to.eq(false)
      })
    })
  })
})