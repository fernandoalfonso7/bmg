// @testExecutionKey=SOCT-3619

import { extratoContaRoutes }
  from '../../../../routes/ceat-conta-corrente-360-bff/extratoConta.routes'

import { obterDetalhesLancamentoParams }
  from '../../../../support/data/ceat-conta-corrente-360-bff/extratoConta/obterDetalhesLancamento.data'

describe('CEAT - Conta Corrente 360', () => {

  context('Grupo: Extrato Conta', () => {

    before(() => {
      cy.gerarTokenCeat()
    })

    beforeEach(() => {
      Cypress.env('tipoTeste', 'api')
      Cypress.env('apiProjeto', 'ceat-conta-corrente-360-bff')
      Cypress.env('apiGrupo', 'extratoConta')
    })

    it('CT01 - Consultar detalhe de lançamento com id existente - retorna 200', {
      jiraKey: 'SOCT-3744',
      tags: ['@regressivo-contaCorrente360', '@smoke', '@ceat-conta-corrente-360-bff'] }, () => {

      const idLancamento = obterDetalhesLancamentoParams.idTransacaoComDados.idLancamento

      const route = extratoContaRoutes.consultarDetalheLancamento
        .replace('{idLancamento}', idLancamento)

      cy.requestGlobal(
        'GET',
        Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
        route,
        {
          auth: { bearer: Cypress.env('authTokenCeat') }
        }
      ).then((response) => {

        cy.validarStatusCode(response, 200)

        cy.validarSchemaResposta(
          'ceat-conta-corrente-360-bff/extratoConta/getDetalheLancamento200.json',
          response.body
        )

        const data = response.body.data

        // validações essenciais
        expect(response.body.success).to.eq(true)
        expect(data).to.be.an('object')

        // contrato + integridade do dado chave
        expect(data.idLancamento).to.eq(idLancamento)

        // validações leves de sanidade
        expect(data.tipoLancamento).to.be.a('string')
        expect(data.estornos).to.be.an('array')
      })
    })

    it('CT02 - Consultar detalhe de lançamento com id inexistente - retorna 204', {
      jiraKey: 'SOCT-3745',
      tags: ['@regressivo-contaCorrente360'] }, () => {

      const route = extratoContaRoutes.consultarDetalheLancamento
        .replace('{idLancamento}', obterDetalhesLancamentoParams.idTransacaoSemDados.idLancamento)

      cy.requestGlobal(
        'GET',
        Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
        route,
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