export const criarInfracaoPixParams = {

  dadosValidos: {
    sistemaOrigem: 'IntegrAll',
    tipoInfracao: 'REFUND_REQUEST',
    tipoSituacao: 'SCAM',
    detalhesInfracao: 'Teste automatizado',
    reportado: 'DEBITED_PARTICIPANT',
    resultadoTransacao: 'SETTLED',
    responsavelAbertura: 'responsavel teste',
    nomeCliente: 'nome teste'
  },

  // CT03 – idempotency duplicado
  dadosDuplicados: {
    idempotencyId: '98b2a726-ab4f-4a24-9ab5-8c8872b2b2c3',
    sistemaOrigem: 'IntegrAll',
    tipoInfracao: 'REFUND_REQUEST',
    tipoSituacao: 'SCAM',
    detalhesInfracao: 'Teste automatizado',
    identificadorFimaFim: 'E61186680202605132025lWJ484vaVLF',
    dataAbertura: '2026-05-13T20:25:52.743Z',
    reportado: 'DEBITED_PARTICIPANT',
    resultadoTransacao: 'SETTLED',
    responsavelAbertura: 'responsavel teste',
    nomeCliente: 'nome teste'
  }

}