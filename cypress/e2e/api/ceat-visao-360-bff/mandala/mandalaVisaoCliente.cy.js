// @testExecutionKey=SOCT-4944

import { mandalaRoutes }
  from '../../../../routes/ceat-visao-360-bff/mandala.routes'

import { visaoClienteParams }
  from '../../../../support/data/ceat-visao-360-bff/mandala/visaoCliente.data'

describe('CEAT - Visao 360', () => {

  function executarRequest(cpfCnpj, failOnStatusCode = false) {
    return cy.requestGlobal(
      'GET',
      Cypress.env('url').ceat['ceat-visao-360-bff'],
      mandalaRoutes.consultarVisaoCliente,
      {
        failOnStatusCode,
        headers: cpfCnpj ? { 'Cpf-Cnpj': cpfCnpj } : {},
        auth: {
          bearer: Cypress.env('authTokenCeat')
        }
      }
    )
  }

  context('Grupo: mandala', () => {

    before(() => {
      cy.gerarTokenCeat()
    })

    beforeEach(() => {
      Cypress.env('tipoTeste', 'api')
      Cypress.env('apiProjeto', 'ceat-visao-360-bff')
      Cypress.env('apiGrupo', 'mandala')
    })

    it('CT01 - Consultar visao do cliente com CPF/CNPJ valido - Funcionario - retorna 200',
      {
        jiraKey: 'SOCT-4818',
        tags: ['@api', '@ceat', '@visao360', '@mandala', '@smoke', '@e2e']
      },
      () => {

        const params = visaoClienteParams.cenarioValidoFuncionario

        executarRequest(params.cpfCnpj)
          .then((response) => {

            cy.validarStatusCode(response, 200)

            cy.validarSchemaResposta(
              'ceat-visao-360-bff/mandala/getVisaoCliente200.json',
              response.body
            )

            expect(response.body.data.isFuncionarioBmg,
              'Cliente consultado deve ser funcionário BMG'
            ).to.be.true

            cy.validarMandalaVisaoCliente200(response)
          })
      }
    )

    it('CT02 - Consultar visao do cliente com CPF/CNPJ valido - Não Funcionario - retorna 200',
      {
        jiraKey: 'SOCT-4819',
        tags: ['@api', '@ceat', '@visao360', '@mandala', '@smoke', '@e2e']
      },
      () => {

        const params = visaoClienteParams.cenarioValidoNaoFuncionario

        executarRequest(params.cpfCnpj)
          .then((response) => {

            cy.validarStatusCode(response, 200)

            cy.validarSchemaResposta(
              'ceat-visao-360-bff/mandala/getVisaoCliente200.json',
              response.body
            )

            expect(response.body.data.isFuncionarioBmg,
              'Cliente consultado não deve ser funcionário BMG'
            ).to.be.false

            cy.validarMandalaVisaoCliente200(response)
          })
      }
    )

        it('CT03 - Consultar visao do cliente com CPF/CNPJ inexistente - retorna 204',
      {
        jiraKey: 'SOCT-4820',
        tags: ['@api', '@ceat', '@visao360', '@mandala', '@e2e']
      },
      () => {

        const params = visaoClienteParams.cenarioCpfCnpjInexistente

        executarRequest(params.cpfCnpj)
          .then((response) => {

            cy.validarStatusCode(response, 204)

            cy.validarSchemaResposta(
              null,
              response.body,
              response.status
            )
          })
      }
    )

        it('CT05 - Consultar visao do cliente com CPF/CNPJ inválido - retorna 422',
      {
        jiraKey: 'SOCT-4821',
        tags: ['@api', '@ceat', '@visao360', '@mandala', '@e2e']
      },
      () => {

        const params = visaoClienteParams.cenarioCpfCnpjInvalido

        executarRequest(params.cpfCnpj)
          .then((response) => {

            cy.validarStatusCode(response, 422)

            cy.validarSchemaResposta(
              'ceat-visao-360-bff/mandala/getVisaoCliente422.json',
              response.body
            )

            expect(
              response.body.success,
              'Success deve ser false'
            ).to.be.false

            expect(
              response.body.code,
              'Código de retorno deve ser 422'
            ).to.eq(422)

            expect(
              response.body.notifications,
              'Deve existir ao menos uma notificação'
            ).to.have.length.greaterThan(0)

            const notificacao = response.body.notifications[0]

            expect(
              notificacao.key,
              'Key da notificação'
            ).to.eq('CpfCnpj')

            expect(
              notificacao.type,
              'Tipo da notificação'
            ).to.eq('Business')

            expect(
              notificacao.messages,
              'Lista de mensagens'
            ).to.include('Cpf/Cnpj Invalido!')
          })
      }
    )

    it('CT04 - Consultar visao do cliente sem CPF/CNPJ - retorna 400',
      {
        jiraKey: 'SOCT-4822',
        tags: ['@api', '@ceat', '@visao360', '@mandala', '@e2e']
      },
      () => {

        const params = visaoClienteParams.cenarioSemCpfCnpj

        executarRequest(params.cpfCnpj)
          .then((response) => {

            cy.validarStatusCode(response, 400)

            cy.validarSchemaResposta(
              'ceat-visao-360-bff/mandala/getVisaoCliente400.json',
              response.body
            )

            // Ajustar key e mensagem conforme o retorno real da API.
            cy.validarErro400Padrao(response, [
              {
                key: 'cpfCnpj',
                messages: ['The cpfCnpj field is required.']
              }
            ])
          })
      }
    )

  })
})