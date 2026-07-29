/**
 * Dados do grupo "limites"
 * Projeto: CEAT - Conta Corrente 360
 */
export const limitesParams = {

  // CT001 - Agencia e Conta Debito preenchidos - Retorno 200
  agenciaContaDebitoValidos: {
    agenciaDebito: 1234,
    contaDebito: 4437360
  },

  // CT002 - Tipo Conta valido - Retorno 200
  tipoContaValido: {
    tipoConta: 1,
    agenciaDebito: 1234,
    contaDebito: 4437360
  },

  // CT003 - Canal valido - Retorno 200
  canalValido: {
    canal: 10,
    agenciaDebito: 1234,
    contaDebito: 11111
  },

  // CT004 - Tipo Conta sem dados - Retorno 204
  tipoContaSemDados: {
    tipoConta: 10,
    agenciaDebito: 1234,
    contaDebito: 4437360
  },

  // CT005 - Canal sem dados - Retorno 204
  canalSemDados: {
    canal: 9,
    agenciaDebito: 1234,
    contaDebito: 11111
  },

  // CT006 - Parametros obrigatorios nao preenchidos - Retorno 400
  parametrosVazios: {},

  // CT007 - Agencia com mais de 5 caracteres - Retorno 400
  agenciaMaiorQuePermitido: {
    agenciaDebito: 123456,
    contaDebito: 4437360
  },

  // CT008 - Conta Debito igual a zero - Retorno 400
  contaDebitoZero: {
    agenciaDebito: 1234,
    contaDebito: 0
  },

  // CT009 - Parametros invalidos - Retorno 400
  parametrosInvalidos: {
    tipoConta: '324234324343243432432',
    canal: '324234324343243432432',
    agenciaDebito: '324234324343243432432',
    contaDebito: '324234324343243432432'
  }

}