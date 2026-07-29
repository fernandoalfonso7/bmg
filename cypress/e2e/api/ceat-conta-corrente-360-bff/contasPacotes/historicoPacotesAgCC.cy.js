// @testExecutionKey=SOCT-3619

import { contasPacotesRoutes }
  from '../../../../routes/ceat-conta-corrente-360-bff/contasPacotes.routes'

import { contasPacotesHistoricoParams }
  from '../../../../support/data/ceat-conta-corrente-360-bff/contasPacotes/contasHistoricoPacotes.data'

describe('CEAT - Conta Corrente 360', () => {

  describe('Grupo: Contas-Pacotes | Histórico', () => {

    let queryParams

    before(() => {
      cy.gerarTokenCeat()
    })

    beforeEach(() => {
      Cypress.env('tipoTeste', 'api')
      Cypress.env('apiProjeto', 'ceat-conta-corrente-360-bff')
      Cypress.env('apiGrupo', 'contas-pacotes-historico')
      queryParams = null
    })

    it('CT01 - Consultar histórico de pacotes com agência e conta válidas - retorna sucesso 200',
      { jiraKey: 'SOCT-3739', tags: ['@regressivo-contaCorrente360', '@smoke', '@ceat-conta-corrente-360-bff'] },
      () => {

        queryParams = { ...contasPacotesHistoricoParams.validos }

        cy.log(
          `CT01 - Parâmetros usados | agencia=${queryParams.agencia} | conta=${queryParams.conta}`
        )

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
          contasPacotesRoutes.consultarHistoricoPacotes,
          {
            qs: queryParams,
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.validarStatusCode(response, 200)

          cy.validarSchemaResposta(
            'ceat-conta-corrente-360-bff/contas-pacotes/getHistoricoPacotes200.json',
            response.body
          )

          expect(response.body.success).to.eq(true)
          expect(response.body.code).to.eq(200)

          const data = response.body.data

          expect(data).to.be.an('array')
          expect(data.length).to.be.greaterThan(0)

          data.forEach((item) => {
            expect(item.id).to.be.a('number')
            expect(item.agencia).to.eq(Number(queryParams.agencia))
            expect(item.conta).to.eq(Number(queryParams.conta))

            expect(item.pacote).to.be.a('number')
            expect(item.descricaoPacote).to.be.a('string')
            expect(item.valorPacote).to.be.a('number')

            expect(item.pacoteAnterior).to.be.a('number')
            expect(item.alteracao).to.be.a('string')
            expect(item.usuario).to.be.a('string')

            expect(item.sistemaOrigem).to.be.a('number')
            expect(item.isencaoInicial).to.be.oneOf(['S', 'N'])
            expect(item.fimIsencao).to.be.a('string')
            expect(item.idChave).to.be.a('string')
            expect(item.percentualTarifa).to.be.a('number')
          })
        })
      }
    )

    it('CT02 - Consultar histórico de pacotes com agência e conta não localizadas - retorna erro 404',
      { jiraKey: 'SOCT-3740', tags: ['@regressivo-contaCorrente360'] },
      () => {

        queryParams = { ...contasPacotesHistoricoParams.agenciaEContaNaoLocalizadas }

        cy.log(
          `CT02 - Parâmetros usados | agencia=${queryParams.agencia} | conta=${queryParams.conta}`
        )

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
          contasPacotesRoutes.consultarHistoricoPacotes,
          {
            qs: queryParams,
            auth: { bearer: Cypress.env('authTokenCeat') },
            failOnStatusCode: false
          }
        ).then((response) => {

          cy.validarStatusCode(response, 404)

          cy.validarSchemaResposta(
            'ceat-conta-corrente-360-bff/contas-pacotes/getErro404.json',
            response.body
          )

          expect(response.body.success).to.eq(false)
          expect(response.body.code).to.eq(404)
          expect(response.body.data).to.eq(null)

          expect(response.body.notifications).to.be.an('array')
          expect(response.body.notifications.length).to.be.greaterThan(0)

          const notificacao = response.body.notifications[0]

          expect(notificacao.key).to.eq('NotFound')
          expect(notificacao.messages[0])
            .to.eq(
              'Os dados estão temporariamente indisponíveis. Informe ao cliente e tente novamente mais tarde.'
            )
        })
      }
    )

    it('CT03 - Consultar histórico de pacotes sem informar agência e conta - retorna erro 400',
      { jiraKey: 'SOCT-3741', tags: ['@regressivo-contaCorrente360'] },
      () => {

        queryParams = { ...contasPacotesHistoricoParams.agenciaEContaInvalidas }

        cy.log(
          `CT03 - Parâmetros usados | agencia=${queryParams.agencia} | conta=${queryParams.conta}`
        )

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
          contasPacotesRoutes.consultarHistoricoPacotes,
          {
            qs: queryParams,
            auth: { bearer: Cypress.env('authTokenCeat') },
            failOnStatusCode: false
          }
        ).then((response) => {

          cy.validarStatusCode(response, 400)

          cy.validarSchemaResposta(
            'ceat-conta-corrente-360-bff/contas-pacotes/getErro400.json',
            response.body
          )

          cy.validarErro400Padrao(response, [
            { key: 'Agencia', message: 'Agência inválida' },
            { key: 'Conta', message: 'Conta inválida' }
          ])
        })
      }
    )

    it('CT04 - Consultar histórico de pacotes com agência informada e conta não informada - retorna erro 400',
      { jiraKey: 'SOCT-3742', tags: ['@regressivo-contaCorrente360'] },
      () => {

        queryParams = { ...contasPacotesHistoricoParams.somenteContaInvalida }

        cy.log(
          `CT04 - Parâmetros usados | agencia=${queryParams.agencia} | conta=${queryParams.conta}`
        )

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
          contasPacotesRoutes.consultarHistoricoPacotes,
          {
            qs: queryParams,
            auth: { bearer: Cypress.env('authTokenCeat') },
            failOnStatusCode: false
          }
        ).then((response) => {

          cy.validarStatusCode(response, 400)

          cy.validarSchemaResposta(
            'ceat-conta-corrente-360-bff/contas-pacotes/getErro400.json',
            response.body
          )

          cy.validarErro400Padrao(response, [
            { key: 'Conta', message: 'Conta inválida' }
          ])
        })
      }
    )

    it('CT05 - Consultar histórico de pacotes com agência não informada e conta informada - retorna erro 400',
      { jiraKey: 'SOCT-3743', tags: ['@regressivo-contaCorrente360'] },
      () => {

        queryParams = { ...contasPacotesHistoricoParams.somenteAgenciaInvalida }

        cy.log(
          `CT05 - Parâmetros usados | agencia=${queryParams.agencia} | conta=${queryParams.conta}`
        )

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
          contasPacotesRoutes.consultarHistoricoPacotes,
          {
            qs: queryParams,
            auth: { bearer: Cypress.env('authTokenCeat') },
            failOnStatusCode: false
          }
        ).then((response) => {

          cy.validarStatusCode(response, 400)

          cy.validarSchemaResposta(
            'ceat-conta-corrente-360-bff/contas-pacotes/getErro400.json',
            response.body
          )

          cy.validarErro400Padrao(response, [
            { key: 'Agencia', message: 'Agência inválida' }
          ])
        })
      }
    )
  })
})