// @testExecutionKey=SOCT-3619

import { tedAutomaticoRoutes }
  from '../../../../routes/ceat-conta-corrente-360-bff/tedAutomatico.routes'

import { cadastrarTedAutomaticoData as data }
  from '../../../../support/data/ceat-conta-corrente-360-bff/tedAutomatico/cadastrarTedAutomatico.data'

describe('CEAT - Conta Corrente 360', () => {

  const documento = data.documento

  function executarRequest(body, failOnStatusCode = false) {
    return cy.requestGlobal(
      'POST',
      Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
      tedAutomaticoRoutes.cadastrar,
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

  context('Grupo: TED Automático - Cadastro', () => {

    before(() => {
      cy.gerarTokenCeat()
      cy.autenticarCpf()
    })

    beforeEach(() => {
      Cypress.env('tipoTeste', 'api')
      Cypress.env('apiProjeto', 'ceat-conta-corrente-360-bff')
      Cypress.env('apiGrupo', 'tedAutomatico')
    })

    // ✅ CT001 - Cadastro com sucesso
    it('CT001 - Cadastrar TED automático com dados válidos - retorna 200', {
      jiraKey: 'SOCT-4278',
      tags: ['@regressivo-contaCorrente360', '@smoke', '@ceat-conta-corrente-360-bff']
    }, () => {

      const params = data.cadastroValido

      cy.garantirTedAutomaticoInexistente({
        beneficioId: params.body.numeroBeneficio,
        origem: params.body.origem,
        usuario: params.body.usuario
      })

      executarRequest(params.body)
        .then((response) => {

          cy.validarStatusCode(response, 200)

          cy.validarSchemaResposta(
            'ceat-conta-corrente-360-bff/tedAutomatico/postTed200.json',
            response.body
          )

          expect(response.body.success).to.eq(true)
          expect(response.body.data).to.contain('cadastrado com sucesso')
        })
    })

    // ✅ CT002 - Cadastro já existente
    it('CT002 - Cadastrar TED automático já existente - retorna 422', {
      jiraKey: 'SOCT-4279',
      tags: ['@regressivo-contaCorrente360']
    }, () => {

      const params = data.cadastroExistente

      executarRequest(params.body, false)
        .then((response) => {

          cy.validarStatusCode(response, 422)

          cy.validarSchemaResposta(
            'ceat-conta-corrente-360-bff/tedAutomatico/postTed422.json',
            response.body
          )

          cy.validarErro422Padrao(response, [
            {
              key: 'Erro',
              messages: ['Registro já cadastrado.']
            }
          ])

          expect(response.body.success).to.eq(false)
        })
    })

    // ✅ CT003 - Payload vazio (validação completa)
    it('CT003 - Cadastrar TED automático com payload vazio - retorna 400', {
      jiraKey: 'SOCT-4280',
      tags: ['@regressivo-contaCorrente360']
    }, () => {

      const params = data.payloadVazio

      executarRequest(params.body, false)
        .then((response) => {

          cy.validarStatusCode(response, 400)

          cy.validarSchemaResposta(
            'ceat-conta-corrente-360-bff/tedAutomatico/postTed400.json',
            response.body
          )

          cy.validarErro400Padrao(response, [
            { key: 'Origem', messages: ['Origem deve ser maior que zero'] },
            { key: 'Agencia', messages: ['Agência deve ser maior que zero'] },
            { key: 'Usuario', messages: ['Usuário é obrigatório'] },
            { key: 'TipoConta', messages: ['Tipo da conta deve ser maior que zero'] },
            { key: 'CodigoBanco', messages: ['Código do banco deve ser maior que zero'] },
            { key: 'DigitoConta', messages: ['Dígito da conta é obrigatório'] },
            { key: 'NumeroConta', messages: ['Número da conta deve ser maior que zero'] },
            { key: 'DigitoAgencia', messages: ['Dígito da agência é obrigatório'] },
            { key: 'NumeroBeneficio', messages: ['Número do benefício deve ser maior que zero'] }
          ])

          expect(response.body.success).to.eq(false)
        })
    })
  })
})