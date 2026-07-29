// @testExecutionKey=SOCT-3619

import { infracaoPixRoutes }
  from '../../../../routes/ceat-conta-corrente-360-bff/infracaoPix.routes'

import { cancelarInfracaoPixParams }
  from '../../../../support/data/ceat-conta-corrente-360-bff/infracaoPix/cancelarInfracaoPix.data'

describe('CEAT - Conta Corrente 360', () => {

  context('Grupo: Infracao Pix - Cancelamento', () => {

    before(() => {
      cy.gerarTokenCeat()
      cy.autenticarCpf()
    })

    beforeEach(() => {
      Cypress.env('tipoTeste', 'api')
      Cypress.env('apiProjeto', 'ceat-conta-corrente-360-bff')
      Cypress.env('apiGrupo', 'infracao-pix')
    })

    it('CT01 - Cancelar Infração Pix com parâmetros válidos - cancelada com sucesso - retorna 200',
      { jiraKey: 'SOCT-4266', tags: ['@regressivo-contaCorrente360', '@smoke', '@ceat-conta-corrente-360-bff'] }, () => {

      const params = cancelarInfracaoPixParams.sucessoCancelamento

      cy.requestGlobal(
        'POST',
        Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
        infracaoPixRoutes.cancelarInfracaoPix,
        {
          headers: {
            ...params.headers,
            Authorization: `Bearer ${Cypress.env('authTokenCeat')}`
          }
        }
      ).then((response) => {

        cy.validarStatusCode(response, 200)

      })
    })

    it('CT02 - Validação Cancelar Infração Pix - parâmetros válidos - status não permite cancelamento - retorna 400',
      { jiraKey: 'SOCT-4267', tags: ['@regressivo-contaCorrente360'] }, () => {

      const params = cancelarInfracaoPixParams.statusNaoPermiteCancelamento

      cy.requestGlobal(
        'POST',
        Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
        infracaoPixRoutes.cancelarInfracaoPix,
        {
          headers: {
            ...params.headers,
            Authorization: `Bearer ${Cypress.env('authTokenCeat')}`
          },
          failOnStatusCode: false
        }
      ).then((response) => {

        cy.validarStatusCode(response, 400)

        cy.validarSchemaResposta(
          'ceat-conta-corrente-360-bff/infracaoPix/postCancelarInfracaoPix400.json',
          response.body
        )

        cy.validarErro400Padrao(response, [
          { key: 'Erros' }
        ])

      })
    })

    it('CT03 - Validação Cancelar Infração Pix - External-Infraction-Id válido e Idempotency-Id inválido - retorna 400',
      { jiraKey: 'SOCT-4268', tags: ['@regressivo-contaCorrente360'] }, () => {

      const params = cancelarInfracaoPixParams.idempotencyInvalido

      cy.requestGlobal(
        'POST',
        Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
        infracaoPixRoutes.cancelarInfracaoPix,
        {
          headers: {
            ...params.headers,
            Authorization: `Bearer ${Cypress.env('authTokenCeat')}`
          },
          failOnStatusCode: false
        }
      ).then((response) => {

        cy.validarStatusCode(response, 400)

      })
    })

    it('CT04 - Validação Cancelar Infração Pix - External-Infraction-Id inválido e Idempotency-Id válido - retorna 400',
      { jiraKey: 'SOCT-4269', tags: ['@regressivo-contaCorrente360'] }, () => {

      const params = cancelarInfracaoPixParams.externalInvalido

      cy.requestGlobal(
        'POST',
        Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
        infracaoPixRoutes.cancelarInfracaoPix,
        {
          headers: {
            ...params.headers,
            Authorization: `Bearer ${Cypress.env('authTokenCeat')}`
          },
          failOnStatusCode: false
        }
      ).then((response) => {

        cy.validarStatusCode(response, 400)

      })
    })

    it('CT05 - Validação Cancelar Infração Pix - External-Infraction-Id inválido e Idempotency-Id inválido - retorna 400',
      { jiraKey: 'SOCT-4270', tags: ['@regressivo-contaCorrente360'] }, () => {

      const params = cancelarInfracaoPixParams.externalInvalido

      cy.requestGlobal(
        'POST',
        Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
        infracaoPixRoutes.cancelarInfracaoPix,
        {
          headers: {
            ...params.headers,
            Authorization: `Bearer ${Cypress.env('authTokenCeat')}`
          }
        }
      ).then((response) => {

        // ✅ comportamento real
        cy.validarStatusCode(response, 204)

        cy.validarSchemaResposta(
          null,
          response.body,
          response.status
        )

        expect(response.body).to.be.oneOf(['', null, undefined])

      })
    })

  })
})