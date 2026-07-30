// @testExecutionKey=SOCT-3619

import { tedAutomaticoRoutes }
  from '../../../../routes/ceat-conta-corrente-360-bff/tedAutomatico.routes'

import { atualizarTedAutomaticoData as data }
  from '../../../../support/data/ceat-conta-corrente-360-bff/tedAutomatico/atualizarTedAutomatico.data'

describe('CEAT - Conta Corrente 360', () => {

  const documento = data.documento

  function executarRequest(body, failOnStatusCode = false) {
    return cy.requestGlobal(
      'PUT',
      Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
      tedAutomaticoRoutes.atualizar,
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

  context('Grupo: TED Automático - Atualização', () => {

    before(() => {
      cy.gerarTokenCeat()
      cy.autenticarCpf()
    })

    beforeEach(() => {
      Cypress.env('tipoTeste', 'api')
      Cypress.env('apiProjeto', 'ceat-conta-corrente-360-bff')
      Cypress.env('apiGrupo', 'tedAutomatico')
    })

    it('CT001 - Atualizar TED automático com dados válidos - retorna 200', {
      jiraKey: 'SOCT-4271',
      tags: ['@regressivo-contaCorrente360', '@smoke', '@ceat-conta-corrente-360-bff']
    }, () => {

      const params = data.atualizacaoValida

      // ✅ GARANTE QUE O REGISTRO EXISTE
      cy.garantirTedAutomaticoExistente({
        beneficioId: params.body.numeroBeneficio,
        origem: params.body.origem,
        usuario: params.body.usuario,
        body: params.body
      })

      executarRequest(params.body)
        .then((response) => {

          cy.validarStatusCode(response, 200)

          cy.validarSchemaResposta(
            'ceat-conta-corrente-360-bff/tedAutomatico/putTed200.json',
            response.body
          )

          expect(response.body.success).to.eq(true)
        })
    })

    it('CT002 - Atualizar TED automático com payload vazio - retorna 400', {
      jiraKey: 'SOCT-4272',
      tags: ['@regressivo-contaCorrente360']
    }, () => {

      const params = data.payloadVazio

      executarRequest(params.body, false)
        .then((response) => {

          cy.validarStatusCode(response, 400)

          cy.validarSchemaResposta(
            'ceat-conta-corrente-360-bff/tedAutomatico/putTed400.json',
            response.body
          )

          cy.validarErro400Padrao(response, [
            {
              key: 'Origem',
              messages: ['Origem deve ser maior que zero']
            },
            {
              key: 'Agencia',
              messages: ['Agência deve ser maior que zero']
            },
            {
              key: 'Usuario',
              messages: ['Usuário é obrigatório']
            },
            {
              key: 'TipoConta',
              messages: ['Tipo da conta deve ser maior que zero']
            },
            {
              key: 'CodigoBanco',
              messages: ['Código do banco deve ser maior que zero']
            },
            {
              key: 'DigitoConta',
              messages: ['Dígito da conta é obrigatório']
            },
            {
              key: 'NumeroConta',
              messages: ['Número da conta deve ser maior que zero']
            },
            {
              key: 'DigitoAgencia',
              messages: ['Dígito da agência é obrigatório']
            },
            {
              key: 'NumeroBeneficio',
              messages: ['Número do benefício deve ser maior que zero']
            }
          ])

          expect(response.body.success).to.eq(false)
        })
    })

    it('CT003 - Atualizar TED automático com benefício inexistente - retorna 422', {
      jiraKey: 'SOCT-4273',
      tags: ['@regressivo-contaCorrente360']
    }, () => {

      const params = data.beneficioInexistente

      executarRequest(params.body, false)
        .then((response) => {

          cy.validarStatusCode(response, 422)

          cy.validarSchemaResposta(
            'ceat-conta-corrente-360-bff/tedAutomatico/putTed422.json',
            response.body
          )

          cy.validarErro422Padrao(response, [
            {
              key: 'Erro',
              messages: ['Registro não encontrado.']
            }
          ])

          expect(response.body.success).to.eq(false)
        })
    })
  })
})