// @testExecutionKey=SOCT-3619

import { bancosRoutes }
  from '../../../../routes/ceat-conta-corrente-360-bff/bancos.routes'

import { listarBancosData as data }
  from '../../../../support/data/ceat-conta-corrente-360-bff/bancos/listarBancos.data'

import { validarListaBancos }
  from '../../../../support/validators/ceat-conta-corrente-360-bff/bancos/validarListaBancos'

describe('CEAT - Conta Corrente 360', () => {

  context('Grupo: Bancos', () => {

    before(() => {
      cy.gerarTokenCeat()
    })

    beforeEach(() => {
      Cypress.env('tipoTeste', 'api')
      Cypress.env('apiProjeto', 'ceat-conta-corrente-360-bff')
      Cypress.env('apiGrupo', 'bancos')
    })

    it('CT01 - Listar bancos com sucesso - retorna 200', {
      jiraKey: 'SOCT-4547',
      tags: ['@smoke', '@regressivo-contaCorrente360', '@ceat-conta-corrente-360-bff']
    }, () => {

      cy.requestGlobal(
        'GET',
        Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
        bancosRoutes.listarBancos,
        {
          qs: data.sucesso.qs,
          auth: { bearer: Cypress.env('authTokenCeat') }
        }
      ).then((response) => {

        cy.validarStatusCode(response, 200)

        cy.validarSchemaResposta(
          'ceat-conta-corrente-360-bff/bancos/getListaBancos200.json',
          response.body
        )

        validarListaBancos(response.body, 100)
      })
    })

  })
})
