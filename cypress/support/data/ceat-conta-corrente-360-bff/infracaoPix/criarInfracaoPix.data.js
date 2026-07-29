export const criarInfracaoPixParams = {

  // ✅ CT01 – Dados válidos
  dadosValidos: {
    sistemaOrigem: 'IntegrAll',
    tipoInfracao: 'REFUND_REQUEST',
    tipoSituacao: 'SCAM',
    detalhesInfracao: 'Teste automatizado',
    reportado: 'DEBITED_PARTICIPANT',
    resultadoTransacao: 'SETTLED',
    responsavelAbertura: 'responsavel teste',
    nomeCliente: 'nome teste',
    inscricaoTitular: '22497634882'
  },

  // ✅ CT02 – Payload vazio
  dadosVazios: {},

  // ✅ CT03 – Idempotency duplicado (payload completo)
  dadosDuplicados: {
    idempotencyId: '98b2a726-ab4f-4a24-9ab5-8c8872b2b2c3',
    sistemaOrigem: 'IntegrAll',
    tipoInfracao: 'REFUND_REQUEST',
    tipoSituacao: 'SCAM',
    detalhesInfracao: 'Teste automatizado',
    identificadorFimaFim: 'E61186680202605132025lWJ484vaVLF',
    reportado: 'DEBITED_PARTICIPANT',
    resultadoTransacao: 'SETTLED',
    responsavelAbertura: 'responsavel teste',
    nomeCliente: 'nome teste',
    inscricaoTitular: '22497634882'
  },

  // ✅ CT04 – Inscrição inválida (payload completo)
  dadosInscricaoInvalida: {
    idempotencyId: 'a6f2d9b1-7c3e-4d8a-9b5f-1e2c7a6d3f9b',
    sistemaOrigem: 'IntegrAll',
    tipoInfracao: 'REFUND_REQUEST',
    tipoSituacao: 'SCAM',
    detalhesInfracao: 'Teste automatizado',
    identificadorFimaFim: 'E61186680202606012100xvJg0HrwUZu',
    reportado: 'DEBITED_PARTICIPANT',
    resultadoTransacao: 'SETTLED',
    responsavelAbertura: 'responsavel teste',
    nomeCliente: 'nome teste',
    inscricaoTitular: '12345678900' // inválido
  }

}