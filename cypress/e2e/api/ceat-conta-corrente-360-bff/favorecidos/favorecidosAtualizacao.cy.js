// @testExecutionKey=SOCT-3619

import { favorecidosRoutes } from '../../../../routes/ceat-conta-corrente-360-bff/favorecidos.routes'
import { favorecidosAtualizacaoData as data } from '../../../../support/data/ceat-conta-corrente-360-bff/favorecidos/favorecidosAtualizacao.data'

describe('CEAT - Conta Corrente 360', () => {

  const documento = data.documento

  function executarRequest(route, body, failOnStatusCode = false) {
    return cy.requestGlobal(
      'PUT',
      Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
      route,
      {
        body,
        failOnStatusCode,
        headers: {
          'x-api-documento': documento
        },
        auth: {
          bearer: Cypress.env('authTokenCeat')
        }
      }
    )
  }

  context('Grupo: favorecidos', () => {

    before(() => {
      cy.gerarTokenCeat()
      cy.autenticarCpf()
    })

    beforeEach(() => {
      Cypress.env('tipoTeste', 'api')
      Cypress.env('apiProjeto', 'ceat-conta-corrente-360-bff')
      Cypress.env('apiGrupo', 'favorecidos')
    })

    it('CT001 - atualizar favorecido com sucesso - retorna 200', {
      jiraKey: 'SOCT-4176',
      tags: ['@regressivo-contaCorrente360', '@smoke', '@ceat-conta-corrente-360-bff']
    }, () => {

      const params = data.atualizacaoSucesso

      const route = favorecidosRoutes.atualizacao
        .replace('{agencia}', params.path.agencia)
        .replace('{conta}', params.path.conta)

      cy.garantirFavorecidoParaAtualizacao(params)
        .then((bodyAjustado) => {

          executarRequest(route, bodyAjustado)
            .then((response) => {

              cy.validarStatusCode(response, 200)

              cy.validarSchemaResposta(
                'ceat-conta-corrente-360-bff/favorecidos/putFavorecidos200.json',
                response.body
              )

              expect(response.body.success).to.eq(true)
              expect(response.body.data).to.eq('OK')
            })
        })
    })

    it('CT002 - agencia invalida e conta valida - retorna 422', {
      jiraKey: 'SOCT-4177',
      tags: ['@regressivo-contaCorrente360']
    }, () => {

      const params = data.agenciaInvalida

      const route = favorecidosRoutes.atualizacao
        .replace('{agencia}', params.path.agencia)
        .replace('{conta}', params.path.conta)

      executarRequest(route, params.body, false)
        .then((response) => {

          cy.validarStatusCode(response, 422)

          cy.validarSchemaResposta(
            'ceat-conta-corrente-360-bff/favorecidos/putFavorecidos422.json',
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
      tags: ['@regressivo-contaCorrente360']
    }, () => {

      const params = data.contaInvalida

      const route = favorecidosRoutes.atualizacao
        .replace('{agencia}', params.path.agencia)
        .replace('{conta}', params.path.conta)

      executarRequest(route, params.body, false)
        .then((response) => {

          cy.validarStatusCode(response, 422)

          cy.validarSchemaResposta(
            'ceat-conta-corrente-360-bff/favorecidos/putFavorecidos422.json',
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
      tags: ['@regressivo-contaCorrente360']
    }, () => {

      const params = data.payloadVazio

      const route = favorecidosRoutes.atualizacao
        .replace('{agencia}', params.path.agencia)
        .replace('{conta}', params.path.conta)

      executarRequest(route, params.body, false)
        .then((response) => {

          cy.validarStatusCode(response, 400)

          cy.validarSchemaResposta(
            'ceat-conta-corrente-360-bff/favorecidos/putFavorecidos400.json',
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
      tags: ['@regressivo-contaCorrente360']
    }, () => {

      const params = data.cpfInvalido

      const route = favorecidosRoutes.atualizacao
        .replace('{agencia}', params.path.agencia)
        .replace('{conta}', params.path.conta)

      executarRequest(route, params.body, false)
        .then((response) => {

          cy.validarStatusCode(response, 400)

          cy.validarSchemaResposta(
            'ceat-conta-corrente-360-bff/favorecidos/putFavorecidos400.json',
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
      tags: ['@regressivo-contaCorrente360']
    }, () => {

      const params = data.tipoContaInvalido

      const route = favorecidosRoutes.atualizacao
        .replace('{agencia}', params.path.agencia)
        .replace('{conta}', params.path.conta)

      executarRequest(route, params.body, false)
        .then((response) => {

          cy.validarStatusCode(response, 400)

          cy.validarSchemaResposta(
            'ceat-conta-corrente-360-bff/favorecidos/putFavorecidos400.json',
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
      tags: ['@regressivo-contaCorrente360']
    }, () => {

      const params = data.tipoFavorecidoInvalido

      const route = favorecidosRoutes.atualizacao
        .replace('{agencia}', params.path.agencia)
        .replace('{conta}', params.path.conta)

      executarRequest(route, params.body, false)
        .then((response) => {

          cy.validarStatusCode(response, 400)

          cy.validarSchemaResposta(
            'ceat-conta-corrente-360-bff/favorecidos/putFavorecidos400.json',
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
      tags: ['@regressivo-contaCorrente360']
    }, () => {

      const params = data.idInvalido

      const route = favorecidosRoutes.atualizacao
        .replace('{agencia}', params.path.agencia)
        .replace('{conta}', params.path.conta)

      executarRequest(route, params.body, false)
        .then((response) => {

          cy.validarStatusCode(response, 422)

          cy.validarSchemaResposta(
            'ceat-conta-corrente-360-bff/favorecidos/putFavorecidos422.json',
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
      tags: ['@regressivo-contaCorrente360']
    }, () => {

      const params = data.idFavorecidoInvalido

      const route = favorecidosRoutes.atualizacao
        .replace('{agencia}', params.path.agencia)
        .replace('{conta}', params.path.conta)

      executarRequest(route, params.body, false)
        .then((response) => {

          cy.validarStatusCode(response, 422)

          cy.validarSchemaResposta(
            'ceat-conta-corrente-360-bff/favorecidos/putFavorecidos422.json',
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