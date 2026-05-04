// @testExecutionKey=SOCT-3619

import { contasPacotesRoutes }
  from '../../../../routes/projetoContaCorrente360/contasPacotes.routes'

import { contasConsultarPacotesParams }
  from '../../../../support/data/projetoContaCorrente360/contasPacotes/contasConsultarPacotes.data'

describe('CEAT - Conta Corrente 360', () => {

  describe('Grupo: Contas-Pacotes | Consultar', () => {

    let queryParams

    before(() => {
      cy.gerarTokenCeat()
    })

    beforeEach(() => {
      Cypress.env('tipoTeste', 'api')
      Cypress.env('apiProjeto', 'projetoContaCorrente360')
      Cypress.env('apiGrupo', 'contas-pacotes')
      queryParams = null
    })

    it('CT01 - Consultar pacotes com agência e conta válidas - retorna sucesso 200',
      { jiraKey: 'SOCT-3734', tags: ['@api', '@ceat', '@contas', '@smoke'] },
      () => {

        queryParams = { ...contasConsultarPacotesParams.validos }

        cy.log(`CT01 - Parâmetros usados | agencia=${queryParams.agencia} | conta=${queryParams.conta}`)

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat.projetoContaCorrente360,
          contasPacotesRoutes.consultarPacotes,
          {
            qs: queryParams,
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.validarStatusCode(response, 200)

          cy.validarSchemaResposta(
          'projetoContaCorrente360/contas-pacotes/getConsultarPacotes200.json',
          response.body
          )

          expect(response.body.success).to.eq(true)
          expect(response.body.code).to.eq(200)

          const data = response.body.data

          expect(data.agencia).to.eq(Number(queryParams.agencia))
          expect(data.conta).to.eq(Number(queryParams.conta))

          expect(data.idPacote).to.be.a('number')
          expect(data.descricao).to.be.a('string')
          expect(data.listaTarifas).to.be.an('array')
          expect(data.listaTarifas.length).to.be.greaterThan(0)
        })
      }
    )


    it('CT02 - Consultar pacotes com agência e conta não localizadas - retorna erro 404',
      { jiraKey: 'SOCT-3735', tags: ['@api', '@ceat', '@contas'] },
      () => {

        queryParams = { ...contasConsultarPacotesParams.agenciaEContaNaoLocalizadas }

        cy.log(
          `CT02 - Parâmetros usados | agencia=${queryParams.agencia} | conta=${queryParams.conta}`
        )

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat.projetoContaCorrente360,
          contasPacotesRoutes.consultarPacotes,
          {
            qs: queryParams,
            auth: { bearer: Cypress.env('authTokenCeat') },
            failOnStatusCode: false
          }
        ).then((response) => {

          cy.validarStatusCode(response, 404)

          cy.validarSchemaResposta(
          'projetoContaCorrente360/contas-pacotes/getErro404.json',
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
            .to.eq('Os dados estão temporariamente indisponíveis. Informe ao cliente e tente novamente mais tarde.')
        })
      }
    )


    it('CT03 - Consultar pacotes sem informar agência e conta - retorna erro 400',
      { jiraKey: 'SOCT-3736', tags: ['@api', '@ceat', '@contas'] },
      () => {

        queryParams = { ...contasConsultarPacotesParams.agenciaEContaInvalidas }

        cy.log(`CT03 - Parâmetros usados | agencia=${queryParams.agencia} | conta=${queryParams.conta}`)

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat.projetoContaCorrente360,
          contasPacotesRoutes.consultarPacotes,
          {
            qs: queryParams,
            auth: { bearer: Cypress.env('authTokenCeat') },
            failOnStatusCode: false
          }
        ).then((response) => {

          cy.validarStatusCode(response, 400)

          cy.validarSchemaResposta(
          'projetoContaCorrente360/contas-pacotes/getErro400.json',
          response.body
          )

          cy.validarErro400Padrao(response, [
            { key: 'Agencia', message: 'Agência inválida' },
            { key: 'Conta', message: 'Conta inválida' }
          ])
        })
      }
    )

    it('CT04 - Consultar pacotes com agência informada e conta não informada - retorna erro 400',
      { jiraKey: 'SOCT-3736', tags: ['@api', '@ceat', '@contas'] },
      () => {

        queryParams = { ...contasConsultarPacotesParams.somenteContaInvalida }

        cy.log(`CT04 - Parâmetros usados | agencia=${queryParams.agencia} | conta=${queryParams.conta}`)

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat.projetoContaCorrente360,
          contasPacotesRoutes.consultarPacotes,
          {
            qs: queryParams,
            auth: { bearer: Cypress.env('authTokenCeat') },
            failOnStatusCode: false
          }
        ).then((response) => {

          cy.validarStatusCode(response, 400)

          cy.validarSchemaResposta(
          'projetoContaCorrente360/contas-pacotes/getErro400.json',
          response.body
          )

          cy.validarErro400Padrao(response, [
            { key: 'Conta', message: 'Conta inválida' }
          ])
        })
      }
    )

    it('CT05 - Consultar pacotes com agência nao informada e conta informada - retorna erro 400',
      { jiraKey: 'SOCT-3738', tags: ['@api', '@ceat', '@contas'] },
      () => {

        queryParams = { ...contasConsultarPacotesParams.somenteAgenciaInvalida }

        cy.log(`CT05 - Parâmetros usados | agencia=${queryParams.agencia} | conta=${queryParams.conta}`)

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat.projetoContaCorrente360,
          contasPacotesRoutes.consultarPacotes,
          {
            qs: queryParams,
            auth: { bearer: Cypress.env('authTokenCeat') },
            failOnStatusCode: false
          }
        ).then((response) => {

          cy.validarStatusCode(response, 400)

          cy.validarSchemaResposta(
          'projetoContaCorrente360/contas-pacotes/getErro400.json',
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