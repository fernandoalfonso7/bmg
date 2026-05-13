export const consultaInfracoesPixParams = {

  // CT01 – agência válida, conta válida e CPF válido com dados
  agenciaContaCpfComDados: {
    agencia: '44',
    numeroConta: '112151529',
    inscricao: '22497634882'
  },

  // CT02 – agência válida, conta válida e CPF válido sem dados (204 esperado)
  agenciaContaCpfSemDados: {
    agencia: '44',
    numeroConta: '112151529',
    inscricao: '36832788894'
  },

  // CT03 – agência válida, conta válida e CPF inválido
  agenciaContaValidasCpfInvalido: {
    agencia: '44',
    numeroConta: '112151529',
    inscricao: '36823788890'
  },

  // CT04 – agência inválida e conta válida e CPF válido
  agenciaInvalidaContaValidaCpfValido: {
    agencia: '0',
    numeroConta: '112151529',
    inscricao: '22497634882'
  },

  // CT05 – agência válida, conta inválida e CPF válido
  genciaValidaContaInvalidaCpfValido: {
    agencia: '44',
    numeroConta: '0',
    inscricao: '22497634882'
  },

  // CT06 – agência inválida, conta inválida e CPF válido
  agenciaContaInvalidasCpfValido: {
    agencia: '0',
    numeroConta: '0',
    inscricao: '22497634882'
  }

}