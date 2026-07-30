// @testExecutionKey=SOCT-3619

import { favorecidosRoutes }
  from '../../../../routes/ceat-conta-corrente-360-bff/favorecidos.routes'

import { favorecidosConsultaData as data }
  from '../../../../support/data/ceat-conta-corrente-360-bff/favorecidos/favorecidosConsulta.data'

describe('CEAT - Conta Corrente 360', () => {
  context('Grupo: favorecidos', () => {

    before(() => {
      cy.gerarTokenCeat()
    })

    beforeEach(() => {
      Cypress.env('tipoTeste', 'api')
      Cypress.env('apiProjeto', 'ceat-conta-corrente-360-bff')
      Cypress.env('apiGrupo', 'favorecidos')
    })

    it('CT001 - consulta com sucesso - retorna 200',
      {
        jiraKey: 'SOCT-4155',
        tags: ['@regressivo-contaCorrente360', '@smoke', '@ceat-conta-corrente-360-bff']
      },
      () => {
        const params = data.consultaSucesso
        const route = favorecidosRoutes.consulta
          .replace('{agencia}', params.path.agencia)
          .replace('{conta}', params.path.conta)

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
            'ceat-conta-corrente-360-bff/favorecidos/getFavorecidos200.json',
            response.body
          )
          expect(response.body.success).to.eq(true)
          expect(response.body.code).to.eq(200)
        })
      }
    )

    it('CT002 - agencia invalida - retorna 422',
      {
        jiraKey: 'SOCT-4156',
        tags: ['@regressivo-contaCorrente360']
      },
      () => {
        const params = data.agenciaInvalida
        const route = favorecidosRoutes.consulta
          .replace('{agencia}', params.path.agencia)
          .replace('{conta}', params.path.conta)

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
          route,
          {
            failOnStatusCode: false,
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {
          cy.validarStatusCode(response, 422)
          cy.validarSchemaResposta(
            'ceat-conta-corrente-360-bff/favorecidos/getFavorecidos422.json',
            response.body
          )
          cy.validarErro422Padrao(response, [
            {
              key: 'erro',
              messages: ['Nenhum conta encontrada com os dados informados.']
            }
          ])
        })
      }
    )

    it('CT003 - conta invalida - retorna 422',
      {
        jiraKey: 'SOCT-4157',
        tags: ['@regressivo-contaCorrente360']
      },
      () => {
        const params = data.contaInvalida
        const route = favorecidosRoutes.consulta
          .replace('{agencia}', params.path.agencia)
          .replace('{conta}', params.path.conta)

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
          route,
          {
            failOnStatusCode: false,
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {
          cy.validarStatusCode(response, 422)
          cy.validarSchemaResposta(
            'ceat-conta-corrente-360-bff/favorecidos/getFavorecidos422.json',
            response.body
          )
          cy.validarErro422Padrao(response, [
            {
              key: 'erro',
              messages: ['Nenhum conta encontrada com os dados informados.']
            }
          ])
        })
      }
    )

    it('CT004 - agencia e conta invalidas - retorna 422',
      {
        jiraKey: 'SOCT-4158',
        tags: ['@regressivo-contaCorrente360']
      },
      () => {
        const params = data.agenciaContaInvalidas
        const route = favorecidosRoutes.consulta
          .replace('{agencia}', params.path.agencia)
          .replace('{conta}', params.path.conta)

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
          route,
          {
            failOnStatusCode: false,
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {
          cy.validarStatusCode(response, 422)
          cy.validarSchemaResposta(
            'ceat-conta-corrente-360-bff/favorecidos/getFavorecidos422.json',
            response.body
          )
          cy.validarErro422Padrao(response, [
            {
              key: 'erro',
              messages: ['Nenhum conta encontrada com os dados informados.']
            }
          ])
        })
      }
    )

    it('CT005 - agencia zero - retorna 400',
      {
        jiraKey: 'SOCT-4159',
        tags: ['@regressivo-contaCorrente360']
      },
      () => {
        const params = data.agenciaZero
        const route = favorecidosRoutes.consulta
          .replace('{agencia}', params.path.agencia)
          .replace('{conta}', params.path.conta)

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
          route,
          {
            failOnStatusCode: false,
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {
          cy.validarStatusCode(response, 400)
          cy.validarSchemaResposta(
            'ceat-conta-corrente-360-bff/favorecidos/getFavorecidos400.json',
            response.body
          )
          cy.validarErro400Padrao(response, [
            {
              key: 'Agencia',
              messages: ['O campo Agencia deve ser maior que zero.']
            }
          ])
        })
      }
    )

    it('CT006 - conta zero - retorna 400',
      {
        jiraKey: 'SOCT-4160',
        tags: ['@regressivo-contaCorrente360']
      },
      () => {
        const params = data.contaZero
        const route = favorecidosRoutes.consulta
          .replace('{agencia}', params.path.agencia)
          .replace('{conta}', params.path.conta)

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
          route,
          {
            failOnStatusCode: false,
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {
          cy.validarStatusCode(response, 400)
          cy.validarSchemaResposta(
            'ceat-conta-corrente-360-bff/favorecidos/getFavorecidos400.json',
            response.body
          )
          cy.validarErro400Padrao(response, [
            {
              key: 'Conta',
              messages: ['O campo Conta deve ser maior que zero.']
            }
          ])
        })
      }
    )

  })
})