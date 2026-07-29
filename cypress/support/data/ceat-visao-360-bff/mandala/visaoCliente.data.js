/**
 * Dados do grupo "mandala"
 * Projeto: CEAT - Visao 360
 */
export const visaoClienteParams = {

  // CT01 - CPF/CNPJ valido para consultar a visao do cliente - Funcionario
  cenarioValidoFuncionario: {
    cpfCnpj: '12809651698'
  },

  // CT02 - CPF/CNPJ valido para consultar a visao do cliente - Não Funcionario
  cenarioValidoNaoFuncionario: {
    cpfCnpj: '10140265635'
  },

  // CT03 - CPF/CNPJ com formato valido para revisar regra de negocio 204
  cenarioCpfCnpjInexistente: {
    cpfCnpj: '36832788894'
  },

  // CT04 - Header Cpf-Cnpj ausente
  cenarioSemCpfCnpj: {},

  // CT05 - CPF/CNPJ inválido
  cenarioCpfCnpjInvalido: {
    cpfCnpj: '36832788899'
  }

}