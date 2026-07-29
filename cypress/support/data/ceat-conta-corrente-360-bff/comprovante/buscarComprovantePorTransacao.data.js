export const buscarComprovantePorTransacaoParams = {

  valido: {
    idTransacao: '802510269',
    agenciaDebitada: '89',
    contaCorrenteDebitada: '111987925'
  },

  agenciaErrada: {
    idTransacao: '802510269',
    agenciaDebitada: '88',
    contaCorrenteDebitada: '111987925'
  },

  contaErrada: {
    idTransacao: '802510269',
    agenciaDebitada: '89',
    contaCorrenteDebitada: '111987926'
  },

  agenciaContaErrada: {
    idTransacao: '802510269',
    agenciaDebitada: '88',
    contaCorrenteDebitada: '111987926'
  },

  idInvalido: {
    idTransacao: '802510268'
  }
}