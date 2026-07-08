// @testExecutionKey=SOCT-3619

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
      Cypress.env('cpfExtrato', '85233564289')
      queryParams = null
    })

    it('CT01 - Extrato Completo - parâmetros obrigatórios + tipo Default - retorna 200',
      { jiraKey: 'SOCT-3746', tags: ['@api', '@ceat', '@extrato','@smoke'] },
      () => {

      queryParams = {
        ...consultaExtratoLancamentosParams.apenasObrigatorios
      }

      executarRequest(queryParams).then((response) => {

        cy.validarStatusCode(response, 200)
        cy.validarSchemaResposta(
          'projetoContaCorrente360/extratoConta/getExtratoCompleto200.json',
          response.body
        )

        const data = response.body.data
        validarExtratoCompleto(data)

        expect(data.lancamentos.length).to.be.greaterThan(0)
      })
    })

    it('CT02 - Extrato Completo - parâmetros obrigatórios + tipo Débito - retorna 200',
      { jiraKey: 'SOCT-3747', tags: ['@api', '@ceat', '@extrato'] },
      () => {

      executarRequest({
        ...consultaExtratoLancamentosParams.apenasObrigatorios,
        ...consultaExtratoLancamentosParams.tipoDebito
      }).then((response) => {

        cy.validarStatusCode(response, 200)
        cy.validarSchemaResposta(
          'projetoContaCorrente360/extratoConta/getExtratoCompleto200.json',
          response.body
        )

        const data = response.body.data
        validarExtratoCompleto(data)

        data.lancamentos.forEach(l => {
          expect(l.tipoLancamento).to.eq('D')
        })
      })
    })

    it('CT03 - Extrato Completo - parâmetros obrigatórios + tipo Crédito - retorna 200',
      { jiraKey: 'SOCT-3748', tags: ['@api', '@ceat', '@extrato'] },
      () => {

      executarRequest({
        ...consultaExtratoLancamentosParams.apenasObrigatorios,
        ...consultaExtratoLancamentosParams.tipoCredito
      }).then((response) => {

        cy.validarStatusCode(response, 200)
        cy.validarSchemaResposta(
          'projetoContaCorrente360/extratoConta/getExtratoCompleto200.json',
          response.body
        )

        const data = response.body.data
        validarExtratoCompleto(data)

        data.lancamentos.forEach(l => {
          expect(l.tipoLancamento).to.eq('C')
        })
      })
    })

    it('CT04 - Extrato Completo - parâmetros obrigatórios + paginação valida - retorna 200',
      { jiraKey: 'SOCT-3749', tags: ['@api', '@ceat', '@extrato'] },
      () => {

      executarRequest({
        ...consultaExtratoLancamentosParams.apenasObrigatorios,
        ...consultaExtratoLancamentosParams.paginaNumeroUm
      }).then((response) => {

        cy.validarStatusCode(response, 200)
        cy.validarSchemaResposta(
          'projetoContaCorrente360/extratoConta/getExtratoCompleto200.json',
          response.body
        )

        expect(response.body.data.paginaAtual).to.eq(1)
      })
    })

    it('CT05 - Extrato Completo - parâmetros obrigatórios + tamanho valido - retorna 200',
      { jiraKey: 'SOCT-3750', tags: ['@api', '@ceat', '@extrato'] },
      () => {

      queryParams = {
        ...consultaExtratoLancamentosParams.apenasObrigatorios,
        ...consultaExtratoLancamentosParams.tamanhoUm
      }

      executarRequest(queryParams).then((response) => {

        cy.validarStatusCode(response, 200)
        cy.validarSchemaResposta(
          'projetoContaCorrente360/extratoConta/getExtratoCompleto200.json',
          response.body
        )

        expect(response.body.data.lancamentos.length).to.be.at.most(queryParams.tamanho)
      })
    })

    it('CT06 - Extrato Completo - parâmetros obrigatórios + ordenação ascendente - retorna 200',
      { jiraKey: 'SOCT-3751', tags: ['@api', '@ceat', '@extrato'] },
      () => {

      executarRequest({
        ...consultaExtratoLancamentosParams.apenasObrigatorios,
        ...consultaExtratoLancamentosParams.ordenacaoAsc
      }).then((response) => {

        cy.validarStatusCode(response, 200)
        cy.validarSchemaResposta(
          'projetoContaCorrente360/extratoConta/getExtratoCompleto200.json',
          response.body
        )

        const l = response.body.data.lancamentos

        for (let i = 1; i < l.length; i++) {
          expect(new Date(l[i].dataLancamento).getTime())
            .to.be.at.least(new Date(l[i - 1].dataLancamento).getTime())
        }
      })
    })

    it('CT07 - Extrato Completo - parâmetros obrigatórios + ordenação descendente - retorna 200',
      { jiraKey: 'SOCT-3752', tags: ['@api', '@ceat', '@extrato'] },
      () => {

      executarRequest({
        ...consultaExtratoLancamentosParams.apenasObrigatorios,
        ...consultaExtratoLancamentosParams.ordenacaoDesc
      }).then((response) => {

        cy.validarStatusCode(response, 200)
        cy.validarSchemaResposta(
          'projetoContaCorrente360/extratoConta/getExtratoCompleto200.json',
          response.body
        )

        const l = response.body.data.lancamentos

        for (let i = 1; i < l.length; i++) {
          expect(new Date(l[i].dataLancamento).getTime())
            .to.be.at.most(new Date(l[i - 1].dataLancamento).getTime())
        }
      })
    })

    it('CT08 - Extrato DadosConta - parâmetros obrigatórios + campo-Retorno DadosConta - retorna 200',
      { jiraKey: 'SOCT-3753', tags: ['@api', '@ceat', '@extrato'] },
      () => {

      executarRequest({
        ...consultaExtratoLancamentosParams.apenasObrigatorios,
        ...consultaExtratoLancamentosParams.camposRetornoDadosConta
      }).then((res) => {
        cy.validarStatusCode(res, 200)       
        cy.validarSchemaResposta(
          'projetoContaCorrente360/extratoConta/getExtratoDadoConta200.json',
          res.body
        )
        validarExtratoDadosConta(res.body.data)
      })
    })

    it('CT09 - Extrato Saldo - parâmetros obrigatórios + campo-Retorno Saldo - retorna 200',
      { jiraKey: 'SOCT-3754', tags: ['@api', '@ceat', '@extrato'] },
      () => {

      executarRequest({
        ...consultaExtratoLancamentosParams.apenasObrigatorios,
        ...consultaExtratoLancamentosParams.camposRetornoSaldo
      }).then((res) => {
        cy.validarStatusCode(res, 200)
        cy.validarSchemaResposta(
          'projetoContaCorrente360/extratoConta/getExtratoSaldo200.json',
          res.body
        )
        validarExtratoSaldo(res.body.data)
      })
    })

    it('CT10 - Extrato Lancamento - parâmetros obrigatórios + campo-Retorno Lancamento - retorna 200',
      { jiraKey: 'SOCT-3755', tags: ['@api', '@ceat', '@extrato'] },
      () => {

      executarRequest({
        ...consultaExtratoLancamentosParams.apenasObrigatorios,
        ...consultaExtratoLancamentosParams.camposRetornoLancamentos
      }).then((res) => {
        cy.validarStatusCode(res, 200)
        cy.validarSchemaResposta(
          'projetoContaCorrente360/extratoConta/getExtratoLancamentos200.json',
          res.body
        )
        validarExtratoLancamentos(res.body.data)
      })
    })

    it('CT11 - Validação de Retornos - validar agencia = 0 - retorna 400',
      { jiraKey: 'SOCT-3756', tags: ['@api', '@ceat', '@extrato'] },
      () => {

      executarRequest(
        consultaExtratoLancamentosParams.agenciaZero,
        true
      ).then((response) => {

        cy.validarErro400Padrao(response, [
          { key: 'Agencia', messages: ['Agência é obrigatório', 'Agência deve ser maior que zero'] }
        ])

        cy.validarSchemaResposta(
          'projetoContaCorrente360/extratoConta/erroPadrao400.json',
          response.body
        )
      })
    })

    it('CT12 - Validação de Retornos - validar periodo com formato inválido - retorna 400',
      { jiraKey: 'SOCT-3757', tags: ['@api', '@ceat', '@extrato'] },
      () => {

      executarRequest(
        consultaExtratoLancamentosParams.periodoInvalidoFormato,
        true
      ).then((response) => {

        cy.validarErro400Padrao(response, [
          { key: 'PeriodoInicial', messages: ['not valid'] },
          { key: 'PeriodoFinal', messages: ['not valid'] }
        ])

        cy.validarSchemaResposta(
          'projetoContaCorrente360/extratoConta/erroPadrao400.json',
          response.body
        )
      })
    })

    it('CT13 - Validação de Retornos - parâmetros obrigatórios + numero = 0 - retorna 400',
      { jiraKey: 'SOCT-3758', tags: ['@api', '@ceat', '@extrato'] },
      () => {

      executarRequest({
        ...consultaExtratoLancamentosParams.apenasObrigatorios,
        ...consultaExtratoLancamentosParams.numeroZero
      }, true).then((response) => {

        cy.validarErro400Padrao(response, [
          { key: 'Numero', messages: ['Numero deve ser maior que zero.'] }
        ])

        cy.validarSchemaResposta(
          'projetoContaCorrente360/extratoConta/erroPadrao400.json',
          response.body
        )
      })
    })

    it('CT14 - Validação de Retornos - parâmetros obrigatórios + numero sem registros - retorna 200 - lista vazia',
      { jiraKey: 'SOCT-3759', tags: ['@api', '@ceat', '@extrato'] },
      () => {

      executarRequest({
        ...consultaExtratoLancamentosParams.apenasObrigatorios,
        ...consultaExtratoLancamentosParams.paginaSemLancamentos
      }).then((response) => {

        cy.validarStatusCode(response, 200)
        cy.validarSchemaResposta(
          'projetoContaCorrente360/extratoConta/getExtratoCompleto200.json',
          response.body
        )

        expect(response.body.data.lancamentos).to.be.empty
      })
    })

    it('CT15 - Validação de Retornos - parâmetros obrigatórios + tamanho = 0 - retorna 400',
      { jiraKey: 'SOCT-3760', tags: ['@api', '@ceat', '@extrato'] },
      () => {

      executarRequest({
        ...consultaExtratoLancamentosParams.apenasObrigatorios,
        ...consultaExtratoLancamentosParams.tamanhoZero
      }, true).then((response) => {

        cy.validarErro400Padrao(response, [
          { key: 'Tamanho', messages: ['Tamanho da página deve ser maior que zero.'] }
        ])

        cy.validarSchemaResposta(
          'projetoContaCorrente360/extratoConta/erroPadrao400.json',
          response.body
        )
      })
    })

    it('CT16 - Validação de Retornos - parâmetros obrigatórios + tamanho acima do limite - retorna 400',
      { jiraKey: 'SOCT-3761', tags: ['@api', '@ceat', '@extrato'] },
      () => {

      executarRequest({
        ...consultaExtratoLancamentosParams.apenasObrigatorios,
        ...consultaExtratoLancamentosParams.tamanhoAcimaLimite
      }, true).then((response) => {

        cy.validarErro400Padrao(response, [
          { key: 'Tamanho', messages: ['O tamanho máximo da pagina é 50.'] }
        ])

        cy.validarSchemaResposta(
          'projetoContaCorrente360/extratoConta/erroPadrao400.json',
          response.body
        )
      })
    })

    it('CT17 - Validação de Retornos - agencia + conta inexistente - retorna 204',
      { jiraKey: 'SOCT-3762', tags: ['@api', '@ceat', '@extrato'] },
      () => {

      executarRequest(
        consultaExtratoLancamentosParams.contaInexistente,
        true
      ).then((response) => {

        cy.validarStatusCode(response, 204)
        expect(response.body).to.be.empty
      })
    })

    function executarRequest(params, failOnStatusCode = false) {

      const rota = extratoContaRoutes.consultarExtratoPorAgenciaConta
        .replace('{Agencia}', params.agencia)
        .replace('{Conta}', params.conta)

      const { agencia, conta, ...qs } = params

      return cy.requestGlobal(
        'GET',
        Cypress.env('url').ceat.projetoContaCorrente360,
        rota,
        {
          failOnStatusCode,
          qs,
          headers: {
            'x-api-documento': Cypress.env('cpfExtrato')
          },
          auth: {
            bearer: Cypress.env('authTokenCeat')
          }
        }
      )
    }

  })
})