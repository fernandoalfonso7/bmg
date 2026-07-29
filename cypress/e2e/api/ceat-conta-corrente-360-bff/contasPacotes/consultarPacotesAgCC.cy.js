// @testExecutionKey=SOCT-3619

import { contasPacotesRoutes }
  from '../../../../routes/ceat-conta-corrente-360-bff/contasPacotes.routes'

import { contasConsultarPacotesParams }
  from '../../../../support/data/ceat-conta-corrente-360-bff/contasPacotes/contasConsultarPacotes.data'

describe('CEAT - Conta Corrente 360', () => {

  describe('Grupo: Contas-Pacotes | Consultar', () => {

    let queryParams

    before(() => {
      cy.gerarTokenCeat()
    })

    beforeEach(() => {
      Cypress.env('tipoTeste', 'api')
      Cypress.env('apiProjeto', 'ceat-conta-corrente-360-bff')
      Cypress.env('apiGrupo', 'contas-pacotes')
      queryParams = null
    })

    it('CT01 - Consultar pacotes com agência e conta válidas - retorna sucesso 200',
      { jiraKey: 'SOCT-3734', tags: ['@regressivo-contaCorrente360', '@smoke', '@ceat-conta-corrente-360-bff'] },
      () => {

        queryParams = { ...contasConsultarPacotesParams.validos }

        cy.log(`CT01 - Parâmetros usados | agencia=${queryParams.agencia} | conta=${queryParams.conta}`)

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
          contasPacotesRoutes.consultarPacotes,
          {
            qs: queryParams,
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.validarStatusCode(response, 200)

          cy.validarSchemaResposta(
          'ceat-conta-corrente-360-bff/contas-pacotes/getConsultarPacotes200.json',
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


    it('CT02 - Consultar pacotes com agência e conta não localizadas - retorna erro 204',
      { jiraKey: 'SOCT-3735', tags: ['@regressivo-contaCorrente360'] },
      () => {

        queryParams = { ...contasConsultarPacotesParams.agenciaEContaNaoLocalizadas }

        cy.log(
          `CT02 - Parâmetros usados | agencia=${queryParams.agencia} | conta=${queryParams.conta}`
        )

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
          contasPacotesRoutes.consultarPacotes,
          {
            qs: queryParams,
            auth: { bearer: Cypress.env('authTokenCeat') },
            failOnStatusCode: false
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


    it('CT03 - Consultar pacotes sem informar agência e conta - retorna erro 400',
      { jiraKey: 'SOCT-3736', tags: ['@regressivo-contaCorrente360'] },
      () => {

        queryParams = { ...contasConsultarPacotesParams.agenciaEContaInvalidas }

        cy.log(`CT03 - Parâmetros usados | agencia=${queryParams.agencia} | conta=${queryParams.conta}`)

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
          contasPacotesRoutes.consultarPacotes,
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

    it('CT04 - Consultar pacotes com agência informada e conta não informada - retorna erro 400',
      { jiraKey: 'SOCT-3737', tags: ['@regressivo-contaCorrente360'] },
      () => {

        queryParams = { ...contasConsultarPacotesParams.somenteContaInvalida }

        cy.log(`CT04 - Parâmetros usados | agencia=${queryParams.agencia} | conta=${queryParams.conta}`)

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
          contasPacotesRoutes.consultarPacotes,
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

    it('CT05 - Consultar pacotes com agência nao informada e conta informada - retorna erro 400',
      { jiraKey: 'SOCT-3738', tags: ['@regressivo-contaCorrente360'] },
      () => {

        queryParams = { ...contasConsultarPacotesParams.somenteAgenciaInvalida }

        cy.log(`CT05 - Parâmetros usados | agencia=${queryParams.agencia} | conta=${queryParams.conta}`)

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
          contasPacotesRoutes.consultarPacotes,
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