// @testExecutionKey=SOCT-4944

import { biometriaDigitalRoutes }
  from '../../../../routes/projetoVisao360/biometria-digital.routes'

import { relacaoDedosBiometriaParams }
  from '../../../../support/data/projetoVisao360/biometria-digital/relacaoDedosBiometria.data'

describe('CEAT - Visao 360', () => {

  function executarRequest(cpf, failOnStatusCode = false) {
    return cy.requestGlobal(
      'GET',
      Cypress.env('url').ceat.projetoVisao360,
      biometriaDigitalRoutes.consultarRelacaoDedosBiometria,
      {
        failOnStatusCode,
        headers: cpf ? { Cpf: cpf } : {},
        auth: {
          bearer: Cypress.env('authTokenCeat')
        }
      }
    )
  }

  context('Grupo: biometria-digital', () => {

    before(() => {
      cy.gerarTokenCeat()
    })

    beforeEach(() => {
      Cypress.env('tipoTeste', 'api')
      Cypress.env('apiProjeto', 'projetoVisao360')
      Cypress.env('apiGrupo', 'biometria-digital')
    })

    it('CT01 - Consultar relacao de dedos cadastrados com CPF valido - retorna 200',
      {
        jiraKey: 'SOCT-4982',
        tags: ['@api', '@ceat', '@visao360', '@biometria-digital', '@smoke', '@e2e']
      },
      () => {

        const params = relacaoDedosBiometriaParams.cenarioValido

        executarRequest(params.cpf)
          .then((response) => {

            cy.validarStatusCode(response, 200)

            cy.validarSchemaResposta(
              'projetoVisao360/biometria-digital/getRelacaoDedosBiometria200.json',
              response.body
            )

            cy.validarBiometriaDigitalDedos200(response)
          })
      }
    )

    it('CT02 - Consultar relacao de dedos cadastrados com CPF sem biometria - retorna 204',
      {
        jiraKey: 'SOCT-4983',
        tags: ['@api', '@ceat', '@visao360', '@biometria-digital', '@review-manual', '@e2e']
      },
      () => {

        const params = relacaoDedosBiometriaParams.cenarioSemBiometriaCadastrada

        executarRequest(params.cpf)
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

    it('CT03 - Consultar relacao de dedos cadastrados com CPF invalido - retorna 400',
      {
        jiraKey: 'SOCT-4984',
        tags: ['@api', '@ceat', '@visao360', '@biometria-digital', '@review-manual', '@e2e']
      },
      () => {

        const params = relacaoDedosBiometriaParams.cenarioCpfInvalido

        executarRequest(params.cpf)
          .then((response) => {

            cy.validarStatusCode(response, 400)

            cy.validarSchemaResposta(
              'projetoVisao360/biometria-digital/getRelacaoDedosBiometria400.json',
              response.body
            )

            cy.validarErro400Padrao(response, [
              {
                key: 'CPF',
                messages: ['Cpf Invalido']
              }
            ])
          })
      }
    )

  })
})