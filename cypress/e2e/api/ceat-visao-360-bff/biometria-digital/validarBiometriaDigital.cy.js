// @testExecutionKey=SOCT-4944

import { biometriaDigitalRoutes }
  from '../../../../routes/ceat-visao-360-bff/biometria-digital.routes'

import { validarBiometriaDigitalParams }
  from '../../../../support/data/ceat-visao-360-bff/biometria-digital/validarBiometriaDigital.data'

describe('CEAT - Visao 360', () => {

  function executarRequest(body, failOnStatusCode = false) {
    return cy.requestGlobal(
      'POST',
      Cypress.env('url').ceat['ceat-visao-360-bff'],
      biometriaDigitalRoutes.validarBiometriaDigital,
      {
        body,
        failOnStatusCode,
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
      Cypress.env('apiProjeto', 'ceat-visao-360-bff')
      Cypress.env('apiGrupo', 'biometria-digital')
    })

    it('CT01 - Validar biometria digital com payload valido - retorna 204',
      {
        jiraKey: 'SOCT-4991',
        tags: ['@api', '@ceat', '@visao360', '@biometria-digital', '@smoke', '@e2e', '@review-manual']
      },
      () => {

        const params = validarBiometriaDigitalParams.cenarioValido

        executarRequest(params)
          .then((response) => {

            expect([200, 204]).to.include(response.status)

            if (response.status === 200) {
              cy.validarSchemaResposta(
                'ceat-visao-360-bff/biometria-digital/postValidarBiometriaDigital200.json',
                response.body
              )

              cy.validarBiometriaDigital200(response)
              return
            }

            cy.validarSchemaResposta(
              null,
              response.body,
              response.status
            )
          })
      }
    )

    it('CT02 - Validar biometria digital com payload vazio - retorna 400',
      {
        jiraKey: 'SOCT-4992',
        tags: ['@api', '@ceat', '@visao360', '@biometria-digital', '@e2e', '@review-manual']
      },
      () => {

        const params = validarBiometriaDigitalParams.cenarioPayloadVazio

        executarRequest(params, false)
          .then((response) => {

            cy.validarStatusCode(response, 400)

            cy.validarSchemaResposta(
              'ceat-visao-360-bff/biometria-digital/postValidarBiometriaDigital400.json',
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

    it('CT03 - Validar biometria digital com CPF invalido - retorna 400',
      {
        jiraKey: 'SOCT-4993',
        tags: ['@api', '@ceat', '@visao360', '@biometria-digital', '@e2e', '@review-manual']
      },
      () => {

        const params = validarBiometriaDigitalParams.cenarioCpfInvalido

        executarRequest(params, false)
          .then((response) => {

            cy.validarStatusCode(response, 400)

            cy.validarSchemaResposta(
              'ceat-visao-360-bff/biometria-digital/postValidarBiometriaDigital400.json',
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

    it('CT04 - Validar biometria digital com dedo inexistente ou nao vinculado - retorna 400',
      {
        jiraKey: 'SOCT-4994',
        tags: ['@api', '@ceat', '@visao360', '@biometria-digital', '@e2e', '@review-manual']
      },
      () => {

        const params = validarBiometriaDigitalParams.cenarioDedoInexistente

        executarRequest(params, false)
          .then((response) => {

            cy.validarStatusCode(response, 400)

            cy.validarSchemaResposta(
              'ceat-visao-360-bff/biometria-digital/postValidarBiometriaDigital400.json',
              response.body
            )

            cy.validarErro400Padrao(response, [
              {
                key: 'IdDedo',
                messages: ['Id do dedo deve ser um inteiro entre 1 e 10']
              }
            ])
          })
      }
    )

it('CT05 - Validar biometria digital com campos vazios - retorna 400',
      {
        jiraKey: 'SOCT-4995',
        tags: ['@api', '@ceat', '@visao360', '@biometria-digital', '@e2e', '@review-manual']
      },
      () => {

        const params = validarBiometriaDigitalParams.cenarioCamposVazios

        executarRequest(params, false)
          .then((response) => {

            cy.validarStatusCode(response, 400)

            cy.validarSchemaResposta(
              'ceat-visao-360-bff/biometria-digital/postValidarBiometriaDigital400.json',
              response.body
            )

            cy.validarErro400Padrao(response, [
              {
                key: 'IdDedo',
                messages: [
                  'Id do dedo é obrigatório',
                  'Id do dedo deve ser um inteiro entre 1 e 10'
                ]
              },
              {
                key: 'biometriaDigitalData',
                messages: [
                  'Biometria digital é obrigatória'
                ]
              }
            ])
          })
      }
    )

    it('CT06 - Validar biometria digital com acesso negado - retorna 422',
      {
        jiraKey: 'SOCT-4996',
        tags: ['@api', '@ceat', '@visao360', '@biometria-digital', '@e2e', '@review-manual']
      },
      () => {

        const params = validarBiometriaDigitalParams.cenarioAcessoNegado

        executarRequest(params, false)
          .then((response) => {

            cy.validarStatusCode(response, 422)

            expect(response.body).to.deep.equal({
              success: false,
              data: 'Access denied',
              code: 422,
              notifications: []
            })
          })
      }
    )

  })
})