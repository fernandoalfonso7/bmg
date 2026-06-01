// @testExecutionKey=SOCT-XXXX

import { tedAutomaticoRoutes }
  from '../../../../routes/projetoContaCorrente360/tedAutomatico.routes'

import { atualizarTedAutomaticoData as data }
  from '../../../../support/data/projetoContaCorrente360/tedAutomatico/atualizarTedAutomatico.data'

describe('CEAT - Conta Corrente 360', () => {

  context('Grupo: TED Automático - Atualização', () => {

    before(() => {
      cy.gerarTokenCeat()
    })

    beforeEach(() => {
      Cypress.env('tipoTeste', 'api')
      Cypress.env('apiProjeto', 'projetoContaCorrente360')
      Cypress.env('apiGrupo', 'tedAutomatico')
    })

    // ✅ CT001 - Sucesso
    it('CT001 - Atualizar TED automático com dados válidos - retorna 200', {
      jiraKey: 'SOCT-XXXX',
      tags: ['@api', '@ceat', '@tedAutomatico', '@contaCorrente360', '@smoke', '@e2e']
    }, () => {

      const params = data.atualizacaoValida

      cy.requestGlobal(
        'PUT',
        Cypress.env('url').ceat.projetoContaCorrente360,
        tedAutomaticoRoutes.atualizar,
        {
          body: params.body,
          auth: { bearer: Cypress.env('authTokenCeat') }
        }
      ).then((response) => {

        cy.validarStatusCode(response, 200)

        cy.validarSchemaResposta(
          'projetoContaCorrente360/tedAutomatico/putTed200.json',
          response.body
        )

        expect(response.body.success).to.eq(true)
      })
    })

    // ✅ CT002 - numeroBeneficio inválido
    it('CT002 - Atualizar TED automático com numeroBeneficio inválido - retorna 400', {
      jiraKey: 'SOCT-XXXX',
      tags: ['@api', '@ceat', '@tedAutomatico']
    }, () => {

      const params = data.semNumeroBeneficio

      cy.requestGlobal(
        'PUT',
        Cypress.env('url').ceat.projetoContaCorrente360,
        tedAutomaticoRoutes.atualizar,
        {
          body: params.body,
          failOnStatusCode: false,
          auth: { bearer: Cypress.env('authTokenCeat') }
        }
      ).then((response) => {

        cy.validarStatusCode(response, 400)

        cy.validarSchemaResposta(
          'projetoContaCorrente360/tedAutomatico/putTed400.json',
          response.body
        )

        cy.validarErro400Padrao(response, [
          {
            key: 'NumeroBeneficio',
            messages: ['Número do benefício deve ser maior que zero']
          }
        ])

        expect(response.body.success).to.eq(false)
      })
    })

    // ✅ CT003 - Payload vazio (validação múltipla)
    it('CT003 - Atualizar TED automático com payload vazio - retorna 400', {
      jiraKey: 'SOCT-XXXX',
      tags: ['@api', '@ceat', '@tedAutomatico']
    }, () => {

      const params = data.payloadVazio

      cy.requestGlobal(
        'PUT',
        Cypress.env('url').ceat.projetoContaCorrente360,
        tedAutomaticoRoutes.atualizar,
        {
          body: params.body,
          failOnStatusCode: false,
          auth: { bearer: Cypress.env('authTokenCeat') }
        }
      ).then((response) => {

        cy.validarStatusCode(response, 400)

        cy.validarSchemaResposta(
          'projetoContaCorrente360/tedAutomatico/putTed400.json',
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

    // ✅ CT004 - Benefício inexistente
    it('CT004 - Atualizar TED automático com benefício inexistente - retorna 422', {
      jiraKey: 'SOCT-XXXX',
      tags: ['@api', '@ceat', '@tedAutomatico']
    }, () => {

      const params = data.beneficioInexistente

      cy.requestGlobal(
        'PUT',
        Cypress.env('url').ceat.projetoContaCorrente360,
        tedAutomaticoRoutes.atualizar,
        {
          body: params.body,
          failOnStatusCode: false,
          auth: { bearer: Cypress.env('authTokenCeat') }
        }
      ).then((response) => {

        cy.validarStatusCode(response, 422)

        cy.validarSchemaResposta(
          'projetoContaCorrente360/tedAutomatico/putTed422.json',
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