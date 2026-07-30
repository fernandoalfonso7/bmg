// @testExecutionKey=SOCT-XXXX

import dayjs from 'dayjs'

import { transferenciaRoutes }
  from '../../../../routes/ceat-conta-corrente-360-bff/transferencia.routes'

import { postTransferenciaParams as data }
  from '../../../../support/data/ceat-conta-corrente-360-bff/transferencia/postTransferencia.data'

describe('CEAT - Conta Corrente 360', () => {

  context('Grupo: transferencia', () => {

    before(() => {
      cy.gerarTokenCeat()
      cy.autenticarCpf()
    })

    beforeEach(() => {
      Cypress.env('tipoTeste', 'api')
      Cypress.env('apiProjeto', 'ceat-conta-corrente-360-bff')
      Cypress.env('apiGrupo', 'transferencia')
    })

    it('CT01 - Transferencia com payload valido - retorna 200', {
      jiraKey: 'SOCT-XXXX',
      tags: ['@regressivo-contaCorrente360', '@smoke', '@ceat-conta-corrente-360-bff']
    }, () => {

      cy.gerarUUID().then((uuid) => {

        const payload = {
          ...data.dadosValidos.body,
          uidIntegracao: uuid,
          dataAgendamento: dayjs().format('YYYY-MM-DD')
        }

        cy.requestGlobal(
          'POST',
          Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
          transferenciaRoutes.realizarTransferencia,
          {
            body: payload,
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.validarStatusCode(response, 200)

          cy.validarSchemaResposta(
            'ceat-conta-corrente-360-bff/transferencia/postTransferencia200.json',
            response.body
          )

          expect(response.body.success).to.equal(true)
          expect(response.body.code).to.equal(200)
          expect(response.body.data.idsRetorno[0].situacao)
            .to.equal('INTEGRADO')
        })
      })
    })

    it('CT02 - Transferencia com payload vazio - retorna 400', {
      jiraKey: 'SOCT-XXXX',
      tags: ['@regressivo-contaCorrente360']
    }, () => {

      cy.requestGlobal(
        'POST',
        Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
        transferenciaRoutes.realizarTransferencia,
        {
          body: data.payloadVazio.body,
          auth: { bearer: Cypress.env('authTokenCeat') }
        }
      ).then((response) => {

        cy.validarStatusCode(response, 400)

        cy.validarSchemaResposta(
          'ceat-conta-corrente-360-bff/transferencia/postTransferencia400.json',
          response.body
        )

        cy.validarErro400Padrao(response, [
          {
            key: 'UrlWs',
            messages: ['The UrlWs field is required.']
          },
          {
            key: 'LoginWs',
            messages: ['The LoginWs field is required.']
          },
          {
            key: 'SenhaWs',
            messages: ['The SenhaWs field is required.']
          },
          {
            key: 'Cabecalho',
            messages: ['The Cabecalho field is required.']
          },
          {
            key: 'UidIntegracao',
            messages: ['The UidIntegracao field is required.']
          }
        ])
      })
    })

    it('CT03 - Transferencia com data antiga - retorna 422', {
      jiraKey: 'SOCT-XXXX',
      tags: ['@regressivo-contaCorrente360']
    }, () => {

      cy.gerarUUID().then((uuid) => {

        const payload = {
          ...data.dataAntiga.body,
          uidIntegracao: uuid
        }

        cy.requestGlobal(
          'POST',
          Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
          transferenciaRoutes.realizarTransferencia,
          {
            body: payload,
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.validarStatusCode(response, 422)

          cy.validarSchemaResposta(
            'ceat-conta-corrente-360-bff/transferencia/postTransferencia422.json',
            response.body
          )

          expect(response.body.notifications[0].messages[0])
            .to.contain('A data da transação')
        })
      })
    })

    it('CT04 - Transferencia com UUID ja existente - retorna 422', {
      jiraKey: 'SOCT-XXXX',
      tags: ['@regressivo-contaCorrente360']
    }, () => {

      cy.requestGlobal(
        'POST',
        Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
        transferenciaRoutes.realizarTransferencia,
        {
          body: data.uuidDuplicado.body,
          auth: { bearer: Cypress.env('authTokenCeat') }
        }
      ).then((response) => {

        cy.validarStatusCode(response, 422)

        cy.validarSchemaResposta(
          'ceat-conta-corrente-360-bff/transferencia/postTransferencia422.json',
          response.body
        )

        expect(response.body.notifications[0].messages[0])
          .to.contain('ORA-00001')
      })
    })

    it('CT05 - Transferencia com modalidade invalida - retorna 422', {
      jiraKey: 'SOCT-XXXX',
      tags: ['@regressivo-contaCorrente360']
    }, () => {

      cy.gerarUUID().then((uuid) => {

        const payload = {
          ...data.modalidadeInvalida.body,
          uidIntegracao: uuid
        }

        cy.requestGlobal(
          'POST',
          Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
          transferenciaRoutes.realizarTransferencia,
          {
            body: payload,
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.validarStatusCode(response, 422)

          cy.validarSchemaResposta(
            'ceat-conta-corrente-360-bff/transferencia/postTransferencia422.json',
            response.body
          )

          expect(response.body.notifications[0].messages[0])
            .to.equal('Integração ainda não disponível.')
        })
      })
    })

    it('CT06 - Transferencia com agencia invalida', {
      jiraKey: 'SOCT-XXXX',
      tags: ['@regressivo-contaCorrente360']
    }, () => {

      cy.gerarUUID().then((uuid) => {

        const payload = {
          ...data.agenciaContaInvalida.body,
          uidIntegracao: uuid
        }

        cy.requestGlobal(
          'POST',
          Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
          transferenciaRoutes.realizarTransferencia,
          {
            body: payload,
            failOnStatusCode: false,
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.log(`Status retornado: ${response.status}`)

          expect(response.status).to.be.oneOf([400, 404, 422, 500])
        })
      })
    })

    it('CT07 - Transferencia valida com origem 110 - retorna 200', {
      jiraKey: 'SOCT-XXXX',
      tags: ['@regressivo-contaCorrente360']
    }, () => {

      cy.gerarUUID().then((uuid) => {

        const payload = {
          ...data.origem110.body,
          uidIntegracao: uuid,
          dataAgendamento: dayjs().format('YYYY-MM-DD')
        }

        cy.requestGlobal(
          'POST',
          Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
          transferenciaRoutes.realizarTransferencia,
          {
            body: payload,
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.validarStatusCode(response, 200)

          expect(response.body.success).to.equal(true)
          expect(response.body.code).to.equal(200)
        })
      })
    })

    it('CT08 - Transferencia agendada com data futura - retorna 200', {
      jiraKey: 'SOCT-XXXX',
      tags: ['@regressivo-contaCorrente360']
    }, () => {

      cy.gerarUUID().then((uuid) => {

        const payload = {
          ...data.dadosValidos.body,
          uidIntegracao: uuid,
          dataAgendamento: dayjs().add(5, 'day').format('YYYY-MM-DD')
        }

        cy.requestGlobal(
          'POST',
          Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
          transferenciaRoutes.realizarTransferencia,
          {
            body: payload,
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.validarStatusCode(response, 200)

          expect(response.body.success).to.equal(true)
          expect(response.body.code).to.equal(200)
        })
      })
    })
  })
})