// @testExecutionKey=SOCT-XXXX

import { favorecidosRoutes } 
from '../../../../routes/projetoContaCorrente360/favorecidos.routes'

import { favorecidosExclusaoData as data } 
from '../../../../support/data/projetoContaCorrente360/favorecidos/favorecidosExclusao.data'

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


    it.only('CT001 - Deletar favorecido - retorno 200',
      {
        jiraKey: 'SOCT-XXXX',
        tags: ['@api', '@ceat', '@contaCorrente360', '@favorecidos', '@smoke']
      },
      () => {

        const params = data.exclusaoSucesso

        const route = favorecidosRoutes.exclusao
          .replace('{agencia}', params.path.agencia)
          .replace('{conta}', params.path.conta)

        cy.garantirFavorecidoParaExclusao(params)
          .then((bodyAjustado) => {

            cy.requestGlobal(
              'DELETE',
              Cypress.env('url').ceat.projetoContaCorrente360,
              route,
              {
                body: bodyAjustado,
                auth: { bearer: Cypress.env('authTokenCeat') }
              }
            ).then((response) => {

              cy.validarStatusCode(response, 200)

              cy.validarSchemaResposta(
                'projetoContaCorrente360/favorecidos/deleteFavorecidos200.json',
                response.body
              )

              expect(response.body.success).to.eq(true)
              expect(response.body.data).to.eq('OK')
            })
          })
      }
    )


    it('CT002 - Deletar favorecido com id invalido - retorno 422',
      {
        jiraKey: 'SOCT-XXXX',
        tags: ['@api', '@ceat', '@contaCorrente360', '@favorecidos']
      },
      () => {

        const params = data.idInvalido422

        const route = favorecidosRoutes.exclusao
          .replace('{agencia}', params.path.agencia)
          .replace('{conta}', params.path.conta)

        cy.requestGlobal(
          'DELETE',
          Cypress.env('url').ceat.projetoContaCorrente360,
          route,
          {
            body: params.body,
            failOnStatusCode: false,
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.validarStatusCode(response, 422)

          cy.validarSchemaResposta(
            'projetoContaCorrente360/favorecidos/deleteFavorecidos422.json',
            response.body
          )

          cy.validarErro422Padrao(response, [
            {
              key: 'erro',
              messages: ['O favorecido de identificador 1497204 não existe na base de dados.']
            }
          ])
        })
      }
    )


    it.only('CT003 - Deletar favorecido com idFavorecido invalido - retorno 422',
      {
        jiraKey: 'SOCT-XXXX',
        tags: ['@api', '@ceat', '@contaCorrente360', '@favorecidos']
      },
      () => {

        const params = data.idFavorecidoInvalido422

        const route = favorecidosRoutes.exclusao
          .replace('{agencia}', params.path.agencia)
          .replace('{conta}', params.path.conta)

        cy.requestGlobal(
          'DELETE',
          Cypress.env('url').ceat.projetoContaCorrente360,
          route,
          {
            body: params.body,
            failOnStatusCode: false,
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.validarStatusCode(response, 422)

          cy.validarSchemaResposta(
            'projetoContaCorrente360/favorecidos/deleteFavorecidos422.json',
            response.body
          )

          cy.validarErro422Padrao(response, [
            {
              key: 'erro',
              messages: ['O favorecido de identificador 812664 não corresponde com o identificador da conta.']
            }
          ])
        })
      }
    )


    it('CT004 - Deletar favorecido já excluido - retorno 422',
      {
        jiraKey: 'SOCT-XXXX',
        tags: ['@api', '@ceat', '@contaCorrente360', '@favorecidos']
      },
      () => {

        const params = data.favorecidoJaExcluido422

        const route = favorecidosRoutes.exclusao
          .replace('{agencia}', params.path.agencia)
          .replace('{conta}', params.path.conta)

        cy.requestGlobal(
          'DELETE',
          Cypress.env('url').ceat.projetoContaCorrente360,
          route,
          {
            body: params.body,
            failOnStatusCode: false,
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.validarStatusCode(response, 422)

          cy.validarSchemaResposta(
            'projetoContaCorrente360/favorecidos/deleteFavorecidos422.json',
            response.body
          )


        const idFavorecido = params.body[0].idFavorecido
        const id = params.body[0].id

        const mensagemEsperada = `O favorecido de identificador ${id} não existe na base de dados.`

        cy.validarErro422Padrao(response, [
        {
            key: 'erro',
            messages: [mensagemEsperada]
        }
        ])

        })
      }
    )


    it('CT005 - Deletar favorecido com payload vazio - retorno 400',
      {
        jiraKey: 'SOCT-XXXX',
        tags: ['@api', '@ceat', '@contaCorrente360', '@favorecidos']
      },
      () => {

        const params = data.payloadVazio400

        const route = favorecidosRoutes.exclusao
          .replace('{agencia}', params.path.agencia)
          .replace('{conta}', params.path.conta)

        cy.requestGlobal(
          'DELETE',
          Cypress.env('url').ceat.projetoContaCorrente360,
          route,
          {
            body: params.body,
            failOnStatusCode: false,
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.validarStatusCode(response, 400)

          cy.validarSchemaResposta(
            'projetoContaCorrente360/favorecidos/deleteFavorecidos400.json',
            response.body
          )

          cy.validarErro400Padrao(response, [
            {
              key: '',
              messages: ['A lista de favorecidos a ser deletada deve ser informada.']
            }
          ])
        })
      }
    )


    it('CT006 - Deletar favorecido apenas com id informado - retorno 400',
      {
        jiraKey: 'SOCT-XXXX',
        tags: ['@api', '@ceat', '@contaCorrente360', '@favorecidos']
      },
      () => {

        const params = data.apenasId400

        const route = favorecidosRoutes.exclusao
          .replace('{agencia}', params.path.agencia)
          .replace('{conta}', params.path.conta)

        cy.requestGlobal(
          'DELETE',
          Cypress.env('url').ceat.projetoContaCorrente360,
          route,
          {
            body: params.body,
            failOnStatusCode: false,
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.validarStatusCode(response, 400)

          cy.validarSchemaResposta(
            'projetoContaCorrente360/favorecidos/deleteFavorecidos400.json',
            response.body
          )

          cy.validarErro400Padrao(response, [
            {
              key: 'x[0].IdFavorecido',
              messages: ['IdFavorecido deve ser informado.']
            }
          ])
        })
      }
    )


    it('CT007 - Deletar favorecido com id e idfavorecido com zero - retorno 400',
      {
        jiraKey: 'SOCT-XXXX',
        tags: ['@api', '@ceat', '@contaCorrente360', '@favorecidos']
      },
      () => {

        const params = data.idZero400

        const route = favorecidosRoutes.exclusao
          .replace('{agencia}', params.path.agencia)
          .replace('{conta}', params.path.conta)

        cy.requestGlobal(
          'DELETE',
          Cypress.env('url').ceat.projetoContaCorrente360,
          route,
          {
            body: params.body,
            failOnStatusCode: false,
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.validarStatusCode(response, 400)

          cy.validarSchemaResposta(
            'projetoContaCorrente360/favorecidos/deleteFavorecidos400.json',
            response.body
          )

          cy.validarErro400Padrao(response, [
            {
              key: 'x[0].Id',
              messages: ['Id deve ser maior que zero.']
            },
            {
              key: 'x[0].IdFavorecido',
              messages: ['IdFavorecido deve ser maior que zero.']
            }
          ])
        })
      }
    )


    it('CT008 - Deletar favorecido com id e idfavorecido vazio - retorno 400',
      {
        jiraKey: 'SOCT-XXXX',
        tags: ['@api', '@ceat', '@contaCorrente360', '@favorecidos']
      },
      () => {

        const params = data.jsonInvalido400

        const route = favorecidosRoutes.exclusao
          .replace('{agencia}', params.path.agencia)
          .replace('{conta}', params.path.conta)

        cy.requestGlobal(
          'DELETE',
          Cypress.env('url').ceat.projetoContaCorrente360,
          route,
          {
            body: params.body,
            failOnStatusCode: false,
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.validarStatusCode(response, 400)

          cy.validarSchemaResposta(
            'projetoContaCorrente360/favorecidos/deleteFavorecidos400.json',
            response.body
          )

          cy.validarErro400Padrao(response, [
            {
              key: '[0].id',
              messages: ["Path '[0].id"]
            },
            {
              key: '[0].idFavorecido',
              messages: ["Path '[0].idFavorecido"]
            }
          ])
        })
      }
    )

    it('CT009 - agencia e conta zero - retorna 400',
  {
    jiraKey: 'SOCT-XXXX',
    tags: ['@api', '@ceat', '@contaCorrente360', '@favorecidos']
  },
  () => {

    const params = data.agenciaContaZero400

    const route = favorecidosRoutes.exclusao
      .replace('{agencia}', params.path.agencia)
      .replace('{conta}', params.path.conta)

    cy.requestGlobal(
      'DELETE',
      Cypress.env('url').ceat.projetoContaCorrente360,
      route,
      {
        body: params.body,
        failOnStatusCode: false,
        auth: { bearer: Cypress.env('authTokenCeat') }
      }
    ).then((response) => {

      cy.validarStatusCode(response, 400)

      cy.validarSchemaResposta(
        'projetoContaCorrente360/favorecidos/deleteFavorecidos400.json',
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

  })
})