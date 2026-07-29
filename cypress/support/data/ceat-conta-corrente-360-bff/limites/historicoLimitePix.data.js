/**
 * Dados do grupo "historicoLimitePix"
 * Projeto: CEAT - Conta Corrente 360
 */
export const historicoLimitePixParams = {

  // CT001 - Consulta com todos os parametros validos - retorna 200
  cenarioValidoComDados: {
    inscricao: '73099515906',
    tipoLimite: 'ClientGlobal',
    numeroConta: '112003277',
    agencia: '89',
    dataInicio: '2026-04-10',
    dataFim: '2026-04-10',
    tamanhoPagina: 1,
    numeroPagina: 1
  },

  // CT002 - Consulta apenas com inscricao valida - retorna 200
  cenarioSomenteInscricao: {
    inscricao: '73099515906'
  },

  // CT003 - Consulta com tipo-limite ClientGlobal - retorna 200
  cenarioClientGlobal: {
    inscricao: '73099515906',
    tipoLimite: 'ClientGlobal',
    numeroConta: '112003277',
    agencia: '89'
  },

  // CT004 - Consulta com tipo-limite ClientFavored - retorna 200
  cenarioClientFavored: {
    inscricao: '73099515906',
    tipoLimite: 'ClientFavored',
    numeroConta: '112003277',
    agencia: '89'
  },

  // CT005 - Consulta com limite de tamanho-paginacao - retorna 200
  cenarioPaginacaoMaxima: {
    inscricao: '73099515906',
    numeroConta: '112003277',
    agencia: '89',
    tamanhoPagina: 100,
    numeroPagina: 1
  },

  // CT006 - Consulta com inscricao valida sem historico - retorna 204
  cenarioSemHistorico: {
    inscricao: '01086631404'
  },

  // CT007 - Consulta com conta inexistente - retorna 204
  cenarioContaInexistente: {
    inscricao: '73099515906',
    numeroConta: '999999999',
    agencia: '89'
  },

  // CT008 - Consulta com agencia inexistente - retorna 204
  cenarioAgenciaInexistente: {
    inscricao: '73099515906',
    numeroConta: '112003277',
    agencia: '0000'
  },

  // CT009 - Consulta com tipo sem dados - retorna 204
  cenarioTipoSemDados: {
    inscricao: '73099515906',
    tipoLimite: 'UnregisteredRecipient',
    numeroConta: '112003277',
    agencia: '89'
  },

  // CT010 - Consulta com periodo sem dados - retorna 204
  cenarioPeriodoSemDados: {
    inscricao: '73099515906',
    dataInicio: '2020-01-01',
    dataFim: '2020-12-31'
  },

  // CT011 - Consulta com pagina fora do range - retorna 204
  cenarioPaginaSemDados: {
    inscricao: '73099515906',
    tamanhoPagina: 10,
    numeroPagina: 999
  },

  // CT012 - Consulta com CPF invalido - retorna 400
  cenarioCpfInvalido: {
    inscricao: '123'
  },

  // CT013 - Consulta com tamanho e numero pagina iguais a zero - retorna 400
  cenarioPaginacaoInvalida: {
    inscricao: '73099515906',
    tamanhoPagina: 0,
    numeroPagina: 0
  },

  // CT014 - Consulta com formato de data invalido - retorna 400
  cenarioDataFormatoInvalido: {
    inscricao: '73099515906',
    dataInicio: '01-01-2025',
    dataFim: 'ABC'
  },

  // CT015 - Consulta com tipo-limite invalido - retorna 400
  cenarioTipoLimiteInvalido: {
    inscricao: '73099515906',
    tipoLimite: 'TipoInvalido'
  },

  // CT016 - Consulta com data-inicio maior que data-fim - retorna 422
  cenarioPeriodoInvalido: {
    inscricao: '73099515906',
    dataInicio: '2025-12-31',
    dataFim: '2025-01-01'
  }

}