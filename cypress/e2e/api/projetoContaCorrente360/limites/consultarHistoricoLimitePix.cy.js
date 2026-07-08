// @testExecutionKey=SOCT-3619

import { limitesRoutes }
  from '../../../../routes/projetoContaCorrente360/limites.routes'

import { historicoLimitePixParams }
  from '../../../../support/data/projetoContaCorrente360/limites/historicoLimitePix.data'

describe('CEAT - Conta Corrente 360', () => {

  context('Grupo: historicoLimitePix', () => {

    before(() => {
      cy.gerarTokenCeat()
    })

    beforeEach(() => {
      Cypress.env('tipoTeste', 'api')
      Cypress.env('apiProjeto', 'projetoContaCorrente360')
      Cypress.env('apiGrupo', 'historicoLimitePix')
    })

    it('CT001 - Histórico Pix - Consulta com todos os parâmetros válidos - Retorno 200',
      {
        jiraKey: 'SOCT-4441',
        tags: ['@api', '@ceat', '@contaCorrente360', '@limites', '@historicoLimitePix', '@smoke']
      },
      () => {

        const params = historicoLimitePixParams.cenarioValidoComDados

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat.projetoContaCorrente360,
          limitesRoutes.consultarHistoricoLimitePix,
          {
            headers: {
              Inscricao: params.inscricao
            },
            qs: {
              'tipo-limite': params.tipoLimite,
              'numero-conta': params.numeroConta,
              agencia: params.agencia,
              'data-inicio': params.dataInicio,
              'data-fim': params.dataFim,
              'tamanho-pagina': params.tamanhoPagina,
              'numero-pagina': params.numeroPagina
            },
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.validarStatusCode(response, 200)

          cy.validarSchemaResposta(
            'projetoContaCorrente360/limites/getHistoricoLimitePix200.json',
            response.body
          )

          cy.validarHistoricoLimitePix200(response)
        })
      }
    )

    it('CT002 - Histórico Pix - Consulta apenas com inscrição válida - Retorno 200',
      {
        jiraKey: 'SOCT-4442',
        tags: ['@api', '@ceat', '@contaCorrente360', '@limites', '@historicoLimitePix']
      },
      () => {

        const params = historicoLimitePixParams.cenarioSomenteInscricao

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat.projetoContaCorrente360,
          limitesRoutes.consultarHistoricoLimitePix,
          {
            headers: {
              Inscricao: params.inscricao
            },
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.validarStatusCode(response, 200)

          cy.validarSchemaResposta(
            'projetoContaCorrente360/limites/getHistoricoLimitePix200.json',
            response.body
          )

          cy.validarHistoricoLimitePix200(response)
        })
      }
    )

    it('CT003 - Histórico Pix - Consulta com tipo-limite ClientGlobal - Retorno 200',
      {
        jiraKey: 'SOCT-4443',
        tags: ['@api', '@ceat', '@contaCorrente360', '@limites', '@historicoLimitePix']
      },
      () => {

        const params = historicoLimitePixParams.cenarioClientGlobal

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat.projetoContaCorrente360,
          limitesRoutes.consultarHistoricoLimitePix,
          {
            headers: {
              Inscricao: params.inscricao
            },
            qs: {
              'tipo-limite': params.tipoLimite,
              'numero-conta': params.numeroConta,
              agencia: params.agencia
            },
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.validarStatusCode(response, 200)

          cy.validarSchemaResposta(
            'projetoContaCorrente360/limites/getHistoricoLimitePix200.json',
            response.body
          )

          cy.validarHistoricoLimitePix200(response)
        })
      }
    )

    it('CT004 - Histórico Pix - Consulta com tipo-limite ClientFavored - Retorno 200',
      {
        jiraKey: 'SOCT-4448',
        tags: ['@api', '@ceat', '@contaCorrente360', '@limites', '@historicoLimitePix']
      },
      () => {

        const params = historicoLimitePixParams.cenarioClientFavored

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat.projetoContaCorrente360,
          limitesRoutes.consultarHistoricoLimitePix,
          {
            headers: {
              Inscricao: params.inscricao
            },
            qs: {
              'tipo-limite': params.tipoLimite,
              'numero-conta': params.numeroConta,
              agencia: params.agencia
            },
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.validarStatusCode(response, 200)

          cy.validarSchemaResposta(
            'projetoContaCorrente360/limites/getHistoricoLimitePix200.json',
            response.body
          )

          cy.validarHistoricoLimitePix200(response)
        })
      }
    )

    it('CT005 - Histórico Pix - Consulta com limite de tamanho-paginação - Retorno 200',
      {
        jiraKey: 'SOCT-4449',
        tags: ['@api', '@ceat', '@contaCorrente360', '@limites', '@historicoLimitePix']
      },
      () => {

        const params = historicoLimitePixParams.cenarioPaginacaoMaxima

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat.projetoContaCorrente360,
          limitesRoutes.consultarHistoricoLimitePix,
          {
            headers: {
              Inscricao: params.inscricao
            },
            qs: {
              'numero-conta': params.numeroConta,
              agencia: params.agencia,
              'tamanho-pagina': params.tamanhoPagina,
              'numero-pagina': params.numeroPagina
            },
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.validarStatusCode(response, 200)

          cy.validarSchemaResposta(
            'projetoContaCorrente360/limites/getHistoricoLimitePix200.json',
            response.body
          )

          cy.validarHistoricoLimitePix200(response)
        })
      }
    )

    it('CT006 - Histórico Pix - Consulta com inscrição válida sem histórico - Retorno 204',
      {
        jiraKey: 'SOCT-4450',
        tags: ['@api', '@ceat', '@contaCorrente360', '@limites', '@historicoLimitePix']
      },
      () => {

        const params = historicoLimitePixParams.cenarioSemHistorico

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat.projetoContaCorrente360,
          limitesRoutes.consultarHistoricoLimitePix,
          {
            headers: {
              Inscricao: params.inscricao
            },
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.validarStatusCode(response, 204)

          cy.validarSchemaResposta(
            null,
            response.body,
            response.status
          )
        })
      }
    )

    it('CT007 - Histórico Pix - Consulta com inscrição válida e conta inexistente - Retorno 204',
      {
        jiraKey: 'SOCT-4451',
        tags: ['@api', '@ceat', '@contaCorrente360', '@limites', '@historicoLimitePix']
      },
      () => {

        const params = historicoLimitePixParams.cenarioContaInexistente

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat.projetoContaCorrente360,
          limitesRoutes.consultarHistoricoLimitePix,
          {
            headers: {
              Inscricao: params.inscricao
            },
            qs: {
              'numero-conta': params.numeroConta,
              agencia: params.agencia
            },
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.validarStatusCode(response, 204)

          cy.validarSchemaResposta(
            null,
            response.body,
            response.status
          )
        })
      }
    )

    it('CT008 - Histórico Pix - Consulta com inscrição válida e agência inexistente - Retorno 204',
      {
        jiraKey: 'SOCT-4452',
        tags: ['@api', '@ceat', '@contaCorrente360', '@limites', '@historicoLimitePix']
      },
      () => {

        const params = historicoLimitePixParams.cenarioAgenciaInexistente

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat.projetoContaCorrente360,
          limitesRoutes.consultarHistoricoLimitePix,
          {
            headers: {
              Inscricao: params.inscricao
            },
            qs: {
              'numero-conta': params.numeroConta,
              agencia: params.agencia
            },
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.validarStatusCode(response, 204)

          cy.validarSchemaResposta(
            null,
            response.body,
            response.status
          )
        })
      }
    )

    it('CT009 - Histórico Pix - Consulta com tipo sem dados - Retorno 204',
      {
        jiraKey: 'SOCT-4453',
        tags: ['@api', '@ceat', '@contaCorrente360', '@limites', '@historicoLimitePix']
      },
      () => {

        const params = historicoLimitePixParams.cenarioTipoSemDados

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat.projetoContaCorrente360,
          limitesRoutes.consultarHistoricoLimitePix,
          {
            headers: {
              Inscricao: params.inscricao
            },
            qs: {
              'tipo-limite': params.tipoLimite,
              'numero-conta': params.numeroConta,
              agencia: params.agencia
            },
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.validarStatusCode(response, 204)

          cy.validarSchemaResposta(
            null,
            response.body,
            response.status
          )
        })
      }
    )

    it('CT010 - Histórico Pix - Consulta com filtro de período sem dados - Retorno 204',
      {
        jiraKey: 'SOCT-4454',
        tags: ['@api', '@ceat', '@contaCorrente360', '@limites', '@historicoLimitePix']
      },
      () => {

        const params = historicoLimitePixParams.cenarioPeriodoSemDados

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat.projetoContaCorrente360,
          limitesRoutes.consultarHistoricoLimitePix,
          {
            headers: {
              Inscricao: params.inscricao
            },
            qs: {
              'data-inicio': params.dataInicio,
              'data-fim': params.dataFim
            },
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.validarStatusCode(response, 204)

          cy.validarSchemaResposta(
            null,
            response.body,
            response.status
          )
        })
      }
    )

    it('CT011 - Histórico Pix - Consulta com número fora do range de dados - Retorno 204',
      {
        jiraKey: 'SOCT-4455',
        tags: ['@api', '@ceat', '@contaCorrente360', '@limites', '@historicoLimitePix']
      },
      () => {

        const params = historicoLimitePixParams.cenarioPaginaSemDados

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat.projetoContaCorrente360,
          limitesRoutes.consultarHistoricoLimitePix,
          {
            headers: {
              Inscricao: params.inscricao
            },
            qs: {
              'tamanho-pagina': params.tamanhoPagina,
              'numero-pagina': params.numeroPagina
            },
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.validarStatusCode(response, 204)

          cy.validarSchemaResposta(
            null,
            response.body,
            response.status
          )
        })
      }
    )


    it('CT012 - Histórico Pix - Consulta com inscrição inválida (formato CPF) - Retorno 400',
      {
        jiraKey: 'SOCT-4456',
        tags: ['@api', '@ceat', '@contaCorrente360', '@limites', '@historicoLimitePix']
      },
      () => {

        const params = historicoLimitePixParams.cenarioCpfInvalido

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat.projetoContaCorrente360,
          limitesRoutes.consultarHistoricoLimitePix,
          {
            failOnStatusCode: false,
            headers: {
              Inscricao: params.inscricao
            },
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.validarStatusCode(response, 400)

          cy.validarSchemaResposta(
            'projetoContaCorrente360/limites/getHistoricoLimitePix400.json',
            response.body
          )

          cy.validarErro400Padrao(response, [
            {
              key: 'inscricao',
              messages: ['CPF invalido.']
            }
          ])
        })
      }
    )

    it('CT013 - Histórico Pix - Consulta com tamanho-página e número-página igual a zero - Retorno 400',
      {
        jiraKey: 'SOCT-4457',
        tags: ['@api', '@ceat', '@contaCorrente360', '@limites', '@historicoLimitePix']
      },
      () => {

        const params = historicoLimitePixParams.cenarioPaginacaoInvalida

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat.projetoContaCorrente360,
          limitesRoutes.consultarHistoricoLimitePix,
          {
            failOnStatusCode: false,
            headers: {
              Inscricao: params.inscricao
            },
            qs: {
              'tamanho-pagina': params.tamanhoPagina,
              'numero-pagina': params.numeroPagina
            },
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.validarStatusCode(response, 400)

          cy.validarSchemaResposta(
            'projetoContaCorrente360/limites/getHistoricoLimitePix400.json',
            response.body
          )

          cy.validarErro400Padrao(response, [
            {
              key: 'numeroPagina',
              messages: ['numero-pagina deve ser maior ou igual a 1']
            },
                        {
              key: 'tamanhoPagina',
              messages: ['tamanho-pagina deve ser maior ou igual a 1']
            }
          ])
        })
      }
    )

    it('CT014 - Histórico Pix - Consulta com formato inválido de data-início e data-fim - Retorno 400',
      {
        jiraKey: 'SOCT-4458',
        tags: ['@api', '@ceat', '@contaCorrente360', '@limites', '@historicoLimitePix']
      },
      () => {

        const params = historicoLimitePixParams.cenarioDataFormatoInvalido

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat.projetoContaCorrente360,
          limitesRoutes.consultarHistoricoLimitePix,
          {
            failOnStatusCode: false,
            headers: {
              Inscricao: params.inscricao
            },
            qs: {
              'data-inicio': params.dataInicio,
              'data-fim': params.dataFim
            },
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.validarStatusCode(response, 400)

          cy.validarSchemaResposta(
            'projetoContaCorrente360/limites/getHistoricoLimitePix400.json',
            response.body
          )

          cy.validarErro400Padrao(response, [
            {
              key: 'data-fim',
              messages: ['The value \'ABC\' is not valid for DataFim.']
            }
          ])
        })
      }
    )

    it('CT015 - Histórico Pix - Consulta com tipo-limite inválido - Retorno 400',
      {
        jiraKey: 'SOCT-4459',
        tags: ['@api', '@ceat', '@contaCorrente360', '@limites', '@historicoLimitePix']
      },
      () => {

        const params = historicoLimitePixParams.cenarioTipoLimiteInvalido

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat.projetoContaCorrente360,
          limitesRoutes.consultarHistoricoLimitePix,
          {
            failOnStatusCode: false,
            headers: {
              Inscricao: params.inscricao
            },
            qs: {
              'tipo-limite': params.tipoLimite
            },
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.validarStatusCode(response, 400)

          cy.validarSchemaResposta(
            'projetoContaCorrente360/limites/getHistoricoLimitePix400.json',
            response.body
          )

          cy.validarErro400Padrao(response, [
            {
              key: 'tipo-limite',
              messages: ['The value \'TipoInvalido\' is not valid for TipoLimite.']
            }
          ])
        })
      }
    )

    it('CT016 - Histórico Pix - Consulta com data-início maior que data-fim - Retorno 400',
      {
        jiraKey: 'SOCT-4841',
        tags: ['@api', '@ceat', '@contaCorrente360', '@limites', '@historicoLimitePix']
      },
      () => {

        const params = historicoLimitePixParams.cenarioPeriodoInvalido

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat.projetoContaCorrente360,
          limitesRoutes.consultarHistoricoLimitePix,
          {
            failOnStatusCode: false,
            headers: {
              Inscricao: params.inscricao
            },
            qs: {
              'data-inicio': params.dataInicio,
              'data-fim': params.dataFim
            },
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.validarStatusCode(response, 400)

          cy.validarSchemaResposta(
            'projetoContaCorrente360/limites/getHistoricoLimitePix400.json',
            response.body
          )

          cy.validarErro400Padrao(response, [
            {
              key: 'DataInicio',
              messages: ['data-inicio deve ser menor ou igual a data-fim']
            }
          ])
        })
      }
    )


  })
})