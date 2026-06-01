// @testExecutionKey=SOAC-XXX

import { tedAutomaticoRoutes }
  from '../../../../routes/projetoContaCorrente360/tedAutomatico.routes'

import { cadastrarTedAutomaticoData as data }
  from '../../../../support/data/projetoContaCorrente360/tedAutomatico/cadastrarTedAutomatico.data'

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

    it('CT001 - Cadastrar TED automático com dados válidos - retorna 200', {
      jiraKey: 'SOCT-XXXX',
      tags: ['@api', '@ceat', '@tedAutomatico', '@contaCorrente360', '@smoke', '@e2e']
    }, () => {

      const params = data.cadastroValido

      cy.requestGlobal(
        'POST',
        Cypress.env('url').ceat.projetoContaCorrente360,
        tedAutomaticoRoutes.cadastrar,
        {
          body: params.body,
          auth: { bearer: Cypress.env('authTokenCeat') }
        }
      ).then((response) => {

        cy.validarStatusCode(response, 200)

        cy.validarSchemaResposta(
          'projetoContaCorrente360/tedAutomatico/postTed200.json',
          response.body
        )

        expect(response.body.success).to.eq(true)
        expect(response.body.data).to.eq("Created")
      })
    })

    it('CT002 - Cadastrar TED automático já existente - retorna 422', {
      jiraKey: 'SOAC-XXX',
      tags: ['@api', '@ceat', '@tedAutomatico', '@contaCorrente360']
    }, () => {

      const params = data.cadastroExistente

      cy.requestGlobal(
        'POST',
        Cypress.env('url').ceat.projetoContaCorrente360,
        tedAutomaticoRoutes.cadastrar,
        {
          body: params.body,
          failOnStatusCode: false,
          auth: { bearer: Cypress.env('authTokenCeat') }
        }
      ).then((response) => {

        cy.validarStatusCode(response, 422)

        cy.validarSchemaResposta(
          'projetoContaCorrente360/tedAutomatico/postTed422.json',
          response.body
        )

        cy.validarErro422Padrao(response, [
          {
            key: 'Erro',
            messages: ['Registro já cadastrado.']
          }
        ])

        expect(response.body.success).to.eq(false)
      })
    }),

    it('CT003 - Cadastrar TED automático numeroBeneficio igual a zero - retorna 400', {
      jiraKey: 'SOAC-XXX',
      tags: ['@api', '@ceat', '@tedAutomatico', '@contaCorrente360']
    }, () => {

      const params = data.numeroBeneficioZero

      cy.requestGlobal(
        'POST',
        Cypress.env('url').ceat.projetoContaCorrente360,
        tedAutomaticoRoutes.cadastrar,
        {
          body: params.body,
          failOnStatusCode: false,
          auth: { bearer: Cypress.env('authTokenCeat') }
        }
      ).then((response) => {

        cy.validarStatusCode(response, 400)

        cy.validarSchemaResposta(
          'projetoContaCorrente360/tedAutomatico/postTed400.json',
          response.body
        )

        cy.validarErro400Padrao(response, [
          {
            key: 'NumeroBeneficio',
            messages: ['Número do benefício deve ser maior que zero']
          }
        ])

        expect(response.body.success).to.eq(false)
      })
    })

    it('CT004 - Cadastrar TED automático sem numeroConta - retorna 400', {
      jiraKey: 'SOAC-XXX',
      tags: ['@api', '@ceat', '@tedAutomatico', '@contaCorrente360']
    }, () => {

      const params = data.semNumeroConta

      cy.requestGlobal(
        'POST',
        Cypress.env('url').ceat.projetoContaCorrente360,
        tedAutomaticoRoutes.cadastrar,
        {
          body: params.body,
          failOnStatusCode: false,
          auth: { bearer: Cypress.env('authTokenCeat') }
        }
      ).then((response) => {

        cy.validarStatusCode(response, 400)

        cy.validarSchemaResposta(
          'projetoContaCorrente360/tedAutomatico/postTed400.json',
          response.body
        )

        expect(response.body.success).to.eq(false)
      })
    })

  })
})
