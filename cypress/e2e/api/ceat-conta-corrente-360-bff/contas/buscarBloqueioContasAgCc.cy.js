// @testExecutionKey=SOCT-3619

import { contasRoutes }
  from '../../../../routes/ceat-conta-corrente-360-bff/contas.routes'

import { buscarBloqueioContasAgCcParams as data }
  from '../../../../support/data/ceat-conta-corrente-360-bff/contas/buscarBloqueioContasAgCc.data'

describe('CEAT - Conta Corrente 360', () => {

  const documento = data.documento

  context('Grupo: Contas', () => {

    before(() => {
      cy.gerarTokenCeat()
    })

    beforeEach(() => {
      Cypress.env('tipoTeste', 'api')
      Cypress.env('apiProjeto', 'ceat-conta-corrente-360-bff')
      Cypress.env('apiGrupo', 'contas')
    })

    it('CT01 - Buscar bloqueio de conta por agência e conta - retorna 200',
      {
        jiraKey: 'SOCT-3729',
        tags: ['@regressivo-contaCorrente360', '@smoke', '@ceat-conta-corrente-360-bff']
      },
      () => {

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
          contasRoutes.buscarBloqueioContasAgCc,
          {
            qs: data.contaComBloqueio,
            auth: { bearer: Cypress.env('authTokenCeat') },
            headers: {
              'X-Api-Documento': documento
            }
          }
        ).then((response) => {

          cy.validarStatusCode(response, 200)

          cy.validarSchemaResposta(
            'ceat-conta-corrente-360-bff/contas/getBloqueioConta200.json',
            response.body
          )

          expect(response.body.success).to.eq(true)
          expect(response.body.code).to.eq(200)

          expect(response.body.data).to.be.an('array')
          expect(response.body.data.length).to.be.greaterThan(0)

          response.body.data.forEach((bloqueio) => {
            expect(bloqueio).to.have.property('id')
            expect(bloqueio).to.have.property('dataInicio')
            expect(bloqueio).to.have.property('dataFim')
            expect(bloqueio).to.have.property('motivoBloqueio')
            expect(bloqueio).to.have.property('descricao')
            expect(bloqueio.bloqueiaDebito).to.be.oneOf(['S', 'N'])
            expect(bloqueio.bloqueiaCredito).to.be.oneOf(['S', 'N'])
          })
        })
      }
    )

    it('CT02 - Buscar bloqueio de conta sem registros - retorna 204',
      {
        jiraKey: 'SOCT-3730',
        tags: ['@regressivo-contaCorrente360']
      },
      () => {

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
          contasRoutes.buscarBloqueioContasAgCc,
          {
            qs: data.contaSemBloqueio,
            auth: { bearer: Cypress.env('authTokenCeat') },
            headers: {
              'X-Api-Documento': documento
            }
          }
        ).then((response) => {

          cy.validarStatusCode(response, 204)

          cy.validarSchemaResposta(
            null,
            response.body,
            response.status
          )

          expect(response.body).to.be.oneOf(['', null, undefined])
        })
      }
    )

    it('CT03 - Buscar bloqueio de conta com agência igual a 0 - retorna 400',
      { jiraKey: 'SOCT-3731', tags: ['@regressivo-contaCorrente360'] },
      () => {

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
          contasRoutes.buscarBloqueioContasAgCc,
          {
            qs: data.agenciaZero,
            auth: { bearer: Cypress.env('authTokenCeat') },
            headers: {
              'X-Api-Documento': documento
            },
            failOnStatusCode: false
          }
        ).then((response) => {

          cy.validarStatusCode(response, 400)

          cy.validarSchemaResposta(
            'ceat-conta-corrente-360-bff/contas/getBloqueioConta400.json',
            response.body
          )

          cy.validarErro400Padrao(response, [
            {
              key: 'agencia',
              type: 1,
              message: 'Agência deve ser maior que 0.'
            }
          ])
        })
      }
    )

    it('CT04 - Buscar bloqueio de conta com agência com mais de 2 dígitos - retorna 400',
      { jiraKey: 'SOCT-3732', tags: ['@regressivo-contaCorrente360'] },
      () => {

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
          contasRoutes.buscarBloqueioContasAgCc,
          {
            qs: data.agenciaTresDigitos,
            auth: { bearer: Cypress.env('authTokenCeat') },
            headers: {
              'X-Api-Documento': documento
            },
            failOnStatusCode: false
          }
        ).then((response) => {

          cy.validarStatusCode(response, 400)

          cy.validarSchemaResposta(
            'ceat-conta-corrente-360-bff/contas/getBloqueioConta400.json',
            response.body
          )

          cy.validarErro400Padrao(response, [
            {
              key: 'agencia',
              type: 1,
              message: 'Agência deve ter no máximo 2 dígitos (1 a 99).'
            }
          ])
        })
      }
    )

    it('CT05 - Buscar bloqueio de conta com período inicial e final inválidos - retorna 400',
      { jiraKey: 'SOCT-3733', tags: ['@regressivo-contaCorrente360'] },
      () => {

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
          contasRoutes.buscarBloqueioContasAgCc,
          {
            qs: data.periodoInvalido,
            auth: { bearer: Cypress.env('authTokenCeat') },
            headers: {
              'X-Api-Documento': documento
            },
            failOnStatusCode: false
          }
        ).then((response) => {

          cy.validarStatusCode(response, 400)

          cy.validarSchemaResposta(
            'ceat-conta-corrente-360-bff/contas/getBloqueioConta400.json',
            response.body
          )

          cy.validarErro400Padrao(response, [
            {
              key: 'PeriodoFinal',
              type: 'Business',
              message: "The value '2026-04-' is not valid for PeriodoFinal."
            },
            {
              key: 'PeriodoInicial',
              type: 'Business',
              message: "The value '2026-01-' is not valid for PeriodoInicial."
            }
          ])
        })
      }
    )

  })
})