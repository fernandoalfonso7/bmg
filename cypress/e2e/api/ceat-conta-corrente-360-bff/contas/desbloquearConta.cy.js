// @testExecutionKey=SOCT-3619

import { contasRoutes }
  from '../../../../routes/ceat-conta-corrente-360-bff/contas.routes'

import { contasDesbloqueioData as data }
  from '../../../../support/data/ceat-conta-corrente-360-bff/contas/desbloquearConta.data'

describe('CEAT - Conta Corrente 360', () => {

  const documento = data.documento

  context('Grupo: Contas - Desbloquear Conta', () => {

    before(() => {
      cy.gerarTokenCeat()
      cy.autenticarCpf()
    })

    beforeEach(() => {
      Cypress.env('tipoTeste', 'api')
      Cypress.env('apiProjeto', 'ceat-conta-corrente-360-bff')
      Cypress.env('apiGrupo', 'contas')
    })

    it('CT01 - Desbloquear Conta com sucesso - retorna 200', {
      jiraKey: 'SOCT-3855',
      tags: ['@regressivo-contaCorrente360', '@smoke', '@ceat-conta-corrente-360-bff']
    }, () => {

      const payload = data.desbloqueioSucesso.body

      // ✅ CORREÇÃO CRÍTICA
      cy.garantirContaBloqueada(payload, documento)

      cy.requestGlobal(
        'POST',
        Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
        contasRoutes.desbloquearConta,
        {
          body: payload,
          auth: { bearer: Cypress.env('authTokenCeat') },
          headers: {
            'X-Api-Documento': documento
          },
          failOnStatusCode: false
        }
      ).then((response) => {

        cy.validarStatusCode(response, 200)

        cy.validarSchemaResposta(
          'ceat-conta-corrente-360-bff/contas/postDesbloquearConta200.json',
          response.body
        )

        expect(response.body.success).to.eq(true)
      })
    })

    it('CT02 - Validação - Desbloquear Conta já realizada - retorna 422', {
      jiraKey: 'SOCT-3856',
      tags: ['@regressivo-contaCorrente360']
    }, () => {

      cy.requestGlobal(
        'POST',
        Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
        contasRoutes.desbloquearConta,
        {
          body: data.contaNaoBloqueada.body,
          auth: { bearer: Cypress.env('authTokenCeat') },
          headers: {
            'X-Api-Documento': documento
          },
          failOnStatusCode: false
        }
      ).then((response) => {

        cy.validarStatusCode(response, 422)

        cy.validarSchemaResposta(
          'ceat-conta-corrente-360-bff/contas/postDesbloquearConta422.json',
          response.body
        )

        cy.validarErro422Padrao(response, [
          {
            key: 'ContaCorrenteService',
            messages: [
              'Campo "motivo de bloqueio" deve ser o mesmo informado no cadastro do bloqueio da conta.'
            ]
          }
        ])
      })
    })

    it('CT03 - Validação - Agencia ou Conta inválida - retorna 422', {
      jiraKey: 'SOCT-3857',
      tags: ['@regressivo-contaCorrente360']
    }, () => {

      cy.requestGlobal(
        'POST',
        Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
        contasRoutes.desbloquearConta,
        {
          body: data.agenciaContaInvalida.body,
          auth: { bearer: Cypress.env('authTokenCeat') },
          headers: {
            'X-Api-Documento': documento
          },
          failOnStatusCode: false
        }
      ).then((response) => {

        cy.validarStatusCode(response, 422)

        cy.validarSchemaResposta(
          'ceat-conta-corrente-360-bff/contas/postDesbloquearConta422.json',
          response.body
        )

        cy.validarErro422Padrao(response, [
          {
            key: 'ContaCorrenteService',
            messages: ['Agência e conta não existe.']
          }
        ])
      })
    })

    it('CT04 - Validação - Payload vazio - retorna 400', {
      jiraKey: 'SOCT-3858',
      tags: ['@regressivo-contaCorrente360']
    }, () => {

      cy.requestGlobal(
        'POST',
        Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
        contasRoutes.desbloquearConta,
        {
          body: data.payloadVazio.body,
          auth: { bearer: Cypress.env('authTokenCeat') },
          headers: {
            'X-Api-Documento': documento
          },
          failOnStatusCode: false
        }
      ).then((response) => {

        cy.validarStatusCode(response, 400)

        cy.validarSchemaResposta(
          'ceat-conta-corrente-360-bff/contas/postDesbloquearConta400.json',
          response.body
        )

        cy.validarErro400Padrao(response, [
          { key: 'Agencia', messages: ['Agência é obrigatória.'] },
          { key: 'NumeroConta', messages: ['NumeroConta é obrigatório.'] },
          { key: 'MotivoBloqueio', messages: ['MotivoBloqueio é obrigatório.'] },
          { key: 'IdOrigemIntegracao', messages: ['IdOrigemIntegracao é obrigatório.'] },
          { key: 'SiglaSistemaOrigem', messages: ['SiglaSistemaOrigem é obrigatória.'] }
        ])
      })
    })

  })
})