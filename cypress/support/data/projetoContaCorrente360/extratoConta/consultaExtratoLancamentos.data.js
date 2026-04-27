export const consultaExtratoLancamentosParams = {

  // CT01 – apenas obrigatórios
  apenasObrigatorios: {
    agencia: '89',
    conta: '60171648',
    periodoInicial: '2025-02-01',
    periodoFinal: '2025-02-28'
  },

  // CT02 – filtro por tipo Débito
  tipoDebito: {
    'tipo-lancamento': 'Debito'
  },

    // CT03 – filtro por tipo Credito
  tipoCredito: {
    'tipo-lancamento': 'Credito'
  },

  // CT04 – filtro por tipo numero
  paginaNumeroUm: {    
  numero: 1  
  },

  // CT05 – filtro por tipo tamanho
  tamanhoUm: {
  tamanho: 1
  },

  // CT06 – filtro por tipo ordenacao Asc
  ordenacaoAsc: {
    ordenacao: ['DataAsc']
  },

  // CT07 – filtro por tipo ordenacao Desc
  ordenacaoDesc: {
  ordenacao: ['DataDesc']
  },


  // CT08 – filtro por tipo campos-retorno - DadosConta
  camposRetornoDadosConta: {
    'campos-retorno': ['DadosConta']
  },

  // CT09 – filtro por tipo campos-retorno - Saldo
  camposRetornoSaldo: {
    'campos-retorno': ['Saldo']
  },

  // CT10 – filtro por tipo campos-retorno - Lancamentos
  camposRetornoLancamentos: {
  'campos-retorno': ['Lancamentos']
  }




}