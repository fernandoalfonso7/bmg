// @testExecutionKey=SOCT-XXXX

import { favorecidosRoutes }
  from '../../../../routes/projetoContaCorrente360/favorecidos.routes'

import { favorecidosConsultaData as data }
  from '../../../../support/data/projetoContaCorrente360/favorecidos/favorecidosConsulta.data'

describe('CEAT - Conta Corrente 360', () => {
  context('Grupo: favorecidos', () => {

    before(() => {
      cy.gerarTokenCeat()
    })

    beforeEach(() => {
      Cypress.env('tipoTeste', 'api')
      Cypress.env('apiProjeto', 'projetoContaCorrente360')
      Cypress.env('apiGrupo', 'favorecidos')
    })

    it('CT001 - consulta com sucesso - retorna 200',
      {
        jiraKey: 'SOCT-XXXX',
        tags: ['@api', '@ceat', '@contaCorrente360', '@grupo', '@smoke']
      },
      () => {
        const params = data.consultaSucesso
        const route = favorecidosRoutes.consulta
          .replace('{agencia}', params.path.agencia)
          .replace('{conta}', params.path.conta)

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat.projetoContaCorrente360,
          route,
          {
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {
          cy.validarStatusCode(response, 200)
          cy.validarSchemaResposta(
            'projetoContaCorrente360/favorecidos/getFavorecidos200.json',
            response.body
          )
          expect(response.body.success).to.eq(true)
          expect(response.body.code).to.eq(200)
        })
      }
    )

    it('CT002 - agencia invalida - retorna 422',
      {
        jiraKey: 'SOCT-XXXX',
        tags: ['@api', '@ceat', '@contaCorrente360', '@grupo']
      },
      () => {
        const params = data.agenciaInvalida
        const route = favorecidosRoutes.consulta
          .replace('{agencia}', params.path.agencia)
          .replace('{conta}', params.path.conta)

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat.projetoContaCorrente360,
          route,
          {
            failOnStatusCode: false,
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {
          cy.validarStatusCode(response, 422)
          cy.validarSchemaResposta(
            'projetoContaCorrente360/favorecidos/getFavorecidos422.json',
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
        jiraKey: 'SOCT-XXXX',
        tags: ['@api', '@ceat', '@contaCorrente360', '@grupo']
      },
      () => {
        const params = data.contaInvalida
        const route = favorecidosRoutes.consulta
          .replace('{agencia}', params.path.agencia)
          .replace('{conta}', params.path.conta)

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat.projetoContaCorrente360,
          route,
          {
            failOnStatusCode: false,
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {
          cy.validarStatusCode(response, 422)
          cy.validarSchemaResposta(
            'projetoContaCorrente360/favorecidos/getFavorecidos422.json',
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
        jiraKey: 'SOCT-XXXX',
        tags: ['@api', '@ceat', '@contaCorrente360', '@grupo']
      },
      () => {
        const params = data.agenciaContaInvalidas
        const route = favorecidosRoutes.consulta
          .replace('{agencia}', params.path.agencia)
          .replace('{conta}', params.path.conta)

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat.projetoContaCorrente360,
          route,
          {
            failOnStatusCode: false,
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {
          cy.validarStatusCode(response, 422)
          cy.validarSchemaResposta(
            'projetoContaCorrente360/favorecidos/getFavorecidos422.json',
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
        jiraKey: 'SOCT-XXXX',
        tags: ['@api', '@ceat', '@contaCorrente360', '@grupo']
      },
      () => {
        const params = data.agenciaZero
        const route = favorecidosRoutes.consulta
          .replace('{agencia}', params.path.agencia)
          .replace('{conta}', params.path.conta)

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat.projetoContaCorrente360,
          route,
          {
            failOnStatusCode: false,
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {
          cy.validarStatusCode(response, 400)
          cy.validarSchemaResposta(
            'projetoContaCorrente360/favorecidos/getFavorecidos400.json',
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
        jiraKey: 'SOCT-XXXX',
        tags: ['@api', '@ceat', '@contaCorrente360', '@grupo']
      },
      () => {
        const params = data.contaZero
        const route = favorecidosRoutes.consulta
          .replace('{agencia}', params.path.agencia)
          .replace('{conta}', params.path.conta)

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat.projetoContaCorrente360,
          route,
          {
            failOnStatusCode: false,
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {
          cy.validarStatusCode(response, 400)
          cy.validarSchemaResposta(
            'projetoContaCorrente360/favorecidos/getFavorecidos400.json',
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