// @testExecutionKey=SOCT-4944

import { sessaoRoutes }
  from '../../../../routes/projetoVisao360/sessao.routes'

import { statusSessaoParams }
  from '../../../../support/data/projetoVisao360/sessao/statusSessao.data'

describe('CEAT - Visao 360', () => {

  function executarRequest(cpf, failOnStatusCode = false) {
    return cy.requestGlobal(
      'GET',
      Cypress.env('url').ceat.projetoVisao360,
      sessaoRoutes.consultarStatusSessao,
      {
        failOnStatusCode,
        headers: cpf ? { Cpf: cpf } : {},
        auth: {
          bearer: Cypress.env('authTokenCeat')
        }
      }
    )
  }

  context('Grupo: sessao', () => {

    before(() => {
      cy.gerarTokenCeat()
    })

    beforeEach(() => {
      Cypress.env('tipoTeste', 'api')
      Cypress.env('apiProjeto', 'projetoVisao360')
      Cypress.env('apiGrupo', 'sessao')
    })

    it('CT01 - Consultar status da sessao com CPF valido - retorna 200',
      {
        jiraKey: 'SOCT-4945',
        tags: ['@api', '@ceat', '@visao360', '@sessao', '@smoke', '@e2e']
      },
      () => {

        const params = statusSessaoParams.cenarioValido

        executarRequest(params.cpf)
          .then((response) => {

            cy.validarStatusCode(response, 200)

            cy.validarSchemaResposta(
              'projetoVisao360/sessao/getStatusSessao200.json',
              response.body
            )

            cy.validarStatusSessao200(response)
          })
      }
    )

    it('CT02 - Consultar status da sessao com CPF invalido - retorna 400',
      {
        jiraKey: 'SOCT-4946',
        tags: ['@api', '@ceat', '@visao360', '@sessao', '@e2e']
      },
      () => {

        const params = statusSessaoParams.cenarioCpfInvalido

        executarRequest(params.cpf)
          .then((response) => {

            cy.validarStatusCode(response, 400)

            cy.validarSchemaResposta(
              'projetoVisao360/sessao/getStatusSessao400.json',
              response.body
            )

            cy.validarErro400Padrao(response, [
              {
                key: 'CPF',
                messages: ["Cpf Invalido"]
              }
            ])
          })
      }
    )


  })
})