// @testExecutionKey=SOCT-3619

import { contasRoutes } 
  from '../../../../routes/projetoContaCorrente360/contas.routes'

import { contasBloqueioData as data }
  from '../../../../support/data/projetoContaCorrente360/contas/bloquearConta.data'

describe('CEAT - Conta Corrente 360', () => {

  const documento = data.documento

  context('Grupo: Contas - Bloquear Conta', () => {

    before(() => {
      cy.gerarTokenCeat()
      cy.autenticarCpf()
    })

    beforeEach(() => {
      Cypress.env('tipoTeste', 'api')
      Cypress.env('apiProjeto', 'projetoContaCorrente360')
      Cypress.env('apiGrupo', 'contas')
    })

    it('CT01 - Bloquear Conta com sucesso - retorna 200', {
      jiraKey: 'SOCT-3850',
      tags: ['@api', '@ceat', '@contaCorrente360', '@contas', '@smoke']
    }, () => {

      const payload = data.bloqueioSucesso.body

      cy.garantirContaDesbloqueada(payload, documento)

      cy.requestGlobal(
        'POST',
        Cypress.env('url').ceat.projetoContaCorrente360,
        contasRoutes.bloquearConta,
        {
          body: payload,
          auth: { bearer: Cypress.env('authTokenCeat') },
          headers: {
            'X-Api-Documento': documento
          }
        }
      ).then((response) => {

        cy.validarStatusCode(response, 200)

        cy.validarSchemaResposta(
          'projetoContaCorrente360/contas/postBloquearConta200.json',
          response.body
        )

        expect(response.body.success).to.eq(true)
      })
    })

    it('CT02 - Validação - Bloquear Conta já bloqueada - retorna 422', {
      jiraKey: 'SOCT-3851',
      tags: ['@api', '@ceat', '@contas']
    }, () => {

      cy.requestGlobal(
        'POST',
        Cypress.env('url').ceat.projetoContaCorrente360,
        contasRoutes.bloquearConta,
        {
          body: data.bloqueioJaRealizado.body,
          auth: { bearer: Cypress.env('authTokenCeat') },
          headers: {
            'X-Api-Documento': documento
          },
          failOnStatusCode: false
        }
      ).then((response) => {

        cy.validarStatusCode(response, 422)

        cy.validarSchemaResposta(
          'projetoContaCorrente360/contas/postBloquearConta422.json',
          response.body
        )

        cy.validarErro422Padrao(response, [
          {
            key: 'ContaCorrenteService',
            messages: ['Informacoes sobre Avalistas enviadas para a Esteira de Aprovacoes, impossivel altera-las ']
          }
        ])
      })
    })

    it('CT03 - Validação - Agencia ou Conta inválida - retorna 422', {
      jiraKey: 'SOCT-3852',
      tags: ['@api', '@ceat', '@contas']
    }, () => {

      cy.requestGlobal(
        'POST',
        Cypress.env('url').ceat.projetoContaCorrente360,
        contasRoutes.bloquearConta,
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
          'projetoContaCorrente360/contas/postBloquearConta422.json',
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

    it('CT04 - Validação - Motivo de bloqueio não cadastrado - retorna 422', {
      jiraKey: 'SOCT-3853',
      tags: ['@api', '@ceat', '@contas']
    }, () => {

      cy.requestGlobal(
        'POST',
        Cypress.env('url').ceat.projetoContaCorrente360,
        contasRoutes.bloquearConta,
        {
          body: data.motivoNaoCadastrado.body,
          auth: { bearer: Cypress.env('authTokenCeat') },
          headers: {
            'X-Api-Documento': documento
          },
          failOnStatusCode: false
        }
      ).then((response) => {

        cy.validarStatusCode(response, 422)

        cy.validarSchemaResposta(
          'projetoContaCorrente360/contas/postBloquearConta422.json',
          response.body
        )

        cy.validarErro422Padrao(response, [
          {
            key: 'ContaCorrenteService',
            messages: [
              'Motivo de bloqueio de conta informado não está cadastrado'
            ]
          }
        ])
      })
    })

    it('CT05 - Validação - Payload vazio - retorna 400', {
      jiraKey: 'SOCT-3854',
      tags: ['@api', '@ceat', '@contas']
    }, () => {

      cy.requestGlobal(
        'POST',
        Cypress.env('url').ceat.projetoContaCorrente360,
        contasRoutes.bloquearConta,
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
          'projetoContaCorrente360/contas/postBloquearConta400.json',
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