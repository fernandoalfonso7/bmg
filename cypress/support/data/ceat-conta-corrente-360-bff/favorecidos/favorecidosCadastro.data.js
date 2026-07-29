const X_API_DOCUMENTO = '10140265635'

export const favorecidosCadastroData = {
  documento: X_API_DOCUMENTO,

  // CT001 - Validar cadastro com agencia e conta válidas e payload válido
  cadastroSucesso: {
    path: { agencia: 44, conta: 112152980 },
    body: {
      banco: 33,
      agencia: 90,
      conta: 1987,
      digitoConta: "4",
      nome: "teste inclusao",
      apelido: "teste",
      inscricao: "36832788894",
      email: "teste@teste.com.br",
      tipoConta: 1,
      tipoFavorecido: 1
    }
  },

  // CT002 - Validar agencia invalida e conta válida
  agenciaInvalida: {
    path: { agencia: 449, conta: 112152980 },
    body: {
      banco: 33,
      agencia: 90,
      conta: 1987,
      digitoConta: "0",
      nome: "teste inclusao",
      apelido: "teste",
      inscricao: "36832788894",
      email: "teste@teste.com.br",
      tipoConta: 1,
      tipoFavorecido: 1
    }
  },

  // CT003 - Validar conta inválida
  contaInvalida: {
    path: { agencia: 44, conta: 1121529809 },
    body: {
      banco: 33,
      agencia: 90,
      conta: 1987,
      digitoConta: "0",
      nome: "teste inclusao",
      apelido: "teste",
      inscricao: "36832788894",
      email: "teste@teste.com.br",
      tipoConta: 1,
      tipoFavorecido: 1
    }
  },

  // CT004 - Validar payload vazio
  payloadVazio: {
    path: { agencia: 44, conta: 112152980 },
    body: {}
  },

  // CT005 - Validar CPF inválido
  cpfInvalido: {
    path: { agencia: 44, conta: 112152980 },
    body: {
      banco: 33,
      agencia: 90,
      conta: 1987,
      digitoConta: "0",
      nome: "teste inclusao",
      apelido: "teste",
      inscricao: "36832788899",
      email: "teste@teste.com.br",
      tipoConta: 1,
      tipoFavorecido: 1
    }
  },

  // CT006 - Validar inclusão de favorecido já cadastrado
  cadastroDuplicado: {
    path: { agencia: 44, conta: 112152980 },
    body: {
      banco: 33,
      agencia: 90,
      conta: 1987,
      digitoConta: "1",
      nome: "teste inclusao",
      apelido: "teste",
      inscricao: "36832788894",
      email: "teste@teste.com.br",
      tipoConta: 1,
      tipoFavorecido: 1
    }
  }

}