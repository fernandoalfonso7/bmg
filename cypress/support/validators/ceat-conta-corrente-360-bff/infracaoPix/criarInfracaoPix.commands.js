import { infracaoPixRoutes }
from '../../../../routes/ceat-conta-corrente-360-bff/infracaoPix.routes'

Cypress.Commands.add('criarInfracaoPix', (massa, options = {}) => {

  return cy.criarTransacaoPix().then((transacao) => {

    const identificadorFimaFim =
      transacao.pagamento.content.identificadorFimAFim

    const identificadorTransacao =
      transacao.pagamento.content.identificadorTransacao

    const idempotencyId =
      options.idempotencyId || identificadorTransacao

    const dataAberturaAtual = new Date(
      Date.now() - 3 * 60 * 60 * 1000
    ).toISOString()

    cy.log(`ID Transacao: ${identificadorTransacao}`)
    cy.log(`ID Fim-a-Fim: ${identificadorFimaFim}`)
    cy.log(`IdempotencyId: ${idempotencyId}`)

    expect(identificadorTransacao).to.eq(idempotencyId)

    const body = {
      idempotencyId,
      sistemaOrigem: massa.sistemaOrigem,
      tipoInfracao: massa.tipoInfracao,
      tipoSituacao: massa.tipoSituacao,
      detalhesInfracao: massa.detalhesInfracao,
      identificadorFimaFim,
      dataAbertura: dataAberturaAtual,
      reportado: massa.reportado,
      resultadoTransacao: massa.resultadoTransacao,
      responsavelAbertura: massa.responsavelAbertura,
      nomeCliente: massa.nomeCliente,
      inscricaoTitular: massa.inscricaoTitular
    }

    return cy.requestGlobal(
      'POST',
      Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
      infracaoPixRoutes.criarInfracaoPix,
      {
        body,
        auth: {
          bearer: Cypress.env('authTokenCeat')
        }
      }
    ).then((response) => {
      console.log('response:', response)

      return {
        response,
        identificadorFimaFim,
        identificadorTransacao,
        idempotencyId,
        dataAbertura: dataAberturaAtual
      }
    })

  })

})