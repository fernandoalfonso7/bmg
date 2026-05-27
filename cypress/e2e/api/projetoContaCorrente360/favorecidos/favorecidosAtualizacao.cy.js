// @testExecutionKey=SOCT-3619

import { favorecidosRoutes } from '../../../../routes/projetoContaCorrente360/favorecidos.routes'
import { favorecidosAtualizacaoData as data } from '../../../../support/data/projetoContaCorrente360/favorecidos/favorecidosAtualizacao.data'

describe('CEAT - Conta Corrente 360', () => {
  context('Grupo: favorecidos', () => {

    before(() => {
      cy.gerarTokenCeat()
    })

    beforeEach(() => {
      Cypress.env('tipoTeste', 'api')
      Cypress.env('apiProjeto', 'projetoContaCorrente360')
      Cypress.env('apiGrupo', 'favorecidos')
    })

    it('CT001 - atualizar favorecido com sucesso - retorna 200', {
      jiraKey: 'SOCT-4176',
      tags: ['@api','@ceat','@contaCorrente360','@favorecidos','@smoke']
    }, () => {

      const params = data.atualizacaoSucesso

      const route = favorecidosRoutes.atualizacao
        .replace('{agencia}', params.path.agencia)
        .replace('{conta}', params.path.conta)

      cy.garantirFavorecidoParaAtualizacao(params)
        .then((bodyAjustado) => {

          cy.requestGlobal(
            'PUT',
            Cypress.env('url').ceat.projetoContaCorrente360,
            route,
            {
              body: bodyAjustado,
              auth: { bearer: Cypress.env('authTokenCeat') }
            }
          ).then((response) => {

            cy.validarStatusCode(response, 200)

            cy.validarSchemaResposta(
              'projetoContaCorrente360/favorecidos/putFavorecidos200.json',
              response.body
            )

            expect(response.body.success).to.eq(true)
            expect(response.body.data).to.eq('OK')
          })
        })
    })

    it('CT002 - agencia invalida e conta valida - retorna 422', {
      jiraKey: 'SOCT-4177',
      tags: ['@api','@ceat','@contaCorrente360','@favorecidos']
    }, () => {

      const params = data.agenciaInvalida
      const route = favorecidosRoutes.atualizacao
        .replace('{agencia}', params.path.agencia)
        .replace('{conta}', params.path.conta)

      cy.requestGlobal('PUT',
        Cypress.env('url').ceat.projetoContaCorrente360,
        route,
        {
          body: params.body,
          failOnStatusCode: false,
          auth: { bearer: Cypress.env('authTokenCeat') }
        }
      ).then((response) => {

        cy.validarStatusCode(response, 422)
        cy.validarSchemaResposta(
          'projetoContaCorrente360/favorecidos/putFavorecidos422.json',
          response.body
        )

        cy.validarErro422Padrao(response, [{
          key: 'erro',
          messages: ['A agência e conta informadas não existe.']
        }])
      })
    })

    it('CT003 - agencia valida e conta invalida - retorna 422', {
      jiraKey: 'SOCT-4178',
      tags: ['@api','@ceat','@contaCorrente360','@favorecidos']
    }, () => {

      const params = data.contaInvalida
      const route = favorecidosRoutes.atualizacao
        .replace('{agencia}', params.path.agencia)
        .replace('{conta}', params.path.conta)

      cy.requestGlobal('PUT',
        Cypress.env('url').ceat.projetoContaCorrente360,
        route,
        {
          body: params.body,
          failOnStatusCode: false,
          auth: { bearer: Cypress.env('authTokenCeat') }
        }
      ).then((response) => {

        cy.validarStatusCode(response, 422)
        cy.validarSchemaResposta(
          'projetoContaCorrente360/favorecidos/putFavorecidos422.json',
          response.body
        )

        cy.validarErro422Padrao(response, [{
          key: 'erro',
          messages: ['A agência e conta informadas não existe.']
        }])
      })
    })

    it('CT004 - payload vazio - retorna 400', {
      jiraKey: 'SOCT-4179',
      tags: ['@api','@ceat','@contaCorrente360','@favorecidos']
    }, () => {

      const params = data.payloadVazio
      const route = favorecidosRoutes.atualizacao
        .replace('{agencia}', params.path.agencia)
        .replace('{conta}', params.path.conta)

      cy.requestGlobal('PUT',
        Cypress.env('url').ceat.projetoContaCorrente360,
        route,
        {
          body: params.body,
          failOnStatusCode: false,
          auth: { bearer: Cypress.env('authTokenCeat') }
        }
      ).then((response) => {

        cy.validarStatusCode(response, 400)
        cy.validarSchemaResposta(
          'projetoContaCorrente360/favorecidos/putFavorecidos400.json',
          response.body
        )

        cy.validarErro400Padrao(response, [{
          key: 'Banco',
          messages: ['Banco deve ser informado']
        }])
      })
    })

    it('CT005 - cpf invalido - retorna 400', {
      jiraKey: 'SOCT-4180',
      tags: ['@api','@ceat','@contaCorrente360','@favorecidos']
    }, () => {

      const params = data.cpfInvalido
      const route = favorecidosRoutes.atualizacao
        .replace('{agencia}', params.path.agencia)
        .replace('{conta}', params.path.conta)

      cy.requestGlobal('PUT',
        Cypress.env('url').ceat.projetoContaCorrente360,
        route,
        {
          body: params.body,
          failOnStatusCode: false,
          auth: { bearer: Cypress.env('authTokenCeat') }
        }
      ).then((response) => {

        cy.validarStatusCode(response, 400)
        cy.validarSchemaResposta(
          'projetoContaCorrente360/favorecidos/putFavorecidos400.json',
          response.body
        )

        cy.validarErro400Padrao(response, [{
          key: 'inscricao',
          messages: ['Informe um CPF/CNPJ válido.']
        }])
      })
    })

    it('CT006 - tipo conta invalido - retorna 400', {
      jiraKey: 'SOCT-4181',
      tags: ['@api','@ceat','@contaCorrente360','@favorecidos']
    }, () => {

      const params = data.tipoContaInvalido
      const route = favorecidosRoutes.atualizacao
        .replace('{agencia}', params.path.agencia)
        .replace('{conta}', params.path.conta)

      cy.requestGlobal('PUT',
        Cypress.env('url').ceat.projetoContaCorrente360,
        route,
        {
          body: params.body,
          failOnStatusCode: false,
          auth: { bearer: Cypress.env('authTokenCeat') }
        }
      ).then((response) => {

        cy.validarStatusCode(response, 400)
        cy.validarSchemaResposta(
          'projetoContaCorrente360/favorecidos/putFavorecidos400.json',
          response.body
        )

        cy.validarErro400Padrao(response, [{
          key: 'TipoConta',
          messages: ['Informe um tipo de conta válido. Valores disponíveis: NaoDefinido = 0, ContaCorrente = 1, ContaPoupanca = 2, ContaPagamento = 3']
        }])
      })
    })


    it('CT007 - tipo favorecido invalido - retorna 400', {
      jiraKey: 'SOCT-4182',
      tags: ['@api','@ceat','@contaCorrente360','@favorecidos']
    }, () => {

      const params = data.tipoFavorecidoInvalido
      const route = favorecidosRoutes.atualizacao
        .replace('{agencia}', params.path.agencia)
        .replace('{conta}', params.path.conta)

      cy.requestGlobal('PUT',
        Cypress.env('url').ceat.projetoContaCorrente360,
        route,
        {
          body: params.body,
          failOnStatusCode: false,
          auth: { bearer: Cypress.env('authTokenCeat') }
        }
      ).then((response) => {

        cy.validarStatusCode(response, 400)
        cy.validarSchemaResposta(
          'projetoContaCorrente360/favorecidos/putFavorecidos400.json',
          response.body
        )

        cy.validarErro400Padrao(response, [{
          key: 'TipoFavorecido',
          messages: ['Informe um tipo de favorecido válido. Valores disponíveis: NaoDefinido = 0, MesmoBancoMesmaTitularidade = 1, MesmoBancoTitularidadeDiferente = 2, OutrosBancosMesmaTitularidade = 3, OutrosBancosTitularidadesDiferentes = 4']
        }])
      })
    })

    it('CT008 - id invalido - retorna 422', {
      jiraKey: 'SOCT-4183',
      tags: ['@api','@ceat','@contaCorrente360','@favorecidos']
    }, () => {

      const params = data.idInvalido
      const route = favorecidosRoutes.atualizacao
        .replace('{agencia}', params.path.agencia)
        .replace('{conta}', params.path.conta)

      cy.requestGlobal('PUT',
        Cypress.env('url').ceat.projetoContaCorrente360,
        route,
        {
          body: params.body,
          failOnStatusCode: false,
          auth: { bearer: Cypress.env('authTokenCeat') }
        }
      ).then((response) => {

        cy.validarStatusCode(response, 422)
        cy.validarSchemaResposta(
          'projetoContaCorrente360/favorecidos/putFavorecidos422.json',
          response.body
        )

        cy.validarErro422Padrao(response, [{
          key: 'erro',
          messages: ['A conta favorecida informada não existe.']
        }])
      })
    })

    it('CT009 - id favorecido invalido - retorna 422', {
      jiraKey: 'SOCT-4184',
      tags: ['@api','@ceat','@contaCorrente360','@favorecidos']
    }, () => {

      const params = data.idFavorecidoInvalido
      const route = favorecidosRoutes.atualizacao
        .replace('{agencia}', params.path.agencia)
        .replace('{conta}', params.path.conta)

      cy.requestGlobal('PUT',
        Cypress.env('url').ceat.projetoContaCorrente360,
        route,
        {
          body: params.body,
          failOnStatusCode: false,
          auth: { bearer: Cypress.env('authTokenCeat') }
        }
      ).then((response) => {

        cy.validarStatusCode(response, 422)
        cy.validarSchemaResposta(
          'projetoContaCorrente360/favorecidos/putFavorecidos422.json',
          response.body
        )

        cy.validarErro422Padrao(response, [{
          key: 'erro',
          messages: ['O favorecido de identificador 8126639 não corresponde com o identificador do favorecido da conta.']
        }])
      })
    })

  })
})
