Cypress.Commands.add('criarTransacaoPix', () => {

  const baseUrl = Cypress.env('url')?.pixApi
  const pagamentoEndpoint = Cypress.env('pix')?.pagamentoEndpoint

  return cy.gerarUUID().then((uuid) => {

    return cy.gerarTokenPix().then((tokenPix) => {

      return cy.request({
        method: 'POST',
        url: `${baseUrl}${pagamentoEndpoint}`,
        headers: {
          Authorization: `Bearer ${tokenPix}`,
          cpf: '22497634882',
          idempotencyId: uuid,
          'Content-Type': 'application/json'
        },
        body: {
          valorTransacao: 1.00,
          iniciacaoFormulario: 'MANU',
          finalidadeTransacao: 'IPAY',
          tipoInstrucao: 'PAGPRI',
          prioridadeInstrucao: 'HIGH',
          dadosDebito: {
            inscricao: '22497634882',
            nome: 'HELOISA NOVAES',
            tipoPessoa: 'PF',
            contaDebito: {
              agencia: '44',
              numeroConta: '112151529',
              idTipoConta: 19,
              tipoConta: 'CACC'
            }
          },
          dadosCredito: {
            InstituicaoIspb: 61186680,
            NomeInstituicao: 'BCO BMG S.A.',
            nome: 'MARCELO COSTELA',
            inscricao: '50461287994',
            contaCredito: {
              agencia: '44',
              numeroConta: '112163909',
              tipoConta: 'CACC'
            }
          },
          historicoComplemento: 'string',
          identificadorReconciliacaoRecebedor: null,
          informacaoAdicional: 'Teste automatizado Cypress',
          instituicaoIniciante: null,
          valoresTransacaoDetalhes: null,
          agenteRetirada: null,
          canal: '5'
        },
        failOnStatusCode: false
      }).then((response) => {

        if (response.status !== 200) {

          cy.log(`Erro ao criar Transação Pix | Status: ${response.status}`)

          if (response.body?.details?.length) {
            cy.log(`Código: ${response.body.details[0].code}`)
            cy.log(`Mensagem: ${response.body.details[0].message}`)
          }

          throw new Error(
            `Erro transação PIX | Status: ${response.status} | ${
              response.body?.details?.[0]?.message || 'Sem mensagem'
            }`
          )
        }

        cy.log('Criação de Transação do Pix com sucesso')

        expect(response.body.content.identificadorFimAFim).to.exist
        expect(response.body.content.identificadorTransacao).to.exist

        return cy.wrap({
          uuid,
          tokenPix,
          pagamento: response.body
        }, { log: false })

      })

    })

  })

})