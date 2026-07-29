// @testExecutionKey=SOCT-3619

import { infracaoPixRoutes }
  from '../../../../routes/ceat-conta-corrente-360-bff/infracaoPix.routes'

import { criarInfracaoPixParams }
  from '../../../../support/data/ceat-conta-corrente-360-bff/infracaoPix/criarInfracaoPix.data'

describe('CEAT - Conta Corrente 360', () => {

  context('Grupo: Infracao Pix - Criacao', () => {

    before(() => {
      cy.gerarTokenCeat()
      cy.autenticarCpf()
    })

    beforeEach(() => {
      Cypress.env('tipoTeste', 'api')
      Cypress.env('apiProjeto', 'ceat-conta-corrente-360-bff')
      Cypress.env('apiGrupo', 'infracao-pix')
    })

    it('CT01 - Criar infração Pix com dados válidos - retorna 200',
      { jiraKey: 'SOCT-4262', tags: ['@regressivo-contaCorrente360', '@smoke', '@ceat-conta-corrente-360-bff'] }, () => {

        const massa = criarInfracaoPixParams.dadosValidos

        cy.criarInfracaoPix(massa).then(({ response }) => {

          cy.validarStatusCode(response, 200)

          cy.validarSchemaResposta(
            'ceat-conta-corrente-360-bff/infracaoPix/postInfracaoPix200.json',
            response.body
          )

          expect(response.body.success).to.eq(true)

          cy.log('Criação de Infração do Pix com sucesso')
        })
      })

    it('CT02 - Criar infração Pix com payload vazio - retorna 400',
      { jiraKey: 'SOCT-4263', tags: ['@regressivo-contaCorrente360'] },
      () => {

      const massa = criarInfracaoPixParams.dadosVazios

      cy.requestGlobal(
        'POST',
        Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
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

        cy.validarSchemaResposta(
          'ceat-conta-corrente-360-bff/infracaoPix/postInfracaoPix400.json',
          response.body
        )

        expect(response.body.success).to.eq(false)
        expect(response.body.code).to.eq(400)

        cy.validarErro400Padrao(response, [
          {
            key: 'Reportado',
            messages: [
              'The Reportado field is required.',
              'O campo Reportado é obrigatorio.'
            ]
          },
          {
            key: 'DataAbertura',
            messages: [
              'O campo DataAbertura é obrigatorio.'
            ]
          },
          {
            key: 'TipoInfracao',
            messages: [
              'The TipoInfracao field is required.',
              'O campo TipoInfracao é obrigatorio.'
            ]
          },
          {
            key: 'TipoSituacao',
            messages: [
              'The TipoSituacao field is required.',
              'O campo TipoSituacao é obrigatorio.'
            ]
          },
          {
            key: 'IdempotencyId',
            messages: [
              'O campo IdempotencyId é obrigatorio.'
            ]
          },
          {
            key: 'SistemaOrigem',
            messages: [
              'The SistemaOrigem field is required.'
            ]
          },
          {
            key: 'DetalhesInfracao',
            messages: [
              'The DetalhesInfracao field is required.',
              'O campo DetalhesInfracao é obrigatorio.'
            ]
          },
          {
            key: 'ResultadoTransacao',
            messages: [
              'The ResultadoTransacao field is required.',
              'O campo resultadoTransacao é obrigatorio.'
            ]
          },
          {
            key: 'ResponsavelAbertura',
            messages: [
              'The ResponsavelAbertura field is required.',
              'O campo ResponsavelAbertura é obrigatorio.'
            ]
          },
          {
            key: 'IdentificadorFimaFim',
            messages: [
              'The IdentificadorFimaFim field is required.',
              'O campo IdentificadorFimaFim é obrigatorio.'
            ]
          },
          {
            key: 'InscricaoTitular',
            messages: [
              'The InscricaoTitular field is required.',
              'InscricaoTitular invalido.'
            ]
          }
        ])
      })
    })

    it('CT03 - Criar infração Pix com idempotencyId duplicado - retorna 422',
      { jiraKey: 'SOCT-4264', tags: ['@regressivo-contaCorrente360'] },
      () => {


    const massa = {
      ...criarInfracaoPixParams.dadosDuplicados,
      dataAbertura: new Date(
        Date.now() - 3 * 60 * 60 * 1000
      ).toISOString()
    }


      cy.requestGlobal(
        'POST',
        Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
        infracaoPixRoutes.criarInfracaoPix,
        {
          body: massa,
          auth: {
            bearer: Cypress.env('authTokenCeat')
          },
          failOnStatusCode: false
        }
      ).then((response) => {

        // ✅ Status + contrato
        cy.validarStatusCode(response, 422)

        cy.validarSchemaResposta(
          'ceat-conta-corrente-360-bff/infracaoPix/postInfracaoPix422.json',
          response.body
        )

        expect(response.body.success).to.eq(false)
        expect(response.body.code).to.eq(422)

        // ✅ Validação padrão 422 (contrato + conteúdo)
        cy.validarErro422Padrao(response, [
          {
            key: 'IdempotencyIdDuplicate',
            messages: [`IdempotencyId ${massa.idempotencyId}`]
          }
        ])

        cy.log('Validação de idempotência duplicada realizada com sucesso')
      })
    })

    it('CT04 - Criar infração Pix com inscricaoTitular inválida - retorna 400',
      { jiraKey: 'SOCT-4265', tags: ['@regressivo-contaCorrente360'] },
      () => {

      const massa = {
        ...criarInfracaoPixParams.dadosInscricaoInvalida,
        dataAbertura: new Date().toISOString()
      }

      cy.requestGlobal(
        'POST',
        Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
        infracaoPixRoutes.criarInfracaoPix,
        {
          body: massa,
          auth: {
            bearer: Cypress.env('authTokenCeat')
          },
          failOnStatusCode: false
        }
      ).then((response) => {

        // ✅ Status
        cy.validarStatusCode(response, 400)

        expect(response.body.success).to.eq(false)
        expect(response.body.code).to.eq(400)

        // ✅ Validação padrão 400 (contrato + conteúdo)
        cy.validarErro400Padrao(response, [
          {
            key: 'InscricaoTitular',
            messages: ['InscricaoTitular invalido.']
          }
        ])

        cy.log('Validação de inscrição inválida realizada com sucesso')
      })
    })

  })

})