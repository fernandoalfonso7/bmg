// @testExecutionKey=SOCT-3619

import { limitesRoutes }
  from '../../../../routes/ceat-conta-corrente-360-bff/limites.routes'

import { limitesParams }
  from '../../../../support/data/ceat-conta-corrente-360-bff/limites/limites.data'

describe('CEAT - Conta Corrente 360', () => {

  context('Grupo: limites', () => {

    before(() => {
      cy.gerarTokenCeat()
    })

    beforeEach(() => {
      Cypress.env('tipoTeste', 'api')
      Cypress.env('apiProjeto', 'ceat-conta-corrente-360-bff')
      Cypress.env('apiGrupo', 'limites')
    })

    it('CT001 - Consultar limites informando agencia e conta debito - retorna 200',
      {
        jiraKey: 'SOCT-4825',
        tags: ['@regressivo-contaCorrente360', '@smoke', '@ceat-conta-corrente-360-bff']
      },
      () => {

        const params = limitesParams.agenciaContaDebitoValidos

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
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
            'ceat-conta-corrente-360-bff/limites/getLimites200.json',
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
        jiraKey: 'SOCT-4826',
        tags: ['@regressivo-contaCorrente360', '@smoke', '@ceat-conta-corrente-360-bff']
      },
      () => {

        const params = limitesParams.tipoContaValido

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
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
            'ceat-conta-corrente-360-bff/limites/getLimites200.json',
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
        jiraKey: 'SOCT-4827',
        tags: ['@regressivo-contaCorrente360', '@smoke', '@ceat-conta-corrente-360-bff']
      },
      () => {

        const params = limitesParams.canalValido

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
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
            'ceat-conta-corrente-360-bff/limites/getLimites200.json',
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

    it('CT004 - Consultar limites com tipo-conta sem resultado - retorna 204',
      {
        jiraKey: 'SOCT-4828',
        tags: ['@regressivo-contaCorrente360']
      },
      () => {

        const params = limitesParams.tipoContaSemDados

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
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

    it('CT005 - Consultar limites com canal sem resultado - retorna 204',
      {
        jiraKey: 'SOCT-4829',
        tags: ['@regressivo-contaCorrente360']
      },
      () => {

        const params = limitesParams.canalSemDados

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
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

    it('CT006 - Consultar limites sem parametros obrigatorios - retorna 400',
      {
        jiraKey: 'SOCT-4830',
        tags: ['@regressivo-contaCorrente360']
      },
      () => {

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
          limitesRoutes.consultarLimites,
          {
            failOnStatusCode: false,
            qs: limitesParams.parametrosVazios,
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.validarStatusCode(response, 400)

          cy.validarSchemaResposta(
            'ceat-conta-corrente-360-bff/limites/getLimites400.json',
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

    it('CT007 - Consultar limites com agencia acima do permitido - retorna 400',
      {
        jiraKey: 'SOCT-4831',
        tags: ['@regressivo-contaCorrente360']
      },
      () => {

        const params = limitesParams.agenciaMaiorQuePermitido

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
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
            'ceat-conta-corrente-360-bff/limites/getLimites400.json',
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

    it('CT008 - Consultar limites com conta debito igual a zero - retorna 400',
      {
        jiraKey: 'SOCT-4832',
        tags: ['@regressivo-contaCorrente360']
      },
      () => {

        const params = limitesParams.contaDebitoZero

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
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
            'ceat-conta-corrente-360-bff/limites/getLimites400.json',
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

    it('CT009 - Consultar limites com parametros invalidos - retorna 400',
      {
        jiraKey: 'SOCT-4833',
        tags: ['@regressivo-contaCorrente360']
      },
      () => {

        const params = limitesParams.parametrosInvalidos

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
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
            'ceat-conta-corrente-360-bff/limites/getLimites400.json',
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