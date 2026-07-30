// @testExecutionKey=SOCT-3619

import { infracaoPixRoutes }
  from '../../../../routes/ceat-conta-corrente-360-bff/infracaoPix.routes'

import { consultaInfracoesPixParams }
  from '../../../../support/data/ceat-conta-corrente-360-bff/infracaoPix/consultaInfracaoPix.data'

describe('CEAT - Conta Corrente 360', () => {

  context('Grupo: Infracao Pix', () => {

    before(() => {
      cy.gerarTokenCeat()
    })

    beforeEach(() => {
      Cypress.env('tipoTeste', 'api')
      Cypress.env('apiProjeto', 'ceat-conta-corrente-360-bff')
      Cypress.env('apiGrupo', 'infracao-pix')
    })

    const montarUrl = (params) => {
      return infracaoPixRoutes.buscarInfracoesPorConta
        .replace('{agencia}', params.agencia)
        .replace('{numeroConta}', params.numeroConta)
        .replace('{inscricao}', params.inscricao)
    }

    it('CT01 - Buscar Infracao por agência válida, conta válida e CPF válido com dados - retorna 200',
      { jiraKey: 'SOCT-3940', tags: ['@regressivo-contaCorrente360', '@smoke', '@ceat-conta-corrente-360-bff'] }, () => {

      const params = consultaInfracoesPixParams.agenciaContaCpfComDados

      cy.requestGlobal(
        'GET',
        Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
        montarUrl(params),
        {
          auth: { bearer: Cypress.env('authTokenCeat') }
        }
      ).then((response) => {

        cy.validarStatusCode(response, 200)

        cy.validarSchemaResposta(
          'ceat-conta-corrente-360-bff/infracaoPix/getInfracaoPix200.json',
          response.body
        )

        expect(response.body).to.exist

      })
    })

    it('CT02 - Buscar Infracao por agência válida, conta válida e CPF válido sem dados - retorna 204',
      { jiraKey: 'SOCT-3941', tags: ['@regressivo-contaCorrente360'] }, () => {

      const params = consultaInfracoesPixParams.agenciaContaCpfSemDados

      cy.requestGlobal(
        'GET',
        Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
        montarUrl(params),
        {
          auth: { bearer: Cypress.env('authTokenCeat') }
        }
      ).then((response) => {

        cy.validarStatusCode(response, 204)

        cy.validarSchemaResposta(
          null,
          response.body,
          response.status
        )

        expect(response.body).to.be.oneOf(['', null, undefined])

      })
    })

    it('CT03 - Buscar Infracao por agência válida, conta válida e CPF inválido - retorna 400',
      { jiraKey: 'SOCT-3942', tags: ['@regressivo-contaCorrente360'] }, () => {

      const params = consultaInfracoesPixParams.agenciaContaValidasCpfInvalido

      cy.requestGlobal(
        'GET',
        Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
        montarUrl(params),
        {
          auth: { bearer: Cypress.env('authTokenCeat') },
          failOnStatusCode: false
        }
      ).then((response) => {

        cy.validarStatusCode(response, 400)

        cy.validarSchemaResposta(
          'ceat-conta-corrente-360-bff/infracaoPix/getInfracaoPix400.json',
          response.body
        )

        cy.validarErro400Padrao(response, [
          { key: 'Inscricao', message: 'CPF invalido.' }
        ])

      })
    })

    it('CT04 - Buscar Infracao por agência inválida e conta válida e CPF válido - retorna 204',
      { jiraKey: 'SOCT-3943', tags: ['@regressivo-contaCorrente360'] }, () => {

      const params = consultaInfracoesPixParams.agenciaInvalidaContaValidaCpfValido

      cy.requestGlobal(
        'GET',
        Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
        montarUrl(params),
        {
          auth: { bearer: Cypress.env('authTokenCeat') }
        }
      ).then((response) => {

        cy.validarStatusCode(response, 204)

        cy.validarSchemaResposta(
          null,
          response.body,
          response.status
        )

        expect(response.body).to.be.oneOf(['', null, undefined])

      })
    })

    it('CT05 - Buscar Infracao por agência válida, conta inválida e CPF válido - retorna 204',
      { jiraKey: 'SOCT-3944', tags: ['@regressivo-contaCorrente360'] }, () => {

      const params = consultaInfracoesPixParams.genciaValidaContaInvalidaCpfValido

      cy.requestGlobal(
        'GET',
        Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
        montarUrl(params),
        {
          auth: { bearer: Cypress.env('authTokenCeat') }
        }
      ).then((response) => {

        cy.validarStatusCode(response, 204)

        cy.validarSchemaResposta(
          null,
          response.body,
          response.status
        )

        expect(response.body).to.be.oneOf(['', null, undefined])

      })
    })

    it('CT06 - Buscar Infracao por agência inválida, conta inválida e CPF válido - retorna 204',
      { jiraKey: 'SOCT-3907', tags: ['@regressivo-contaCorrente360'] }, () => {

      const params = consultaInfracoesPixParams.agenciaContaInvalidasCpfValido

      cy.requestGlobal(
        'GET',
        Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
        montarUrl(params),
        {
          auth: { bearer: Cypress.env('authTokenCeat') }
        }
      ).then((response) => {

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
