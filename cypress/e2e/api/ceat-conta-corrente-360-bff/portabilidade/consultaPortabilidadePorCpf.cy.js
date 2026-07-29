// @testExecutionKey=SOCT-3619

import { portabilidadeRoutes }
  from '../../../../routes/ceat-conta-corrente-360-bff/portabilidade.routes'

import { obterPortabilidadeParams }
  from '../../../../support/data/ceat-conta-corrente-360-bff/portabilidade/obterPortabilidade.data'

describe('CEAT - Conta Corrente 360', () => {

  context('Grupo: Portabilidade', () => {

    before(() => {
      cy.gerarTokenCeat()
    })

    beforeEach(() => {
      Cypress.env('tipoTeste', 'api')
      Cypress.env('apiProjeto', 'ceat-conta-corrente-360-bff')
      Cypress.env('apiGrupo', 'portabilidade')
    })

    it('CT01 - Consultar portabilidade por CPF com dados - retorna 200', {
      jiraKey: 'SOCT-3827',
      tags: ['@regressivo-contaCorrente360', '@smoke', '@ceat-conta-corrente-360-bff'] }, () => {

      const cpf = obterPortabilidadeParams.cpfComPortabilidade.inscricao

      cy.requestGlobal(
        'GET',
        Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
        portabilidadeRoutes.consultarPortabilidade,
        {
          headers: { inscricao: cpf },
          auth: { bearer: Cypress.env('authTokenCeat') }
        }
      ).then((response) => {

        cy.validarStatusCode(response, 200)

        cy.validarSchemaResposta(
          'ceat-conta-corrente-360-bff/portabilidade/getPortabilidade200.json',
          response.body
        )

        const data = response.body.data

        expect(response.body.success).to.eq(true)
        expect(data.cpf).to.eq(cpf)

        // validações essenciais
        expect(data.portabilidadesSolicitadas).to.be.an('array')
        expect(data.portabilidadesAtaques).to.be.an('array')

        // valida estrutura mínima quando houver dados
        if (data.portabilidadesAtaques.length > 0) {

          const item = data.portabilidadesAtaques[0]

          expect(item).to.include.all.keys([
            'empregadorCnpjCpf',
            'empregadorNome',
            'bancoPagamentoCnpj',
            'bancoPagamentoIspb',
            'dataAberturaConta'
          ])

        }
      })
    })


    it('CT02 - Consultar portabilidade por CPF sem dados - retorna 422', {
      jiraKey: 'SOCT-3828',
      tags: ['@regressivo-contaCorrente360']
    }, () => {

      const cpf = obterPortabilidadeParams.cpfSemPortabilidade.inscricao

      cy.requestGlobal(
        'GET',
        Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
        portabilidadeRoutes.consultarPortabilidade,
        {
          headers: { inscricao: cpf },
          auth: { bearer: Cypress.env('authTokenCeat') },
          failOnStatusCode: false
        }
      ).then((response) => {

        cy.validarStatusCode(response, 422)

        cy.validarSchemaResposta(
          'ceat-conta-corrente-360-bff/portabilidade/getPortabilidade422.json',
          response.body
        )

        expect(response.body.success).to.eq(false)

        expect(response.body.data).to.be.oneOf([null, undefined])

        cy.validarErro422Padrao(response, [
          {
            key: 'PortabilidadeSalarioResponse',
            messages: ['Não há portabilidades para o CPF informado.']
          }
        ])
      })
    })


    it('CT03 - Consultar portabilidade por CPF inválido - retorna 400', {
      jiraKey: 'SOCT-3829',
      tags: ['@regressivo-contaCorrente360'] }, () => {

      const cpf = obterPortabilidadeParams.cpfInvalido.inscricao

      cy.requestGlobal(
        'GET',
        Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
        portabilidadeRoutes.consultarPortabilidade,
        {
          headers: { inscricao: cpf },
          auth: { bearer: Cypress.env('authTokenCeat') },
          failOnStatusCode: false
        }
      ).then((response) => {

        cy.validarStatusCode(response, 400)

        cy.validarSchemaResposta(
          'ceat-conta-corrente-360-bff/portabilidade/getPortabilidade400.json',
          response.body
        )

        cy.validarErro400Padrao(response, [
          {
            key: 'Inscricao',
            messages: ['CPF invalido']
          }
        ])
      })
    })

  })
})