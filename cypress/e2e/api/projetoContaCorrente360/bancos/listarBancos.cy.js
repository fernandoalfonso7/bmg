// @testExecutionKey=SOCT-3619

import { bancosRoutes }
  from '../../../../routes/projetoContaCorrente360/bancos.routes'

import { listarBancosData as data }
  from '../../../../support/data/projetoContaCorrente360/bancos/listarBancos.data'

import { validarListaBancos }
  from '../../../../support/validators/projetoContaCorrente360/bancos/validarListaBancos'

describe('CEAT - Conta Corrente 360', () => {

  context('Grupo: Bancos', () => {

    before(() => {
      cy.gerarTokenCeat()
    })

    beforeEach(() => {
      Cypress.env('tipoTeste', 'api')
      Cypress.env('apiProjeto', 'projetoContaCorrente360')
      Cypress.env('apiGrupo', 'bancos')
    })

    it('CT01 - Listar bancos com sucesso - retorna 200', {
      jiraKey: 'SOCT-4547',
      tags: ['@api', '@ceat', '@contaCorrente360', '@bancos', '@smoke', '@e2e']
    }, () => {

      cy.requestGlobal(
        'GET',
        Cypress.env('url').ceat.projetoContaCorrente360,
        bancosRoutes.listarBancos,
        {
          qs: data.sucesso.qs,
          auth: { bearer: Cypress.env('authTokenCeat') }
        }
      ).then((response) => {

        cy.validarStatusCode(response, 200)

        cy.validarSchemaResposta(
          'projetoContaCorrente360/bancos/getListaBancos200.json',
          response.body
        )

        validarListaBancos(response.body, 100)
      })
    })

  })
})
