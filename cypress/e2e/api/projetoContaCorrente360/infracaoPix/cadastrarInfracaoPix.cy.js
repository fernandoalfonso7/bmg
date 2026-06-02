// @testExecutionKey=SOCT-3619

import { infracaoPixRoutes }
  from '../../../../routes/projetoContaCorrente360/infracaoPix.routes'

import { criarInfracaoPixParams }
  from '../../../../support/data/projetoContaCorrente360/infracaoPix/criarInfracaoPix.data'

describe('CEAT - Conta Corrente 360', () => {

  context('Grupo: Infracao Pix - Criacao', () => {

    before(() => {
      cy.gerarTokenCeat()
    })

    beforeEach(() => {
      Cypress.env('tipoTeste', 'api')
      Cypress.env('apiProjeto', 'projetoContaCorrente360')
      Cypress.env('apiGrupo', 'infracao-pix')
    })

    it('CT01 - Criar infração Pix com dados válidos - retorna 200',
      { jiraKey: 'SOCT-4262', tags: ['@api', '@ceat', '@infracaoPix'] }, () => {

        const massa = criarInfracaoPixParams.dadosValidos

        cy.criarInfracaoPix(massa).then(({ response }) => {

          cy.validarStatusCode(response, 200)

          cy.validarSchemaResposta(
            'projetoContaCorrente360/infracaoPix/postInfracaoPix200.json',
            response.body
          )

          expect(response.body.success).to.eq(true)

          cy.log('Criação de Infração do Pix com sucesso')
        })
      })

    it('CT02 - Criar infração Pix com payload vazio - retorna 400',
      { jiraKey: 'SOCT-4263', tags: ['@api', '@ceat', '@infracaoPix'] }, () => {

        const massa = criarInfracaoPixParams.dadosVazios

        cy.requestGlobal(
          'POST',
          Cypress.env('url').ceat.projetoContaCorrente360,
          infracaoPixRoutes.criarInfracaoPix,
          {
            body: massa,
            auth: {
              bearer: Cypress.env('authTokenCeat')
            }
          }
        ).then((response) => {

          cy.validarStatusCode(response, 400)

          cy.validarSchemaResposta(
            'projetoContaCorrente360/infracaoPix/postInfracaoPix400.json',
            response.body
          )

          expect(response.body.success).to.eq(false)
          expect(response.body.code).to.eq(400)

          const keys = response.body.notifications.map(n => n.key)

          expect(keys).to.include('Reportado')
          expect(keys).to.include('DataAbertura')
          expect(keys).to.include('TipoInfracao')
          expect(keys).to.include('TipoSituacao')
          expect(keys).to.include('IdempotencyId')
          expect(keys).to.include('SistemaOrigem')
          expect(keys).to.include('DetalhesInfracao')
          expect(keys).to.include('ResultadoTransacao')
          expect(keys).to.include('ResponsavelAbertura')
          expect(keys).to.include('IdentificadorFimaFim')
          expect(keys).to.include('InscricaoTitular')
        })
      })

    it('CT03 - Criar infração Pix com idempotencyId duplicado - retorna 422',
      { jiraKey: 'SOCT-4264', tags: ['@api', '@ceat', '@infracaoPix'] }, () => {

        const massa = {
          ...criarInfracaoPixParams.dadosDuplicados,
          dataAbertura: new Date().toISOString()
        }

        cy.requestGlobal(
          'POST',
          Cypress.env('url').ceat.projetoContaCorrente360,
          infracaoPixRoutes.criarInfracaoPix,
          {
            body: massa,
            auth: {
              bearer: Cypress.env('authTokenCeat')
            },
            failOnStatusCode: false
          }
        ).then((response) => {

          cy.validarStatusCode(response, 422)

          cy.validarSchemaResposta(
            'projetoContaCorrente360/infracaoPix/postInfracaoPix422.json',
            response.body
          )

          expect(response.body.success).to.eq(false)
          expect(response.body.code).to.eq(422)

          const notification = response.body.notifications[0]

          expect(notification.key).to.eq('IdempotencyIdDuplicate')
          expect(notification.messages[0]).to.contain(massa.idempotencyId)

          cy.log('Validação de idempotência duplicada realizada com sucesso')
        })
      })

    it('CT04 - Criar infração Pix com inscricaoTitular inválida - retorna 400',
      { jiraKey: 'SOCT-4265', tags: ['@api', '@ceat', '@infracaoPix'] }, () => {

        const massa = {
          ...criarInfracaoPixParams.dadosInscricaoInvalida,
          dataAbertura: new Date().toISOString()
        }

        cy.requestGlobal(
          'POST',
          Cypress.env('url').ceat.projetoContaCorrente360,
          infracaoPixRoutes.criarInfracaoPix,
          {
            body: massa,
            auth: {
              bearer: Cypress.env('authTokenCeat')
            },
            failOnStatusCode: false
          }
        ).then((response) => {

          cy.validarStatusCode(response, 400)

          expect(response.body.success).to.eq(false)
          expect(response.body.code).to.eq(400)

          const notification = response.body.notifications.find(
            n => n.key === 'InscricaoTitular'
          )

          expect(notification).to.exist
          expect(notification.messages[0]).to.contain('invalido')

          cy.log('Validação de inscrição inválida realizada com sucesso')
        })
      })

  })

})