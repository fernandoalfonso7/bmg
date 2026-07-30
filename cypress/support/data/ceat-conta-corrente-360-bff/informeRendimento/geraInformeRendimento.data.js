export const buscarInformeRendimentosParams = {

  // CT001 - Parametros validos com retorno de dados - 200
  validoComDados: {
    cpfCnpj: '06188545684',
    agencia: 89,
    contaCorrente: 111976451,
    ano: 2025
  },

  // CT002 - CPF nao pertence a agencia e conta - retorno 200
  naoPertenceCpf: {
    cpfCnpj: '01086631404',
    agencia: 89,
    contaCorrente: 111976451,
    ano: 2025
  },

  // CT003 - CNPJ nao pertence a agencia e conta - retorno 200
  naoPertenceCnpj: {
    cpfCnpj: '61695227000193',
    agencia: 89,
    contaCorrente: 111976451,
    ano: 2025
  },

  // CT004 - Parametros validos CPF sem dados - retorno 204
  semDadosCpf: {
    cpfCnpj: '36832788894',
    agencia: 89,
    contaCorrente: 111976451,
    ano: 2025
  },

  // CT005 - Parametros validos CNPJ sem dados - retorno 204
  semDadosCnpj: {
    cpfCnpj: '62058318000776',
    agencia: 89,
    contaCorrente: 111976451,
    ano: 2025
  },

  // CT006 - Parametros invalidos - retorno 400
  parametrosInvalidos: {
    cpfCnpj: '36832788899',
    agencia: 0,
    contaCorrente: 0,
    ano: 202
  },

  // CT007 - Agencia maior que 4 digitos - retorno 400
  agenciaInvalida: {
    cpfCnpj: '06188545684',
    agencia: 12345,
    contaCorrente: 11197645,
    ano: 2025
  }

}