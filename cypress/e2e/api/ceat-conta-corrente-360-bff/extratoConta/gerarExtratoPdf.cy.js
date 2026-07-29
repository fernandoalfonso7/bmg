// @testExecutionKey=SOCT-3619

import { extratoContaRoutes }
  from '../../../../routes/ceat-conta-corrente-360-bff/extratoConta.routes'

import { consultaExtratoLancamentosParams }
  from '../../../../support/data/ceat-conta-corrente-360-bff/extratoConta/consultaExtratoLancamentos.data'

describe('CEAT - Conta Corrente 360', () => {

  const documento =
  consultaExtratoLancamentosParams.documento

  function executarRequest(params, failOnStatusCode = false) {

    const rota = extratoContaRoutes.consultarExtratoPdfPorAgenciaConta
      .replace('{Agencia}', params.agencia)
      .replace('{Conta}', params.conta)

    const { agencia, conta, ...qs } = params

    return cy.requestGlobal(
      'GET',
      Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
      rota,
      {
        failOnStatusCode,
        qs,
        headers: {
          'x-api-documento': documento
        },
        auth: {
          bearer: Cypress.env('authTokenCeat')
        }
      }
    )
  }

  describe('Grupo: Extrato-Conta | Gerar PDF', () => {

    let queryParams

    before(() => {
      cy.gerarTokenCeat()
    })

    beforeEach(() => {
      Cypress.env('tipoTeste', 'api')
      Cypress.env('apiProjeto', 'ceat-conta-corrente-360-bff')
      Cypress.env('apiGrupo', 'extrato-pdf')
      queryParams = null
    })

    it('CT01 - [Extrato] - Extrato PDF - parâmetros obrigatórios - retorna 200',
      {
        jiraKey: 'SOCT-3861',
        tags: ['@regressivo-contaCorrente360','@smoke','@ceat-conta-corrente-360-bff']
      },
      () => {

        queryParams = {
          ...consultaExtratoLancamentosParams.apenasObrigatorios
        }

        executarRequest(queryParams)
          .then((response) => {

            cy.validarStatusCode(response, 200)

            cy.validarSchemaResposta(
              'ceat-conta-corrente-360-bff/extratoConta/getExtratoPdf200.json',
              response.body
            )

            cy.validarPdfBase64(response.body.data.pdfBase64)
          })
      })

    it('CT02 - [Extrato] - Extrato PDF - com filtro de débito - retorna 200',
      {
        jiraKey: 'SOCT-3862',
        tags: ['@regressivo-contaCorrente360','@smoke','@ceat-conta-corrente-360-bff']
      },
      () => {

        executarRequest({
          ...consultaExtratoLancamentosParams.apenasObrigatorios,
          ...consultaExtratoLancamentosParams.tipoDebito
        }).then((response) => {

          cy.validarStatusCode(response, 200)

          cy.validarSchemaResposta(
            'ceat-conta-corrente-360-bff/extratoConta/getExtratoPdf200.json',
            response.body
          )

          cy.validarPdfBase64(response.body.data.pdfBase64)
        })
      })

    it('CT03 - [Extrato] - Extrato PDF - com filtro de crédito - retorna 200',
      {
        jiraKey: 'SOCT-3863',
        tags: ['@regressivo-contaCorrente360','@smoke','@ceat-conta-corrente-360-bff']
      },
      () => {

        executarRequest({
          ...consultaExtratoLancamentosParams.apenasObrigatorios,
          ...consultaExtratoLancamentosParams.tipoCredito
        }).then((response) => {

          cy.validarStatusCode(response, 200)

          cy.validarSchemaResposta(
            'ceat-conta-corrente-360-bff/extratoConta/getExtratoPdf200.json',
            response.body
          )

          cy.validarPdfBase64(response.body.data.pdfBase64)
        })
      })

    it('CT04 - [Extrato] - Extrato PDF - com paginação válida - retorna 200',
      {
        jiraKey: 'SOCT-3864',
        tags: ['@regressivo-contaCorrente360','@smoke','@ceat-conta-corrente-360-bff']
      },
      () => {

        executarRequest({
          ...consultaExtratoLancamentosParams.apenasObrigatorios,
          ...consultaExtratoLancamentosParams.paginaNumeroUm
        }).then((response) => {

          cy.validarStatusCode(response, 200)

          cy.validarSchemaResposta(
            'ceat-conta-corrente-360-bff/extratoConta/getExtratoPdf200.json',
            response.body
          )

          cy.validarPdfBase64(response.body.data.pdfBase64)
        })
      })

    it('CT05 - [Extrato] - Extrato PDF - com tamanho válido - retorna 200',
      {
        jiraKey: 'SOCT-3865',
        tags: ['@regressivo-contaCorrente360','@smoke','@ceat-conta-corrente-360-bff']
      },
      () => {

        executarRequest({
          ...consultaExtratoLancamentosParams.apenasObrigatorios,
          ...consultaExtratoLancamentosParams.tamanhoUm
        }).then((response) => {

          cy.validarStatusCode(response, 200)

          cy.validarSchemaResposta(
            'ceat-conta-corrente-360-bff/extratoConta/getExtratoPdf200.json',
            response.body
          )

          cy.validarPdfBase64(response.body.data.pdfBase64)
        })
      })

    it('CT06 - [Extrato] - Extrato PDF - ordenação ascendente - retorna 200',
      {
        jiraKey: 'SOCT-3866',
        tags: ['@regressivo-contaCorrente360','@smoke','@ceat-conta-corrente-360-bff']
      },
      () => {

        executarRequest({
          ...consultaExtratoLancamentosParams.apenasObrigatorios,
          ...consultaExtratoLancamentosParams.ordenacaoAsc
        }).then((response) => {

          cy.validarStatusCode(response, 200)

          cy.validarSchemaResposta(
            'ceat-conta-corrente-360-bff/extratoConta/getExtratoPdf200.json',
            response.body
          )

          cy.validarPdfBase64(response.body.data.pdfBase64)
        })
      })

    it('CT07 - [Extrato] - Extrato PDF - ordenação descendente - retorna 200',
      {
        jiraKey: 'SOCT-3867',
        tags: ['@regressivo-contaCorrente360','@smoke','@ceat-conta-corrente-360-bff']
      },
      () => {

        executarRequest({
          ...consultaExtratoLancamentosParams.apenasObrigatorios,
          ...consultaExtratoLancamentosParams.ordenacaoDesc
        }).then((response) => {

          cy.validarStatusCode(response, 200)

          cy.validarSchemaResposta(
            'ceat-conta-corrente-360-bff/extratoConta/getExtratoPdf200.json',
            response.body
          )

          cy.validarPdfBase64(response.body.data.pdfBase64)
        })
      })

    it('CT08 - [Extrato] - Validações Extrato PDF - agencia = 0 - retorna 400',
      {
        jiraKey: 'SOCT-3868',
        tags: ['@regressivo-contaCorrente360']
      },
      () => {

        executarRequest(
          consultaExtratoLancamentosParams.agenciaZero,
          true
        ).then((response) => {

          cy.validarErro400Padrao(response, [
            {
              key: 'Agencia',
              messages: [
                'Agência é obrigatório',
                'Agência deve ser maior que zero'
              ]
            }
          ])

          cy.validarSchemaResposta(
            'ceat-conta-corrente-360-bff/extratoConta/erroPadrao400.json',
            response.body
          )
        })
      })

    it('CT09 - [Extrato] - Validações Extrato PDF - período inválido - retorna 400',
      {
        jiraKey: 'SOCT-3869',
        tags: ['@regressivo-contaCorrente360']
      },
      () => {

        executarRequest(
          consultaExtratoLancamentosParams.periodoInvalidoFormato,
          true
        ).then((response) => {

          cy.validarErro400Padrao(response, [
            { key: 'PeriodoInicial', messages: ['not valid'] },
            { key: 'PeriodoFinal', messages: ['not valid'] }
          ])

          cy.validarSchemaResposta(
            'ceat-conta-corrente-360-bff/extratoConta/erroPadrao400.json',
            response.body
          )
        })
      })

    it('CT10 - [Extrato] - Validações Extrato PDF - numero = 0 - retorna 400',
      {
        jiraKey: 'SOCT-3870',
        tags: ['@regressivo-contaCorrente360']
      },
      () => {

        executarRequest({
          ...consultaExtratoLancamentosParams.apenasObrigatorios,
          ...consultaExtratoLancamentosParams.numeroZero
        }, true).then((response) => {

          cy.validarErro400Padrao(response, [
            {
              key: 'Numero',
              messages: ['Numero deve ser maior que zero.']
            }
          ])

          cy.validarSchemaResposta(
            'ceat-conta-corrente-360-bff/extratoConta/erroPadrao400.json',
            response.body
          )
        })
      })

    it('CT11 - [Extrato] - Validações Extrato PDF - tamanho = 0 - retorna 400',
      {
        jiraKey: 'SOCT-3871',
        tags: ['@regressivo-contaCorrente360']
      },
      () => {

        executarRequest({
          ...consultaExtratoLancamentosParams.apenasObrigatorios,
          ...consultaExtratoLancamentosParams.tamanhoZero
        }, true).then((response) => {

          cy.validarErro400Padrao(response, [
            {
              key: 'Tamanho',
              messages: ['Tamanho da página deve ser maior que zero.']
            }
          ])

          cy.validarSchemaResposta(
            'ceat-conta-corrente-360-bff/extratoConta/erroPadrao400.json',
            response.body
          )
        })
      })

    it('CT12 - [Extrato] - Validações Extrato PDF - tamanho acima do limite - retorna 400',
      {
        jiraKey: 'SOCT-3872',
        tags: ['@regressivo-contaCorrente360']
      },
      () => {

        executarRequest({
          ...consultaExtratoLancamentosParams.apenasObrigatorios,
          ...consultaExtratoLancamentosParams.tamanhoAcimaLimite
        }, true).then((response) => {

          cy.validarErro400Padrao(response, [
            {
              key: 'Tamanho',
              messages: ['O tamanho máximo da pagina é 50.']
            }
          ])

          cy.validarSchemaResposta(
            'ceat-conta-corrente-360-bff/extratoConta/erroPadrao400.json',
            response.body
          )
        })
      })

    it('CT13 - [Extrato] - Validações Extrato PDF - conta inexistente - retorna 204',
      {
        jiraKey: 'SOCT-3873',
        tags: ['@regressivo-contaCorrente360']
      },
      () => {

        executarRequest(
          consultaExtratoLancamentosParams.contaInexistente,
          true
        ).then((response) => {

          cy.validarStatusCode(response, 204)

          expect(
            response.body,
            'Response não deve possuir conteúdo para status 204'
          ).to.be.empty
        })
      })

  })
})