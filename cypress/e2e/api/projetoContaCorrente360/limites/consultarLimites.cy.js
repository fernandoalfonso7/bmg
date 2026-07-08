// @testExecutionKey=SOCT-XXXX

import { limitesRoutes }
  from '../../../../routes/projetoContaCorrente360/limites.routes'

import { limitesParams }
  from '../../../../support/data/projetoContaCorrente360/limites/limites.data'

describe('CEAT - Conta Corrente 360', () => {

  context('Grupo: limites', () => {

    before(() => {
      cy.gerarTokenCeat()
    })

    beforeEach(() => {
      Cypress.env('tipoTeste', 'api')
      Cypress.env('apiProjeto', 'projetoContaCorrente360')
      Cypress.env('apiGrupo', 'limites')
    })

    it('CT001 - Consultar limites informando agencia e conta debito - retorna 200',
      {
        jiraKey: 'SOCT-XXXX',
        tags: ['@api', '@ceat', '@contaCorrente360', '@limites', '@smoke', '@e2e']
      },
      () => {

        const params = limitesParams.agenciaContaDebitoValidos

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat.projetoContaCorrente360,
          limitesRoutes.consultarLimites,
          {
            qs: {
              'agencia-debito': params.agenciaDebito,
              'conta-debito': params.contaDebito
            },
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.validarStatusCode(response, 200)

          cy.validarSchemaResposta(
            'projetoContaCorrente360/limites/getLimites200.json',
            response.body
          )

          expect(response.body.success).to.eq(true)
          expect(response.body.data).to.be.an('array')
          expect(response.body.data.length).to.be.greaterThan(0)

          response.body.data
            .slice(0, 10)
            .forEach((item) => {
              cy.validarLimiteOperacionalItem(item)
            })
        })
      }
    )

    it('CT002 - Consultar limites informando tipo-conta valido - retorna 200',
      {
        jiraKey: 'SOCT-XXXX',
        tags: ['@api', '@ceat', '@contaCorrente360', '@limites', '@e2e']
      },
      () => {

        const params = limitesParams.tipoContaValido

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat.projetoContaCorrente360,
          limitesRoutes.consultarLimites,
          {
            qs: {
              'tipo-conta': params.tipoConta,
              'agencia-debito': params.agenciaDebito,
              'conta-debito': params.contaDebito
            },
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.validarStatusCode(response, 200)

          cy.validarSchemaResposta(
            'projetoContaCorrente360/limites/getLimites200.json',
            response.body
          )

          expect(response.body.success).to.eq(true)
          expect(response.body.data).to.be.an('array')
          expect(response.body.data.length).to.be.greaterThan(0)

          response.body.data
            .slice(0, 10)
            .forEach((item) => {
              cy.validarLimiteOperacionalItem(item)
            })
        })
      }
    )

    it('CT003 - Consultar limites informando canal valido - retorna 200',
      {
        jiraKey: 'SOCT-XXXX',
        tags: ['@api', '@ceat', '@contaCorrente360', '@limites', '@e2e']
      },
      () => {

        const params = limitesParams.canalValido

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat.projetoContaCorrente360,
          limitesRoutes.consultarLimites,
          {
            qs: {
              canal: params.canal,
              'agencia-debito': params.agenciaDebito,
              'conta-debito': params.contaDebito
            },
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.validarStatusCode(response, 200)

          cy.validarSchemaResposta(
            'projetoContaCorrente360/limites/getLimites200.json',
            response.body
          )

          expect(response.body.success).to.eq(true)
          expect(response.body.data).to.be.an('array')
          expect(response.body.data.length).to.be.greaterThan(0)

          response.body.data
            .slice(0, 10)
            .forEach((item) => {
              cy.validarLimiteOperacionalItem(item)
            })
        })
      }
    )

    it(
      'CT004 - Consultar limites com tipo-conta sem resultado - retorna 204',
      {
        jiraKey: 'SOCT-XXXX',
        tags: ['@api', '@ceat', '@contaCorrente360', '@limites', '@e2e']
      },
      () => {

        const params = limitesParams.tipoContaSemDados

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat.projetoContaCorrente360,
          limitesRoutes.consultarLimites,
          {
            failOnStatusCode: false,
            qs: {
              'tipo-conta': params.tipoConta,
              'agencia-debito': params.agenciaDebito,
              'conta-debito': params.contaDebito
            },
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.validarStatusCode(response, 204)
        })
      }
    )

    it(
      'CT005 - Consultar limites com canal sem resultado - retorna 204',
      {
        jiraKey: 'SOCT-XXXX',
        tags: ['@api', '@ceat', '@contaCorrente360', '@limites', '@e2e']
      },
      () => {

        const params = limitesParams.canalSemDados

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat.projetoContaCorrente360,
          limitesRoutes.consultarLimites,
          {
            failOnStatusCode: false,
            qs: {
              canal: params.canal,
              'agencia-debito': params.agenciaDebito,
              'conta-debito': params.contaDebito
            },
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.validarStatusCode(response, 204)
        })
      }
    )

    it(
      'CT006 - Consultar limites sem parametros obrigatorios - retorna 400',
      {
        jiraKey: 'SOCT-XXXX',
        tags: ['@api', '@ceat', '@contaCorrente360', '@limites', '@e2e']
      },
      () => {

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat.projetoContaCorrente360,
          limitesRoutes.consultarLimites,
          {
            failOnStatusCode: false,
            qs: limitesParams.parametrosVazios,
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.validarStatusCode(response, 400)

          cy.validarSchemaResposta(
            'projetoContaCorrente360/limites/getLimites400.json',
            response.body
          )

          cy.validarErro400Padrao(response, [
            {
              key: 'ContaDebito',
              messages: ['ContaDebito deve ser maior que zero']
            },
            {
              key: 'AgenciaDebito',
              messages: ['AgenciaDebito deve ser um valor entre 1 e 32767']
            }
          ])
        })
      }
    )

    it(
      'CT007 - Consultar limites com agencia acima do permitido - retorna 400',
      {
        jiraKey: 'SOCT-XXXX',
        tags: ['@api', '@ceat', '@contaCorrente360', '@limites', '@e2e']
      },
      () => {

        const params = limitesParams.agenciaMaiorQuePermitido

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat.projetoContaCorrente360,
          limitesRoutes.consultarLimites,
          {
            failOnStatusCode: false,
            qs: {
              'agencia-debito': params.agenciaDebito,
              'conta-debito': params.contaDebito
            },
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.validarStatusCode(response, 400)

          cy.validarSchemaResposta(
            'projetoContaCorrente360/limites/getLimites400.json',
            response.body
          )

          cy.validarErro400Padrao(response, [
            {
              key: 'AgenciaDebito',
              messages: [
                'The value \'123456\' is not valid for AgenciaDebito.'
              ]
            }
          ])
        })
      }
    )

    it(
      'CT008 - Consultar limites com conta debito igual a zero - retorna 400',
      {
        jiraKey: 'SOCT-XXXX',
        tags: ['@api', '@ceat', '@contaCorrente360', '@limites', '@e2e']
      },
      () => {

        const params = limitesParams.contaDebitoZero

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat.projetoContaCorrente360,
          limitesRoutes.consultarLimites,
          {
            failOnStatusCode: false,
            qs: {
              'agencia-debito': params.agenciaDebito,
              'conta-debito': params.contaDebito
            },
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.validarStatusCode(response, 400)

          cy.validarSchemaResposta(
            'projetoContaCorrente360/limites/getLimites400.json',
            response.body
          )

          cy.validarErro400Padrao(response, [
            {
              key: 'ContaDebito',
              messages: [
                'ContaDebito deve ser maior que zero'
              ]
            }
          ])
        })
      }
    )

    it(
      'CT009 - Consultar limites com parametros invalidos - retorna 400',
      {
        jiraKey: 'SOCT-XXXX',
        tags: ['@api', '@ceat', '@contaCorrente360', '@limites', '@e2e']
      },
      () => {

        const params = limitesParams.parametrosInvalidos

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat.projetoContaCorrente360,
          limitesRoutes.consultarLimites,
          {
            failOnStatusCode: false,
            qs: {
              'tipo-conta': params.tipoConta,
              canal: params.canal,
              'agencia-debito': params.agenciaDebito,
              'conta-debito': params.contaDebito
            },
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.validarStatusCode(response, 400)

          cy.validarSchemaResposta(
            'projetoContaCorrente360/limites/getLimites400.json',
            response.body
          )

          cy.validarErro400Padrao(response, [
            {
              key: 'Canal',
              messages: [
                "The value '324234324343243432432' is not valid for Canal."
              ]
            },
            {
              key: 'TipoConta',
              messages: [
                "The value '324234324343243432432' is not valid for TipoConta."
              ]
            },
            {
              key: 'ContaDebito',
              messages: [
                "The value '324234324343243432432' is not valid for ContaDebito.",
                'ContaDebito deve ser maior que zero'
              ]
            },
            {
              key: 'AgenciaDebito',
              messages: [
                "The value '324234324343243432432' is not valid for AgenciaDebito.",
                'AgenciaDebito deve ser um valor entre 1 e 32767'
              ]
            }
          ])
        })
      }
    )

  })
})