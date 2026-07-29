const X_API_DOCUMENTO = '10140265635'

export const consultaExtratoLancamentosParams = {
  documento: X_API_DOCUMENTO,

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
  },

  // CT11 – agencia igual a zero
  agenciaZero: {
  agencia: '0',
  conta: '60171648',
  periodoInicial: '2025-02-01',
  periodoFinal: '2025-02-28'
  },

  // CT12 – periodo inválido (formato incorreto)
  periodoInvalidoFormato: {
  agencia: '89',
  conta: '60171648',
  periodoInicial: '2025-02-',
  periodoFinal: '2025-02-'
  },

  // CT13 – filtro numero inválido (zero)
  numeroZero: {
  numero: 0
  },

  // CT14 – pagina sem lancamentos (numero maior que totalPaginas)
  paginaSemLancamentos: {
  numero: 2
  },

  // CT15 – filtro tamanho inválido (zero)
  tamanhoZero: {
  tamanho: 0
  },

  // CT16 – filtro tamanho acima do limite máximo
  tamanhoAcimaLimite: {
  tamanho: 100
  },

  // CT17 – agencia + conta inexistente
  contaInexistente: {
  agencia: '12',
  conta: '9999999',
  periodoInicial: '2025-02-01',
  periodoFinal: '2025-02-28'
}


}