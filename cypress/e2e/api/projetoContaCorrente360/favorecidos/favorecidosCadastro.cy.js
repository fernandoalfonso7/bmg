// @testExecutionKey=SOCT-3619

import { favorecidosRoutes }
  from '../../../../routes/projetoContaCorrente360/favorecidos.routes'

import { favorecidosCadastroData as data }
  from '../../../../support/data/projetoContaCorrente360/favorecidos/favorecidosCadastro.data'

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


    it('CT001 - cadastro com sucesso - retorna 200',
      { jiraKey: 'SOCT-4161', tags: ['@api', '@ceat', '@contaCorrente360', '@favorecidos', '@smoke'] },
      () => {

        const params = data.cadastroSucesso

        const route = favorecidosRoutes.cadastro
          .replace('{agencia}', params.path.agencia)
          .replace('{conta}', params.path.conta)

        // ✅ AJUSTA PAYLOAD ANTES DO POST
        cy.ajustarPayloadCadastroFavorecido(params)
          .then((bodyAjustado) => {


            cy.requestGlobal(
              'POST',
              Cypress.env('url').ceat.projetoContaCorrente360,
              route,
              {
                body: bodyAjustado,
                auth: { bearer: Cypress.env('authTokenCeat') }
              }
            ).then((response) => {

              cy.validarStatusCode(response, 200)

              cy.validarSchemaResposta(
                'projetoContaCorrente360/favorecidos/postFavorecidos200.json',
                response.body
              )

              expect(response.body.success).to.eq(true)
              expect(response.body.data).to.eq("Created")

            })
          })
      }
    )


    it('CT002 - agencia inválida - retorna 422',
      { jiraKey: 'SOCT-4162', tags: ['@api', '@ceat', '@contaCorrente360', '@favorecidos'] }, () => {

        const params = data.agenciaInvalida

        const route = favorecidosRoutes.cadastro
          .replace('{agencia}', params.path.agencia)
          .replace('{conta}', params.path.conta)

        cy.requestGlobal('POST', Cypress.env('url').ceat.projetoContaCorrente360, route, {
          body: params.body,
          failOnStatusCode: false,
          auth: { bearer: Cypress.env('authTokenCeat') }
        }).then((response) => {

          cy.validarStatusCode(response, 422)

          cy.validarSchemaResposta(
            'projetoContaCorrente360/favorecidos/postFavorecidos422.json',
            response.body
          )

          cy.validarErro422Padrao(response, [
            {
              key: 'erro',
              messages: ['A agência e conta informadas não existe.']
            }
          ])

        })
      }
    )

    it('CT003 - conta inválida - retorna 422',
      { jiraKey: 'SOCT-4163', tags: ['@api', '@ceat', '@contaCorrente360', '@favorecidos'] }, () => {

        const params = data.contaInvalida

        const route = favorecidosRoutes.cadastro
          .replace('{agencia}', params.path.agencia)
          .replace('{conta}', params.path.conta)

        cy.requestGlobal('POST', Cypress.env('url').ceat.projetoContaCorrente360, route, {
          body: params.body,
          failOnStatusCode: false,
          auth: { bearer: Cypress.env('authTokenCeat') }
        }).then((response) => {

          cy.validarStatusCode(response, 422)

          cy.validarSchemaResposta(
            'projetoContaCorrente360/favorecidos/postFavorecidos422.json',
            response.body
          )

          cy.validarErro422Padrao(response, [
            {
              key: 'erro',
              messages: ['A agência e conta informadas não existe.']
            }
          ])

        })
      }
    )

    it('CT004 - payload vazio - retorna 400',
      { jiraKey: 'SOCT-4164', tags: ['@api', '@ceat', '@contaCorrente360', '@favorecidos'] }, () => {

        const params = data.payloadVazio

        const route = favorecidosRoutes.cadastro
          .replace('{agencia}', params.path.agencia)
          .replace('{conta}', params.path.conta)

        cy.requestGlobal('POST', Cypress.env('url').ceat.projetoContaCorrente360, route, {
          body: params.body,
          failOnStatusCode: false,
          auth: { bearer: Cypress.env('authTokenCeat') }
        }).then((response) => {

          cy.validarStatusCode(response, 400)

          cy.validarSchemaResposta(
            'projetoContaCorrente360/favorecidos/postFavorecidos400.json',
            response.body
          )

          cy.validarErro400Padrao(response)

        })
      }
    )

    it('CT005 - cpf inválido - retorna 400',
      { jiraKey: 'SOCT-4165', tags: ['@api', '@ceat', '@contaCorrente360', '@favorecidos'] }, () => {

        const params = data.cpfInvalido

        const route = favorecidosRoutes.cadastro
          .replace('{agencia}', params.path.agencia)
          .replace('{conta}', params.path.conta)

        cy.requestGlobal('POST', Cypress.env('url').ceat.projetoContaCorrente360, route, {
          body: params.body,
          failOnStatusCode: false,
          auth: { bearer: Cypress.env('authTokenCeat') }
        }).then((response) => {

          cy.validarStatusCode(response, 400)

          cy.validarErro400Padrao(response, [
            {
              key: 'inscricao',
              messages: ['Informe um CPF/CNPJ válido.']
            }
          ])

        })
      }
    )

    it('CT006 - cadastro duplicado - retorna 422',
      { jiraKey: 'SOCT-4166', tags: ['@api', '@ceat', '@contaCorrente360', '@favorecidos'] }, () => {

        const params = data.cadastroDuplicado

        const route = favorecidosRoutes.cadastro
          .replace('{agencia}', params.path.agencia)
          .replace('{conta}', params.path.conta)

        cy.requestGlobal('POST', Cypress.env('url').ceat.projetoContaCorrente360, route, {
          body: params.body,
          failOnStatusCode: false,
          auth: { bearer: Cypress.env('authTokenCeat') }
        }).then((response) => {

          cy.validarStatusCode(response, 422)

          cy.validarSchemaResposta(
            'projetoContaCorrente360/favorecidos/postFavorecidos422.json',
            response.body
          )

          cy.validarErro422Padrao(response, [
            {
              key: 'erro',
              messages: ['Todas as contas correntes informadas já encontram-se cadastradas.']
            }
          ])

        })
      }
    )

  })
})