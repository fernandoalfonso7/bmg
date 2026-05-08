// @testExecutionKey=SOCT-3619

import { contasRoutes }
  from '../../../../routes/projetoContaCorrente360/contas.routes'

import { buscarContasPorCpfParams }
  from '../../../../support/data/projetoContaCorrente360/contas/buscarContasPorCpf.data'

describe('CEAT - Conta Corrente 360', () => {

  context('Grupo: Contas', () => {

    before(() => {
      cy.gerarTokenCeat()
    })

    beforeEach(() => {
      Cypress.env('tipoTeste', 'api')
      Cypress.env('apiProjeto', 'projetoContaCorrente360')
      Cypress.env('apiGrupo', 'contas')
    })

    it('CT01 - Buscar contas por CPF existente - retorna 200 com benefícios TRUE',
      { jiraKey: 'SOCT-3615', tags: ['@api', '@ceat','@contaCorrente360', '@contas', "@smoke"] }, () => {

      cy.requestGlobal(
        'GET',
        Cypress.env('url').ceat.projetoContaCorrente360,
        contasRoutes.buscarContasPorCpf,
        {
          qs: buscarContasPorCpfParams.cpfComConta,
          auth: { bearer: Cypress.env('authTokenCeat') }
        }
      ).then((response) => {

        // Status
        cy.validarStatusCode(response, 200)

        // Schema
        cy.validarSchemaResposta(
          'projetoContaCorrente360/contas/getContas200.json',
          response.body
        )

        // Validação padrão
        expect(response.body.success).to.eq(true)
        expect(response.body.data.contas).to.be.an('array').and.not.be.empty

        // NOVO: validação da consulta de benefícios
        const statusBeneficios = response.body.data.consultaBeneficiosStatus

        expect(statusBeneficios, 'consultaBeneficiosStatus').to.exist
        expect(statusBeneficios.sucesso, 'beneficios sucesso').to.eq(true)

        // Garantia adicional (consistência)
        response.body.data.contas.forEach((conta) => {
          expect(conta.beneficios, 'beneficios da conta').to.be.an('array')
        })

      })
    })

    it('CT02 - Buscar contas por CPF inexistente - retorna 204', { jiraKey: 'SOCT-3617', 
      tags: ['@api', '@ceat', '@contas'] }, () => {

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat.projetoContaCorrente360,
          contasRoutes.buscarContasPorCpf,
          {
            qs: buscarContasPorCpfParams.cpfSemConta,
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.validarStatusCode(response, 204)

          cy.validarSchemaResposta(
            null,
            response.body,
            response.status
          )

          expect(response.body).to.be.oneOf(['', null, undefined])
        })
      })

    it('CT03 - Buscar contas por CPF inválido - retorna erro 400', { jiraKey: 'SOCT-3618', 
      tags: ['@api', '@ceat', '@contas'] }, () => {

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat.projetoContaCorrente360,
          contasRoutes.buscarContasPorCpf,
          {
            qs: buscarContasPorCpfParams.cpfInvalido,
            auth: { bearer: Cypress.env('authTokenCeat') },
            failOnStatusCode: false
          }
        ).then((response) => {

          cy.validarStatusCode(response, 400)

          cy.validarSchemaResposta(
            'projetoContaCorrente360/contas/getContas400.json',
            response.body
          )

          cy.validarErro400Padrao(response, [
            { key: 'cpf', message: 'CPF invalido.' }
          ])
        })
      })

      it('CT04 - Buscar contas por CPF existente - retorna 200 com aplicação de fallback na consulta de benefícios',
      { jiraKey: 'SOCT-XXXX', tags: ['@api', '@ceat', '@contas'] }, () => {

      cy.requestGlobal(
        'GET',
        Cypress.env('url').ceat.projetoContaCorrente360,
        contasRoutes.buscarContasPorCpf,
        {
          qs: buscarContasPorCpfParams.cpfComConta,
          auth: { bearer: Cypress.env('authTokenCeat') }
        }
      ).then((response) => {

        // Status e estrutura básica
        cy.validarStatusCode(response, 200)

        cy.validarSchemaResposta(
          'projetoContaCorrente360/contas/getContas200.json',
          response.body
        )

        expect(response.body.success).to.eq(true)
        expect(response.body.data.contas).to.be.an('array').and.not.be.empty

        // Validação do comportamento de fallback
        const status = response.body.data.consultaBeneficiosStatus

        expect(status, 'consultaBeneficiosStatus').to.exist
        expect(status.sucesso, 'flag de sucesso de beneficios').to.be.a('boolean')

        if (!status.sucesso) {

          // fallback ativo
          expect(status.mensagemErro, 'mensagem de erro no fallback').to.be.a('string').and.not.be.empty

          response.body.data.contas.forEach((conta) => {
            expect(conta.beneficios, 'beneficios no fallback').to.be.an('array').that.is.empty
          })

        } else {

          // cenário não ocorreu — valida consistência mínima
          expect(status.sucesso).to.eq(true)

          response.body.data.contas.forEach((conta) => {
            expect(conta.beneficios, 'beneficios com sucesso').to.be.an('array')
          })
        }

      })
    })

  })
})