// @testExecutionKey=SOCT-3619

import { comprovanteRoutes }
  from '../../../../routes/ceat-conta-corrente-360-bff/comprovante.routes'

import { buscarComprovantePorTransacaoParams }
  from '../../../../support/data/ceat-conta-corrente-360-bff/comprovante/buscarComprovantePorTransacao.data'

describe('CEAT - Conta Corrente 360', () => {

  context('Grupo: Comprovante', () => {

    before(() => {
      cy.gerarTokenCeat()
    })

    beforeEach(() => {
      Cypress.env('tipoTeste', 'api')
      Cypress.env('apiProjeto', 'ceat-conta-corrente-360-bff')
      Cypress.env('apiGrupo', 'comprovante')
    })

    it('CT01 - Comprovante apenas com idTransacao válido - retorna 200', { jiraKey: 'SOCT-3832',
      tags: ['@smoke', '@regressivo-contaCorrente360','@ceat-conta-corrente-360-bff']
    }, () => {

      const params = buscarComprovantePorTransacaoParams.valido

      cy.requestGlobal(
        'GET',
        Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
        `${comprovanteRoutes.buscarComprovantePorTransacao}/${params.idTransacao}`,
        {
          auth: { bearer: Cypress.env('authTokenCeat') }
        }
      ).then((response) => {

        cy.validarStatusCode(response, 200)

        cy.validarSchemaResposta(
          'ceat-conta-corrente-360-bff/comprovante/getComprovante200.json',
          response.body
        )

        expect(response.body.success).to.eq(true)
        expect(response.body.data).to.have.property('pdfBase64')
        expect(response.body.data.pdfBase64).to.match(/^JVBER/)
      })
    })

    it('CT02 - Comprovante com idTransacao válido e agencia/conta válidas - retorna 200', { jiraKey: 'SOCT-3833',
      tags: ['@regressivo-contaCorrente360','@smoke']
    }, () => {

      const params = buscarComprovantePorTransacaoParams.valido

      cy.requestGlobal(
        'GET',
        Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
        `${comprovanteRoutes.buscarComprovantePorTransacao}/${params.idTransacao}`,
        {
          qs: {
            'agencia-debitada': params.agenciaDebitada,
            'conta-corrente-debitada': params.contaCorrenteDebitada
          },
          auth: { bearer: Cypress.env('authTokenCeat') }
        }
      ).then((response) => {

        cy.validarStatusCode(response, 200)

        cy.validarSchemaResposta(
          'ceat-conta-corrente-360-bff/comprovante/getComprovante200.json',
          response.body
        )

        expect(response.body.success).to.eq(true)
        expect(response.body.data).to.have.property('pdfBase64')
      })
    })

    it('CT03 - Validação - idTransacao válido com agencia errada - retorna 404', { jiraKey: 'SOCT-3834',
      tags: ['@regressivo-contaCorrente360']
    }, () => {

      const params = buscarComprovantePorTransacaoParams.agenciaErrada

      cy.requestGlobal(
        'GET',
        Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
        `${comprovanteRoutes.buscarComprovantePorTransacao}/${params.idTransacao}`,
        {
          qs: {
            'agencia-debitada': params.agenciaDebitada,
            'conta-corrente-debitada': params.contaCorrenteDebitada
          },
          auth: { bearer: Cypress.env('authTokenCeat') },
          failOnStatusCode: false
        }
      ).then((response) => {

        cy.validarStatusCode(response, 404)

        cy.validarSchemaResposta(
          'ceat-conta-corrente-360-bff/comprovante/getComprovante404.json',
          response.body
        )

        expect(response.body.success).to.eq(false)
        expect(response.body.data).to.be.null
      })
    })

    it('CT04 - Validação - idTransacao válido com conta errada - retorna 404', { jiraKey: 'SOCT-3835',
      tags: ['@regressivo-contaCorrente360']
    }, () => {

      const params = buscarComprovantePorTransacaoParams.contaErrada

      cy.requestGlobal(
        'GET',
        Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
        `${comprovanteRoutes.buscarComprovantePorTransacao}/${params.idTransacao}`,
        {
          qs: {
            'agencia-debitada': params.agenciaDebitada,
            'conta-corrente-debitada': params.contaCorrenteDebitada
          },
          auth: { bearer: Cypress.env('authTokenCeat') },
          failOnStatusCode: false
        }
      ).then((response) => {

        cy.validarStatusCode(response, 404)

        cy.validarSchemaResposta(
          'ceat-conta-corrente-360-bff/comprovante/getComprovante404.json',
          response.body
        )

        expect(response.body.success).to.eq(false)
        expect(response.body.data).to.be.null
      })
    })

    it('CT05 - Validação - idTransacao válido com agencia e conta erradas - retorna 404', { jiraKey: 'SOCT-3836',
      tags: ['@regressivo-contaCorrente360']
    }, () => {

      const params = buscarComprovantePorTransacaoParams.agenciaContaErrada

      cy.requestGlobal(
        'GET',
        Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
        `${comprovanteRoutes.buscarComprovantePorTransacao}/${params.idTransacao}`,
        {
          qs: {
            'agencia-debitada': params.agenciaDebitada,
            'conta-corrente-debitada': params.contaCorrenteDebitada
          },
          auth: { bearer: Cypress.env('authTokenCeat') },
          failOnStatusCode: false
        }
      ).then((response) => {

        cy.validarStatusCode(response, 404)

        cy.validarSchemaResposta(
          'ceat-conta-corrente-360-bff/comprovante/getComprovante404.json',
          response.body
        )

        expect(response.body.success).to.eq(false)
        expect(response.body.data).to.be.null
      })
    })

    it('CT06 - Validação - idTransacao inválido - retorna 404', { jiraKey: 'SOCT-3837',
      tags: ['@regressivo-contaCorrente360']
    }, () => {

      const params = buscarComprovantePorTransacaoParams.idInvalido

      cy.requestGlobal(
        'GET',
        Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
        `${comprovanteRoutes.buscarComprovantePorTransacao}/${params.idTransacao}`,
        {
          auth: { bearer: Cypress.env('authTokenCeat') },
          failOnStatusCode: false
        }
      ).then((response) => {

        cy.validarStatusCode(response, 404)

        cy.validarSchemaResposta(
          'ceat-conta-corrente-360-bff/comprovante/getComprovante404.json',
          response.body
        )

        expect(response.body.success).to.eq(false)
        expect(response.body.data).to.be.null
      })
    })
  })
})
