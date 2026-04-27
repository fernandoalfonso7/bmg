import { extratoContaRoutes }
  from '../../../../routes/projetoContaCorrente360/extratoConta.routes'

import { consultaExtratoLancamentosParams }
  from '../../../../support/data/projetoContaCorrente360/extratoConta/consultaExtratoLancamentos.data'

import { validarExtratoCompleto }
  from '../../../../support/validators/projetoContaCorrente360/extratoConta/validarExtratoCompleto'

import { validarExtratoDadosConta }
  from '../../../../support/validators/projetoContaCorrente360/extratoConta/validarExtratoDadosConta'

import { validarExtratoSaldo }
  from '../../../../support/validators/projetoContaCorrente360/extratoConta/validarExtratoSaldo'

import { validarExtratoLancamentos }
  from '../../../../support/validators/projetoContaCorrente360/extratoConta/validarExtratoLancamentos'


describe('CEAT - Conta Corrente 360', () => {

  describe('Grupo: Extrato-Conta | Consultar Extrato', () => {

    let queryParams

    before(() => {
      cy.gerarTokenCeat()
    })

    beforeEach(() => {
      Cypress.env('tipoTeste', 'api')
      Cypress.env('apiProjeto', 'projetoContaCorrente360')
      Cypress.env('apiGrupo', 'extrato-conta')
      queryParams = null
    })

    it('CT01 - Extrato Completo - parâmetros obrigatórios + tipo Default',
      { tags: ['@api', '@ceat', '@extrato-conta', '@smoke'] },
      () => {

        queryParams = {
          ...consultaExtratoLancamentosParams.apenasObrigatorios
        }

        const rota = extratoContaRoutes.consultarExtratoPorAgenciaConta
          .replace('{Agencia}', queryParams.agencia)
          .replace('{Conta}', queryParams.conta)

        const { agencia, conta, ...filtrosQuery } = queryParams

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat.projetoContaCorrente360,
          rota,
          {
            qs: filtrosQuery,
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.validarStatusCode(response, 200)

          cy.validarSchemaResposta(
            'projetoContaCorrente360/extratoConta/getExtratoCompleto200.json',
            response.body
          )

          const data = response.body.data

          validarExtratoCompleto(data)

          expect(data.lancamentos.length).to.be.greaterThan(0)

          const lancamento = data.lancamentos[0]

          expect(lancamento).to.have.property('idLancamento')
          expect(lancamento).to.have.property('dataLancamento')
          expect(lancamento).to.have.property('descricaoHistorico')
          expect(lancamento).to.have.property('valor')
          expect(lancamento).to.have.property('tipoLancamento')
        })
      }
    )

    it('CT02 - Extrato Completo - parâmetros obrigatórios + tipo Débito',
      { tags: ['@api', '@ceat', '@extrato-conta'] },
      () => {

        queryParams = {
          ...consultaExtratoLancamentosParams.apenasObrigatorios,
          ...consultaExtratoLancamentosParams.tipoDebito
        }

        const rota = extratoContaRoutes.consultarExtratoPorAgenciaConta
          .replace('{Agencia}', queryParams.agencia)
          .replace('{Conta}', queryParams.conta)

        const { agencia, conta, ...filtrosQuery } = queryParams

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat.projetoContaCorrente360,
          rota,
          {
            qs: filtrosQuery,
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.validarStatusCode(response, 200)

          cy.validarSchemaResposta(
            'projetoContaCorrente360/extratoConta/getExtratoCompleto200.json',
            response.body
          )

          const data = response.body.data

          validarExtratoCompleto(data)

          expect(data.lancamentos.length).to.be.greaterThan(0)

          data.lancamentos.forEach((lancamento) => {
            expect(lancamento.tipoLancamento).to.eq('D')
          })
        })
      }
    )

    it('CT03 - Extrato Completo - parâmetros obrigatórios + tipo Crédito',
      { tags: ['@api', '@ceat', '@extrato-conta'] },
      () => {

        queryParams = {
          ...consultaExtratoLancamentosParams.apenasObrigatorios,
          ...consultaExtratoLancamentosParams.tipoCredito
        }

        const rota = extratoContaRoutes.consultarExtratoPorAgenciaConta
          .replace('{Agencia}', queryParams.agencia)
          .replace('{Conta}', queryParams.conta)

        const { agencia, conta, ...filtrosQuery } = queryParams

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat.projetoContaCorrente360,
          rota,
          {
            qs: filtrosQuery,
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.validarStatusCode(response, 200)

          cy.validarSchemaResposta(
            'projetoContaCorrente360/extratoConta/getExtratoCompleto200.json',
            response.body
          )

          const data = response.body.data

          validarExtratoCompleto(data)

          expect(data.lancamentos.length).to.be.greaterThan(0)

          data.lancamentos.forEach((lancamento) => {
            expect(lancamento.tipoLancamento).to.eq('C')
          })
        })
      }
    )

    
    it('CT04 - Extrato Completo - parâmetros obrigatórios + paginação valida',
      { tags: ['@api', '@ceat', '@extrato-conta'] },
      () => {

        queryParams = {
          ...consultaExtratoLancamentosParams.apenasObrigatorios,
          ...consultaExtratoLancamentosParams.paginaNumeroUm
        }

        const rota = extratoContaRoutes.consultarExtratoPorAgenciaConta
          .replace('{Agencia}', queryParams.agencia)
          .replace('{Conta}', queryParams.conta)

        const { agencia, conta, ...filtrosQuery } = queryParams

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat.projetoContaCorrente360,
          rota,
          {
            qs: filtrosQuery,
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.validarStatusCode(response, 200)

          cy.validarSchemaResposta(
            'projetoContaCorrente360/extratoConta/getExtratoCompleto200.json',
            response.body
          )

          const data = response.body.data

          validarExtratoCompleto(data)

          expect(data.lancamentos.length).to.be.greaterThan(0)

          expect(data.paginaAtual).to.eq(1)
        })
      }
    )

    
    it('CT05 - Extrato Completo - parâmetros obrigatórios + tamanho valido',
      { tags: ['@api', '@ceat', '@extrato-conta'] },
      () => {

        queryParams = {
          ...consultaExtratoLancamentosParams.apenasObrigatorios,
          ...consultaExtratoLancamentosParams.tamanhoUm
        }

        const rota = extratoContaRoutes.consultarExtratoPorAgenciaConta
          .replace('{Agencia}', queryParams.agencia)
          .replace('{Conta}', queryParams.conta)

        const { agencia, conta, tamanho, ...filtrosQuery } = queryParams

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat.projetoContaCorrente360,
          rota,
          {
            qs: { ...filtrosQuery, tamanho },
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.validarStatusCode(response, 200)

          cy.validarSchemaResposta(
            'projetoContaCorrente360/extratoConta/getExtratoCompleto200.json',
            response.body
          )

          const data = response.body.data

          validarExtratoCompleto(data)

          expect(data.lancamentos.length).to.be.greaterThan(0)
          expect(data.lancamentos.length).to.be.at.most(tamanho)
        })
      }
    )

    it('CT06 - Extrato Completo - parâmetros obrigatórios + ordenação ascendente',
      { tags: ['@api', '@ceat', '@extrato-conta'] },
      () => {

        queryParams = {
          ...consultaExtratoLancamentosParams.apenasObrigatorios,
          ...consultaExtratoLancamentosParams.ordenacaoAsc
        }

        const rota = extratoContaRoutes.consultarExtratoPorAgenciaConta
          .replace('{Agencia}', queryParams.agencia)
          .replace('{Conta}', queryParams.conta)

        const { agencia, conta, ordenacao, ...filtrosQuery } = queryParams

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat.projetoContaCorrente360,
          rota,
          {
            qs: { ...filtrosQuery, ordenacao },
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.validarStatusCode(response, 200)

          cy.validarSchemaResposta(
            'projetoContaCorrente360/extratoConta/getExtratoCompleto200.json',
            response.body
          )

          const data = response.body.data

          validarExtratoCompleto(data)

          expect(data.lancamentos.length).to.be.greaterThan(0)

          for (let i = 1; i < data.lancamentos.length; i++) {
            const atual = new Date(data.lancamentos[i].dataLancamento)
            const anterior = new Date(data.lancamentos[i - 1].dataLancamento)

            expect(atual.getTime()).to.be.at.least(anterior.getTime())
          }
        })
      }
    )

    it('CT07 - Extrato Completo - parâmetros obrigatórios + ordenação descendente',
      { tags: ['@api', '@ceat', '@extrato-conta'] },
      () => {

        queryParams = {
          ...consultaExtratoLancamentosParams.apenasObrigatorios,
          ...consultaExtratoLancamentosParams.ordenacaoDesc
        }

        const rota = extratoContaRoutes.consultarExtratoPorAgenciaConta
          .replace('{Agencia}', queryParams.agencia)
          .replace('{Conta}', queryParams.conta)

        const { agencia, conta, ordenacao, ...filtrosQuery } = queryParams

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat.projetoContaCorrente360,
          rota,
          {
            qs: { ...filtrosQuery, ordenacao },
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.validarStatusCode(response, 200)

          cy.validarSchemaResposta(
            'projetoContaCorrente360/extratoConta/getExtratoCompleto200.json',
            response.body
          )

          const data = response.body.data

          validarExtratoCompleto(data)

          expect(data.lancamentos.length).to.be.greaterThan(0)

          for (let i = 1; i < data.lancamentos.length; i++) {
            const atual = new Date(data.lancamentos[i].dataLancamento)
            const anterior = new Date(data.lancamentos[i - 1].dataLancamento)

            expect(atual.getTime()).to.be.at.most(anterior.getTime())
          }
        })
      }
    )

    it('CT08 - Extrato DadosConta - parâmetros obrigatórios + campo-Retorno DadosConta',
      { tags: ['@api', '@ceat', '@extrato-conta'] },
      () => {

        queryParams = {
          ...consultaExtratoLancamentosParams.apenasObrigatorios,
          ...consultaExtratoLancamentosParams.camposRetornoDadosConta
        }

        const rota = extratoContaRoutes.consultarExtratoPorAgenciaConta
          .replace('{Agencia}', queryParams.agencia)
          .replace('{Conta}', queryParams.conta)

        const {
          agencia,
          conta,
          'campos-retorno': camposRetorno,
          ...filtrosQuery
        } = queryParams

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat.projetoContaCorrente360,
          rota,
          {
            qs: { ...filtrosQuery, 'campos-retorno': camposRetorno },
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.validarStatusCode(response, 200)

          cy.validarSchemaResposta(
            'projetoContaCorrente360/extratoConta/getExtratoDadoConta200.json',
            response.body
          )

          validarExtratoDadosConta(response.body.data)
        })
      }
    )

    it('CT09 - Extrato Saldo - parâmetros obrigatórios + campo-Retorno Saldo',
      { tags: ['@api', '@ceat', '@extrato-conta'] },
      () => {

        queryParams = {
          ...consultaExtratoLancamentosParams.apenasObrigatorios,
          ...consultaExtratoLancamentosParams.camposRetornoSaldo
        }

        const rota = extratoContaRoutes.consultarExtratoPorAgenciaConta
          .replace('{Agencia}', queryParams.agencia)
          .replace('{Conta}', queryParams.conta)

        const {
          agencia,
          conta,
          'campos-retorno': camposRetorno,
          ...filtrosQuery
        } = queryParams

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat.projetoContaCorrente360,
          rota,
          {
            qs: { ...filtrosQuery, 'campos-retorno': camposRetorno },
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.validarStatusCode(response, 200)

          cy.validarSchemaResposta(
            'projetoContaCorrente360/extratoConta/getExtratoSaldo200.json',
            response.body
          )

          validarExtratoSaldo(response.body.data)
        })
      }
    )

    it('CT10 - Extrato Lancamento - parâmetros obrigatórios + campo-Retorno Lancamento',
      { tags: ['@api', '@ceat', '@extrato-conta'] },
      () => {

        queryParams = {
          ...consultaExtratoLancamentosParams.apenasObrigatorios,
          ...consultaExtratoLancamentosParams.camposRetornoLancamentos
        }

        const rota = extratoContaRoutes.consultarExtratoPorAgenciaConta
          .replace('{Agencia}', queryParams.agencia)
          .replace('{Conta}', queryParams.conta)

        const {
          agencia,
          conta,
          'campos-retorno': camposRetorno,
          ...filtrosQuery
        } = queryParams

        cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat.projetoContaCorrente360,
          rota,
          {
            qs: { ...filtrosQuery, 'campos-retorno': camposRetorno },
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.validarStatusCode(response, 200)

          cy.validarSchemaResposta(
            'projetoContaCorrente360/extratoConta/getExtratoLancamentos200.json',
          response.body
          )

          validarExtratoLancamentos(response.body.data)
        })
      }
    )

  })
})