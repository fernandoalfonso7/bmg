// @testExecutionKey=SOCT-3619

import { informeRendimentoRoutes }
  from '../../../../routes/ceat-conta-corrente-360-bff/informeRendimento.routes'

import { buscarInformeRendimentosParams }
  from '../../../../support/data/ceat-conta-corrente-360-bff/informeRendimento/geraInformeRendimento.data'

describe('CEAT - Conta Corrente 360', () => {

  context('Grupo: Informe de Rendimentos', () => {

    before(() => {
      cy.gerarTokenCeat()
    })

    beforeEach(() => {
      Cypress.env('tipoTeste', 'api')
      Cypress.env('apiProjeto', 'ceat-conta-corrente-360-bff')
      Cypress.env('apiGrupo', 'informeRendimento')
    })

    const montarHeadersInforme = (params) => ({
      'Cpf-Cnpj': params.cpfCnpj,
      'Agencia': params.agencia,
      'Conta-Corrente': params.contaCorrente,
      'Ano': params.ano
    })

    it('CT001 - Buscar informe de rendimentos por agência válida, conta válida e CPF válido com dados - retorna 200',
      { jiraKey: 'SOCT-4130', tags: ['@regressivo-contaCorrente360', '@smoke', '@ceat-conta-corrente-360-bff'] }, () => {

        const params = buscarInformeRendimentosParams.validoComDados

        cy.requestGlobal('GET',
          Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
          informeRendimentoRoutes.buscarInformeRendimentos,
          {
            headers: montarHeadersInforme(params),
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.log(`API INFORME RENDIMENTOS :: CT001 - status: ${response.status}`)

          cy.validarStatusCode(response, 200)

          cy.validarSchemaResposta(
            'ceat-conta-corrente-360-bff/informeRendimento/getInformeRendimento200.json',
            response.body
          )

          expect(response.body.success).to.eq(true)
          expect(response.body.data.nome).to.include('.pdf')

          cy.validarPdfBase64(response.body.data.conteudo)
        })
      })

    it('CT002 - Buscar informe de rendimentos com CPF que não pertence a agência e conta - retorna 200',
      { jiraKey: 'SOCT-4131', tags: ['@regressivo-contaCorrente360', '@smoke', '@ceat-conta-corrente-360-bff'] }, () => {

        const params = buscarInformeRendimentosParams.naoPertenceCpf

        cy.requestGlobal('GET',
          Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
          informeRendimentoRoutes.buscarInformeRendimentos,
          {
            headers: montarHeadersInforme(params),
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.log(`API INFORME RENDIMENTOS :: CT002 - status: ${response.status}`)

          cy.validarStatusCode(response, 200)

          cy.validarSchemaResposta(
            'ceat-conta-corrente-360-bff/informeRendimento/getInformeRendimento200.json',
            response.body
          )

          expect(response.body.success).to.eq(true)

          cy.validarPdfBase64(response.body.data.conteudo)
        })
      })

    it('CT003 - Buscar informe de rendimentos com CNPJ que não pertence a agência e conta - retorna 200',
      { jiraKey: 'SOCT-4132', tags: ['@regressivo-contaCorrente360', '@smoke', '@ceat-conta-corrente-360-bff'] }, () => {

        const params = buscarInformeRendimentosParams.naoPertenceCnpj

        cy.requestGlobal('GET',
          Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
          informeRendimentoRoutes.buscarInformeRendimentos,
          {
            headers: montarHeadersInforme(params),
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((response) => {

          cy.log(`API INFORME RENDIMENTOS :: CT003 - status: ${response.status}`)

          cy.validarStatusCode(response, 200)

          cy.validarSchemaResposta(
            'ceat-conta-corrente-360-bff/informeRendimento/getInformeRendimento200.json',
            response.body
          )

          expect(response.body.success).to.eq(true)

          cy.validarPdfBase64(response.body.data.conteudo)
        })
      })

    it('CT004 - Buscar informe de rendimentos com parâmetros válidos CPF sem dados - retorna 204',
      { jiraKey: 'SOCT-4133', tags: ['@regressivo-contaCorrente360'] }, () => {

        const params = buscarInformeRendimentosParams.semDadosCpf

        cy.requestGlobal('GET',
          Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
          informeRendimentoRoutes.buscarInformeRendimentos,
          {
            headers: montarHeadersInforme(params),
            auth: { bearer: Cypress.env('authTokenCeat') },
            failOnStatusCode: false
          }
        ).then((response) => {

          cy.log(`API INFORME RENDIMENTOS :: CT004 - status: ${response.status}`)

          cy.validarStatusCode(response, 204)

          cy.validarSchemaResposta(
            null,
            response.body,
            response.status
          )
        })
      })

    it('CT005 - Buscar informe de rendimentos com parâmetros válidos CNPJ sem dados - retorna 204',
      { jiraKey: 'SOCT-4134', tags: ['@regressivo-contaCorrente360'] }, () => {

        const params = buscarInformeRendimentosParams.semDadosCnpj

        cy.requestGlobal('GET',
          Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
          informeRendimentoRoutes.buscarInformeRendimentos,
          {
            headers: montarHeadersInforme(params),
            auth: { bearer: Cypress.env('authTokenCeat') },
            failOnStatusCode: false
          }
        ).then((response) => {

          cy.log(`API INFORME RENDIMENTOS :: CT005 - status: ${response.status}`)

          cy.validarStatusCode(response, 204)

          cy.validarSchemaResposta(
            null,
            response.body,
            response.status
          )
        })
      })

    it('CT006 - Buscar informe de rendimentos com parâmetros inválidos - retorna 400',
      { jiraKey: 'SOCT-4135', tags: ['@regressivo-contaCorrente360'] }, () => {

        const params = buscarInformeRendimentosParams.parametrosInvalidos

        cy.requestGlobal('GET',
          Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
          informeRendimentoRoutes.buscarInformeRendimentos,
          {
            headers: montarHeadersInforme(params),
            auth: { bearer: Cypress.env('authTokenCeat') },
            failOnStatusCode: false
          }
        ).then((response) => {

          cy.log(`API INFORME RENDIMENTOS :: CT006 - status: ${response.status}`)

          cy.validarErro400Padrao(response, [
            { key: 'CpfCnpj', messages: ['Cpf/Cnpj Invalido.'] },
            { key: 'Ano', messages: ['Ano deve estar no formato YYYY.'] },
            { key: 'Agencia', messages: ['Agencia deve ser maior que zero.'] },
            { key: 'ContaCorrente', messages: ['ContaCorrente deve ser maior que zero.'] }
          ])

          cy.validarSchemaResposta(
            'ceat-conta-corrente-360-bff/informeRendimento/getInformeRendimento400.json',
            response.body
          )
        })
      })

    it('CT007 - Buscar informe de rendimentos com agência maior que 4 dígitos - retorna 400',
      { jiraKey: 'SOCT-4136', tags: ['@regressivo-contaCorrente360'] }, () => {

        const params = buscarInformeRendimentosParams.agenciaInvalida

        cy.requestGlobal('GET',
          Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
          informeRendimentoRoutes.buscarInformeRendimentos,
          {
            headers: montarHeadersInforme(params),
            auth: { bearer: Cypress.env('authTokenCeat') },
            failOnStatusCode: false
          }
        ).then((response) => {

          cy.log(`API INFORME RENDIMENTOS :: CT007 - status: ${response.status}`)

          cy.validarErro400Padrao(response, [
            { key: 'Agencia', messages: ['Agencia deve ter no maximo 4 digitos.'] }
          ])

          cy.validarSchemaResposta(
            'ceat-conta-corrente-360-bff/informeRendimento/getInformeRendimento400.json',
            response.body
          )
        })
      })

  })
})