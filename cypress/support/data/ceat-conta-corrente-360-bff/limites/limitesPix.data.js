/**
 * Dados do grupo "limitesPix"
 * Projeto: CEAT - Conta Corrente 360
 */
export const limitesPixParams = {

  // CT001 - parâmetros válidos com dados
  cenarioValidoComDados: {
    tipoPagamento: 'Programmed',
    tipoPessoa: 'All',
    titularidade: 'All',
    numeroConta: '60214942',
    agencia: 89
  },

  // CT002 - parâmetros válidos sem dados
  cenarioValidoSemDados: {
    tipoPagamento: 'Instant',
    tipoPessoa: 'All',
    titularidade: 'All',
    numeroConta: '60214942',
    agencia: 89
  },

  // CT003 - parâmetros não preenchidos
  cenarioParametrosNaoPreenchidos: {
    tipoPagamento: null,
    tipoPessoa: null,
    titularidade: null,
    numeroConta: null,
    agencia: null
  },

  // CT004 - agência inválida
  cenarioAgenciaInvalida: {
    tipoPagamento: 'Programmed',
    tipoPessoa: 'All',
    titularidade: 'All',
    numeroConta: '60214942',
    agencia: 89123
  },

  // CT005 - conta inválida
  cenarioContaInvalida: {
    tipoPagamento: 'Programmed',
    tipoPessoa: 'All',
    titularidade: 'All',
    numeroConta: '602',
    agencia: 89
  }

}