// @testExecutionKey=SOCT-3619

import { tedAutomaticoRoutes }
  from '../../../../routes/projetoContaCorrente360/tedAutomatico.routes'

import { consultarTedAutomaticoData as data }
  from '../../../../support/data/projetoContaCorrente360/tedAutomatico/consultarTedAutomatico.data'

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

    it('CT001 - Consultar TED automático com beneficioId válido - retorna 200', {
      jiraKey: 'SOCT-4274',
      tags: ['@api', '@ceat', '@tedAutomatico', '@contaCorrente360', '@smoke', '@e2e']
    }, () => {

      const params = data.valido
      const route = tedAutomaticoRoutes.consultar.replace('{beneficioId}', params.beneficioId)

      cy.requestGlobal(
        'GET',
        Cypress.env('url').ceat.projetoContaCorrente360,
        route,
        {
          auth: { bearer: Cypress.env('authTokenCeat') }
        }
      ).then((response) => {

        cy.validarStatusCode(response, 200)

        cy.validarSchemaResposta(
          'projetoContaCorrente360/tedAutomatico/getTed200.json',
          response.body
        )

        expect(response.body.success).to.eq(true)
        expect(response.body.data).to.have.property('numeroBeneficio')
        expect(response.body.data.numeroBeneficio).to.eq(params.beneficioId)
      })
    })

    it('CT002 - Consultar TED automático com beneficioId inexistente - retorna 422', {
      jiraKey: 'SOCT-4275',
      tags: ['@api', '@ceat', '@tedAutomatico', '@contaCorrente360']
    }, () => {

      const params = data.beneficioIdInexistente
      const route = tedAutomaticoRoutes.consultar.replace('{beneficioId}', params.beneficioId)

      cy.requestGlobal(
        'GET',
        Cypress.env('url').ceat.projetoContaCorrente360,
        route,
        {
          failOnStatusCode: false,
          auth: { bearer: Cypress.env('authTokenCeat') }
        }
      ).then((response) => {

        cy.validarStatusCode(response, 422)

        cy.validarSchemaResposta(
          'projetoContaCorrente360/tedAutomatico/getTed422.json',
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
