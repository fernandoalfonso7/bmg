// @testExecutionKey=SOCT-3619

import { portabilidadeRoutes }
  from '../../../../routes/projetoContaCorrente360/portabilidade.routes'

import { obterPortabilidadeParams }
  from '../../../../support/data/projetoContaCorrente360/portabilidade/obterPortabilidade.data'

describe('CEAT - Conta Corrente 360', () => {

  context('Grupo: Portabilidade', () => {

    before(() => {
      cy.gerarTokenCeat()
    })

    beforeEach(() => {
      Cypress.env('tipoTeste', 'api')
      Cypress.env('apiProjeto', 'projetoContaCorrente360')
      Cypress.env('apiGrupo', 'portabilidade')
    })

    it('CT01 - Consultar portabilidade por CPF com dados - retorna 200', {
      jiraKey: 'SOCT-3827',
      tags: ['@api', '@ceat', '@contaCorrente360', '@portabilidade', '@smoke'] }, () => {

      const cpf = obterPortabilidadeParams.cpfComPortabilidade.inscricao

      cy.requestGlobal(
        'GET',
        Cypress.env('url').ceat.projetoContaCorrente360,
        portabilidadeRoutes.consultarPortabilidade,
        {
          headers: { inscricao: cpf },
          auth: { bearer: Cypress.env('authTokenCeat') }
        }
      ).then((response) => {

        cy.validarStatusCode(response, 200)

        cy.validarSchemaResposta(
          'projetoContaCorrente360/portabilidade/getPortabilidade200.json',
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
      tags: ['@api', '@ceat', '@portabilidade']
    }, () => {

      const cpf = obterPortabilidadeParams.cpfSemPortabilidade.inscricao

      cy.requestGlobal(
        'GET',
        Cypress.env('url').ceat.projetoContaCorrente360,
        portabilidadeRoutes.consultarPortabilidade,
        {
          headers: { inscricao: cpf },
          auth: { bearer: Cypress.env('authTokenCeat') },
          failOnStatusCode: false
        }
      ).then((response) => {

        cy.validarStatusCode(response, 422)

        cy.validarSchemaResposta(
          'projetoContaCorrente360/portabilidade/getPortabilidade422.json',
          response.body
        )

        expect(response.body.success).to.eq(false)

        // validação resiliente para inconsistência da API
        expect(response.body.data).to.be.oneOf([null, undefined])

        expect(response.body.notifications).to.be.an('array')

        // valida mensagem
        expect(response.body.notifications[0].messages[0])
          .to.eq('Não há portabilidades para o CPF informado.')
      })
    })


    it('CT03 - Consultar portabilidade por CPF inválido - retorna 400', {
      jiraKey: 'SOCT-3829',
      tags: ['@api', '@ceat', '@portabilidade'] }, () => {

      const cpf = obterPortabilidadeParams.cpfInvalido.inscricao

      cy.requestGlobal(
        'GET',
        Cypress.env('url').ceat.projetoContaCorrente360,
        portabilidadeRoutes.consultarPortabilidade,
        {
          headers: { inscricao: cpf },
          auth: { bearer: Cypress.env('authTokenCeat') },
          failOnStatusCode: false
        }
      ).then((response) => {

        cy.validarStatusCode(response, 400)

        cy.validarSchemaResposta(
          'projetoContaCorrente360/portabilidade/getPortabilidade400.json',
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