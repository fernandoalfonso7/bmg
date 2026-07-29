// @testExecutionKey=SOCT-3619

import { contaCorrenteVinculoRoutes }
  from '../../../../routes/ceat-conta-corrente-360-bff/contaCorrenteVinculo.routes'

import { consultarVinculoData as data }
  from '../../../../support/data/ceat-conta-corrente-360-bff/contaCorrenteVinculo/consultarVinculo.data'

describe('CEAT - Conta Corrente 360', () => {

  context('Grupo: Conta Corrente Vínculo', () => {

    before(() => {
      cy.gerarTokenCeat()
    })

    beforeEach(() => {
      Cypress.env('tipoTeste', 'api')
      Cypress.env('apiProjeto', 'ceat-conta-corrente-360-bff')
      Cypress.env('apiGrupo', 'contaCorrenteVinculo')
    })

    // ── Cenários de Sucesso ────────────────────────────────────────────────

    it('CT01 - Consultar vínculo por identificador válido - retorna 200', {
      jiraKey: 'SOCT-4548',
      tags: ['@smoke', '@regressivo-contaCorrente360', '@ceat-conta-corrente-360-bff']
    }, () => {

      cy.requestGlobal('GET',
        Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
        contaCorrenteVinculoRoutes.consultar,
        {
          qs: data.porIdentificador,
          auth: { bearer: Cypress.env('authTokenCeat') }
        }
      ).then((response) => {

        cy.validarStatusCode(response, 200)

        cy.validarSchemaResposta(
          'ceat-conta-corrente-360-bff/contaCorrenteVinculo/getVinculo200.json',
          response.body
        )

        expect(response.body.success).to.eq(true)
        expect(response.body.data).to.have.property('id')
      })
    })


    it('CT02 - Consultar vínculo por agência e conta válidas - retorna 200', {
      jiraKey: 'SOCT-4549',
      tags: ['@smoke', '@regressivo-contaCorrente360', '@ceat-conta-corrente-360-bff']
    }, () => {

      cy.requestGlobal('GET',
        Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
        contaCorrenteVinculoRoutes.consultar,
        {
          qs: data.porAgenciaEConta,
          auth: { bearer: Cypress.env('authTokenCeat') }
        }
      ).then((response) => {

        cy.validarStatusCode(response, 200)

        expect(response.body.success).to.eq(true)
        expect(response.body.data.agenciaOrigem)
          .to.eq(data.porAgenciaEConta['agencia-origem'])
      })
    })


    it('CT03 - Consultar vínculo com identificador + agência + conta - retorna 200', {
      jiraKey: 'SOCT-4550',
      tags: ['@smoke', '@regressivo-contaCorrente360', '@ceat-conta-corrente-360-bff']
    }, () => {

      cy.requestGlobal('GET',
        Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
        contaCorrenteVinculoRoutes.consultar,
        {
          qs: data.todosParametrosValidos,
          auth: { bearer: Cypress.env('authTokenCeat') }
        }
      ).then((response) => {

        cy.validarStatusCode(response, 200)

        expect(response.body.success).to.eq(true)
        expect(response.body.data.id)
          .to.eq(data.todosParametrosValidos.identificador)
      })
    })


    // ── Cenários de Borda ──────────────────────────────────────────────────

    it('CT04 - Consultar vínculo por identificador sem vínculo - retorna 204', {
      jiraKey: 'SOCT-4551',
      tags: ['@regressivo-contaCorrente360']
    }, () => {

      cy.requestGlobal('GET',
        Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
        contaCorrenteVinculoRoutes.consultar,
        {
          qs: data.identificadorSemVinculo,
          failOnStatusCode: false,
          auth: { bearer: Cypress.env('authTokenCeat') }
        }
      ).then((response) => {

        cy.validarStatusCode(response, 204)
      })
    })


    it('CT05 - Consultar vínculo por agência e conta sem vínculo - retorna 204', {
      jiraKey: 'SOCT-4552',
      tags: ['@regressivo-contaCorrente360']
    }, () => {

      cy.requestGlobal('GET',
        Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
        contaCorrenteVinculoRoutes.consultar,
        {
          qs: data.agenciaContaSemVinculo,
          failOnStatusCode: false,
          auth: { bearer: Cypress.env('authTokenCeat') }
        }
      ).then((response) => {

        cy.validarStatusCode(response, 204)
      })
    })


    // ── Cenários Negativos ─────────────────────────────────────────────────

    it('CT06 - Consultar vínculo com valores negativos - retorna 400', {
      jiraKey: 'SOCT-4553',
      tags: ['@regressivo-contaCorrente360']
    }, () => {

      cy.requestGlobal('GET',
        Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
        contaCorrenteVinculoRoutes.consultar,
        {
          qs: data.valoresNegativos,
          failOnStatusCode: false,
          auth: { bearer: Cypress.env('authTokenCeat') }
        }
      ).then((response) => {

        cy.validarStatusCode(response, 400)

        cy.validarErro400Padrao(response, [
          {
            key: 'ContaOrigem.Value',
            messages: ['Conta de origem deve ser maior que zero']
          },
          {
            key: 'AgenciaOrigem.Value',
            messages: ['Agência de origem deve ser maior que zero']
          },
          {
            key: 'Identificador.Value',
            messages: ['Identificador deve ser maior que zero']
          }
        ])

        expect(response.body.success).to.eq(false)
      })
    })


    it('CT07 - Consultar vínculo sem parâmetros - retorna 400', {
      jiraKey: 'SOCT-4554',
      tags: ['@regressivo-contaCorrente360']
    }, () => {

      cy.requestGlobal('GET',
        Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
        contaCorrenteVinculoRoutes.consultar,
        {
          failOnStatusCode: false,
          auth: { bearer: Cypress.env('authTokenCeat') }
        }
      ).then((response) => {

        cy.validarStatusCode(response, 400)

        cy.validarErro400Padrao(response, [
          {
            key: '',
            messages: [
              'Informe o Identificador ou AgenciaOrigem e ContaOrigem obrigatoriamente.'
            ]
          }
        ])

        expect(response.body.success).to.eq(false)
      })
    })

  })
})