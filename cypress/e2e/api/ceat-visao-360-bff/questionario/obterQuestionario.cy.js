// @testExecutionKey=SOCT-XXXX

import { questionarioRoutes }
  from '../../../../routes/ceat-visao-360-bff/questionario.routes'

import { obterQuestionarioParams }
  from '../../../../support/data/ceat-visao-360-bff/questionario/obterQuestionario.data'

describe('CEAT - Visao 360', () => {

  function executarRequest(params, failOnStatusCode = false) {
    return cy.requestGlobal(
      'GET',
      Cypress.env('url').ceat['ceat-visao-360-bff'],
      questionarioRoutes.obterQuestionario,
      {
        failOnStatusCode,
        qs: {
          cpf: params?.cpf,
          protocolo: params?.protocolo
        },
        auth: {
          bearer: Cypress.env('authTokenCeat')
        }
      }
    )
  }

  context('Grupo: questionario', () => {

    before(() => {
      cy.gerarTokenCeat()
    })

    beforeEach(() => {
      Cypress.env('tipoTeste', 'api')
      Cypress.env('apiProjeto', 'ceat-visao-360-bff')
      Cypress.env('apiGrupo', 'questionario')
    })

    it('CT01 - Obter questionario com cpf e protocolo validos - retorna 200',
      {
        jiraKey: 'SOCT-XXXX',
        owner: 'qa-automation',
        tags: ['@api', '@ceat', '@visao360', '@questionario', '@smoke', '@e2e']
      },
      () => {

        const params = { ...obterQuestionarioParams.cenarioValido }

        cy.gerarProtocolo().then((protocolo) => {

          params.protocolo = protocolo

          cy.log(`Protocolo gerado: ${protocolo}`)

          executarRequest(params)
            .then((response) => {

              cy.validarStatusCode(response, 200)

              cy.validarSchemaResposta(
                'ceat-visao-360-bff/questionario/getObterQuestionario200.json',
                response.body
              )

              cy.validarQuestionario200(response)
            })
        })
      }
    )

    it('CT02 - Obter questionario sem cpf - retorna 400',
      {
        jiraKey: 'SOCT-XXXX',
        owner: 'qa-automation',
        tags: ['@api', '@ceat', '@visao360', '@questionario', '@e2e']
      },
      () => {

        const params = obterQuestionarioParams.cenarioSemCpf

        executarRequest(params)
          .then((response) => {

            cy.validarStatusCode(response, 400)

            cy.validarSchemaResposta(
              'ceat-visao-360-bff/questionario/getObterQuestionario400.json',
              response.body
            )

            cy.validarErro400Padrao(response, [
              {
                key: 'cpf',
                messages: ['(alterar mensagem aqui)']
              }
            ])
          })
      }
    )

    it('CT03 - Obter questionario sem protocolo - retorna 400',
      {
        jiraKey: 'SOCT-XXXX',
        owner: 'qa-automation',
        tags: ['@api', '@ceat', '@visao360', '@questionario', '@e2e']
      },
      () => {

        const params = obterQuestionarioParams.cenarioSemProtocolo

        executarRequest(params)
          .then((response) => {

            cy.validarStatusCode(response, 400)

            cy.validarSchemaResposta(
              'ceat-visao-360-bff/questionario/getObterQuestionario400.json',
              response.body
            )

            cy.validarErro400Padrao(response, [
              {
                key: 'protocolo',
                messages: ['(alterar mensagem aqui)']
              }
            ])
          })
      }
    )

    it('CT04 - Obter questionario com regra de negocio violada - retorna 422',
      {
        jiraKey: 'SOCT-XXXX',
        owner: 'qa-automation',
        tags: ['@api', '@ceat', '@visao360', '@questionario', '@e2e']
      },
      () => {

        const params = obterQuestionarioParams.cenarioRegraNegocio

        executarRequest(params)
          .then((response) => {

            cy.validarStatusCode(response, 422)

            cy.validarSchemaResposta(
              'ceat-visao-360-bff/questionario/getObterQuestionario422.json',
              response.body
            )

            // Ajustar key e mensagem conforme retorno real da API.
            cy.validarErro422Padrao(response, [
              {
                key: 'erro',
                messages: ['(alterar mensagem aqui)']
              }
            ])
          })
      }
    )

  })
})
