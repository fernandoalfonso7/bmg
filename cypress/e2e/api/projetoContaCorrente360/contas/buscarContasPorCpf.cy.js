// @testExecutionKey=SOCT-3619

import { contasRoutes }
  from '../../../../routes/projetoContaCorrente360/contas.routes'

import { buscarContasPorCpfParams }
  from '../../../../support/data/projetoContaCorrente360/contas/buscarContasPorCpf.data'

describe('CEAT - Conta Corrente 360', () => {

  context('Grupo: Contas', () => {

    before(() => {
      cy.gerarTokenCeat()
    })

    beforeEach(() => {
      Cypress.env('tipoTeste', 'api')
      Cypress.env('apiProjeto', 'projetoContaCorrente360')
      Cypress.env('apiGrupo', 'contas')
    })

    it('CT01 - Buscar contas por CPF existente - retorna 200',{ jirakey: 'SOCT-3615', 
      tags: ['@api', '@ceat','@contaCorrente360', '@contas', "@smoke"] }, () => {

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat.projetoContaCorrente360,
          contasRoutes.buscarContasPorCpf,
          {
            qs: buscarContasPorCpfParams.cpfComConta,
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.validarStatusCode(response, 200)

          cy.validarSchemaResposta(
            'projetoContaCorrente360/contas/getContas200.json',
            response.body
          )

          expect(response.body.success).to.eq(true)
          expect(response.body.data.contas).to.be.an('array')
        })
      })

    it('CT02 - Buscar contas por CPF inexistente - retorna 204', { jirakey: 'SOCT-3617', 
      tags: ['@api', '@ceat', '@contas'] }, () => {

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat.projetoContaCorrente360,
          contasRoutes.buscarContasPorCpf,
          {
            qs: buscarContasPorCpfParams.cpfSemConta,
            auth: { bearer: Cypress.env('authTokenCeat') }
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
      })

    it('CT03 - Buscar contas por CPF inválido - retorna erro 400', { jirakey: 'SOCT-3618', 
      tags: ['@api', '@ceat', '@contas'] }, () => {

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat.projetoContaCorrente360,
          contasRoutes.buscarContasPorCpf,
          {
            qs: buscarContasPorCpfParams.cpfInvalido,
            auth: { bearer: Cypress.env('authTokenCeat') },
            failOnStatusCode: false
          }
        ).then((response) => {

          cy.validarStatusCode(response, 400)

          cy.validarSchemaResposta(
            'projetoContaCorrente360/contas/getContas400.json',
            response.body
          )

          cy.validarErro400Padrao(response, [
            { key: 'cpf', message: 'CPF invalido.' }
          ])
        })
      })
  })
})