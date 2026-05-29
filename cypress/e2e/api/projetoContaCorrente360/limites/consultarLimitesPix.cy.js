// @testExecutionKey=SOCT-3619

import { limitesPixRoutes }
  from '../../../../routes/projetoContaCorrente360/limitesPix.routes'

import { limitesPixParams }
  from '../../../../support/data/projetoContaCorrente360/limites/limitesPix.data'

describe('CEAT - Conta Corrente 360', () => {

  context('Grupo: limitesPix', () => {

    before(() => {
      cy.gerarTokenCeat()
    })

    beforeEach(() => {
      Cypress.env('tipoTeste', 'api')
      Cypress.env('apiProjeto', 'projetoContaCorrente360')
      Cypress.env('apiGrupo', 'limitesPix')
    })

    it('CT001 - Buscar limite PIX com parâmetros válidos com dados - retorna 200',
      {
        jiraKey: 'SOCT-4137',
        tags: ['@api', '@ceat', '@contaCorrente360', '@limitesPix', '@smoke']
      },
      () => {

        const params = limitesPixParams.cenarioValidoComDados

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat.projetoContaCorrente360,
          limitesPixRoutes.consultarLimitesPix,
          {
            qs: {
              'tipo-pagamento': params.tipoPagamento,
              'tipo-pessoa': params.tipoPessoa,
              titularidade: params.titularidade,
              'numero-conta': params.numeroConta,
              agencia: params.agencia
            },
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.validarStatusCode(response, 200)

          cy.validarSchemaResposta(
            'projetoContaCorrente360/limites/getLimitesPix200.json',
            response.body
          )

          expect(response.body.success).to.eq(true)
          expect(response.body.data).to.have.property('valorMaximoDiario')
        })
      }
    )

    it('CT002 - Buscar limite PIX com parâmetros válidos sem dados - retorna 204',
      {
        jiraKey: 'SOCT-4138',
        tags: ['@api', '@ceat', '@contaCorrente360', '@limitesPix']
      },
      () => {

        const params = limitesPixParams.cenarioValidoSemDados

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat.projetoContaCorrente360,
          limitesPixRoutes.consultarLimitesPix,
          {
            qs: {
              'tipo-pagamento': params.tipoPagamento,
              'tipo-pessoa': params.tipoPessoa,
              titularidade: params.titularidade,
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

    it('CT003 - Buscar limite PIX com parâmetros não preenchidos - retorna 400',
      {
        jiraKey: 'SOCT-4139',
        tags: ['@api', '@ceat', '@contaCorrente360', '@limitesPix']
      },
      () => {

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat.projetoContaCorrente360,
          limitesPixRoutes.consultarLimitesPix,
          {
            failOnStatusCode: false,
            qs: {},
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.validarStatusCode(response, 400)

          cy.validarSchemaResposta(
            'projetoContaCorrente360/limites/getLimitesPix400.json',
            response.body
          )

          cy.validarErro400Padrao(response, [
            { key: 'Agencia', messages: ['O campo Agencia é obrigatório.'] },
            { key: 'TipoPessoa', messages: ['O campo TipoPessoa é obrigatório.'] },
            { key: 'NumeroConta', messages: ['O campo NumeroConta é obrigatório.'] },
            { key: 'Titularidade', messages: ['O campo Titularidade é obrigatório.'] },
            { key: 'TipoPagamento', messages: ['O campo TipoPagamento é obrigatório.'] }
          ])
        })
      }
    )

    it('CT004 - Buscar limite PIX com agência inválida maior que 4 dígitos - retorna 400',
      {
        jiraKey: 'SOCT-4140',
        tags: ['@api', '@ceat', '@contaCorrente360', '@limitesPix']
      },
      () => {

        const params = limitesPixParams.cenarioAgenciaInvalida

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat.projetoContaCorrente360,
          limitesPixRoutes.consultarLimitesPix,
          {
            failOnStatusCode: false,
            qs: {
              'tipo-pagamento': params.tipoPagamento,
              'tipo-pessoa': params.tipoPessoa,
              titularidade: params.titularidade,
              'numero-conta': params.numeroConta,
              agencia: params.agencia
            },
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.validarStatusCode(response, 400)

          cy.validarSchemaResposta(
            'projetoContaCorrente360/limites/getLimitesPix400.json',
            response.body
          )

          cy.validarErro400Padrao(response, [
            {
              key: 'Agencia',
              messages: ['O campo Agencia deve ter no máximo 4 dígitos.']
            }
          ])
        })
      }
    )

    it('CT005 - Buscar limite PIX com número de conta inválido menor que 4 dígitos - retorna 400',
      {
        jiraKey: 'SOCT-4141',
        tags: ['@api', '@ceat', '@contaCorrente360', '@limitesPix']
      },
      () => {

        const params = limitesPixParams.cenarioContaInvalida

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat.projetoContaCorrente360,
          limitesPixRoutes.consultarLimitesPix,
          {
            failOnStatusCode: false,
            qs: {
              'tipo-pagamento': params.tipoPagamento,
              'tipo-pessoa': params.tipoPessoa,
              titularidade: params.titularidade,
              'numero-conta': params.numeroConta,
              agencia: params.agencia
            },
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.validarStatusCode(response, 400)

          cy.validarSchemaResposta(
            'projetoContaCorrente360/limites/getLimitesPix400.json',
            response.body
          )

          cy.validarErro400Padrao(response, [
            {
              key: 'Erro',
              messages: ['Parâmetros inválidos. O valor da propriedade numeroConta deve ser maior ou igual a 4 caracteres.']
            }
          ])
        })
      }
    )

  })
})