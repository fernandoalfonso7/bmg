// @testExecutionKey=SOCT-3619

import { tedAutomaticoRoutes }
  from '../../../../routes/projetoContaCorrente360/tedAutomatico.routes'

import { deletarTedAutomaticoData as data }
  from '../../../../support/data/projetoContaCorrente360/tedAutomatico/deletarTedAutomatico.data'

describe('CEAT - Conta Corrente 360', () => {

  context('Grupo: TED Automático', () => {

    before(() => {
      cy.gerarTokenCeat()
    })

    beforeEach(() => {
      Cypress.env('tipoTeste', 'api')
      Cypress.env('apiProjeto', 'projetoContaCorrente360')
      Cypress.env('apiGrupo', 'tedAutomatico')
    })

    it('CT001 - Deletar TED automático com beneficioId válido - retorna 200', {

      jiraKey: 'SOCT-4276',
      tags: ['@api', '@ceat', '@tedAutomatico', '@contaCorrente360', '@smoke', '@e2e']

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

      // ✅ EXECUTA DELETE
      cy.requestGlobal(
        'DELETE',
        Cypress.env('url').ceat.projetoContaCorrente360,
        route,
        {
          qs: {
            origem: params.origem,
            usuario: params.usuario
          },
          auth: { bearer: Cypress.env('authTokenCeat') }
        }
      ).then((response) => {

        cy.validarStatusCode(response, 200)

        cy.validarSchemaResposta(
          'projetoContaCorrente360/tedAutomatico/deleteTed200.json',
          response.body
        )

        expect(response.body.success).to.eq(true)
      })
    })

    it('CT002 - Deletar TED automático com beneficioId inexistente - retorna 422', {
      jiraKey: 'SOCT-4277',
      tags: ['@api', '@ceat', '@tedAutomatico', '@contaCorrente360']
    }, () => {

      const params = data.beneficioIdInexistente
      const route = tedAutomaticoRoutes.deletar.replace('{beneficioId}', params.beneficioId)

      cy.requestGlobal(
        'DELETE',
        Cypress.env('url').ceat.projetoContaCorrente360,
        route,
        {
          qs: {
            origem: params.origem,
            usuario: params.usuario
          },
          failOnStatusCode: false,
          auth: { bearer: Cypress.env('authTokenCeat') }
        }
      ).then((response) => {

        cy.validarStatusCode(response, 422)

        cy.validarSchemaResposta(
          'projetoContaCorrente360/tedAutomatico/deleteTed422.json',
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
