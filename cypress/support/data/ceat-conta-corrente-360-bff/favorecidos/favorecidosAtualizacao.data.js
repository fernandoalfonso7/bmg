const X_API_DOCUMENTO = '10140265635'

export const favorecidosAtualizacaoData = {

  documento: X_API_DOCUMENTO,

  // CT001 - Atualizar favorecido com sucesso
  atualizacaoSucesso: {
    path: {
      agencia: 44,
      conta: 112152980
    },
    body: {
      banco: 1,
      agencia: 12,
      conta: 123,
      digitoConta: '4',
      nome: 'atualizacao',
      apelido: 'teste atualizacao',
      inscricao: '01086631404',
      email: '123@teste.com',
      tipoConta: 2,
      tipoFavorecido: 2,
      id: 1497237,
      idFavorecido: 812663
    }
  },

  // CT002 - Atualizar favorecido agencia invalida e conta valida
  agenciaInvalida: {
    path: {
      agencia: 443,
      conta: 112152980
    },
    body: {
      banco: 1,
      agencia: 12,
      conta: 123,
      digitoConta: '4',
      nome: 'atualizacao',
      apelido: 'teste atualizacao',
      inscricao: '01086631404',
      email: '123@teste.com',
      tipoConta: 2,
      tipoFavorecido: 2,
      id: 1497237,
      idFavorecido: 812663
    }
  },

  // CT003 - Atualizar favorecido agencia valida e conta invalida
  contaInvalida: {
    path: {
      agencia: 44,
      conta: 1121529803
    },
    body: {
      banco: 1,
      agencia: 12,
      conta: 123,
      digitoConta: '4',
      nome: 'atualizacao',
      apelido: 'teste atualizacao',
      inscricao: '01086631404',
      email: '123@teste.com',
      tipoConta: 2,
      tipoFavorecido: 2,
      id: 1497237,
      idFavorecido: 812663
    }
  },

  // CT004 - Atualizar favorecido payload vazio
  payloadVazio: {
    path: {
      agencia: 44,
      conta: 112152980
    },
    body: {}
  },

  // CT005 - Atualizar favorecido cpf invalido
  cpfInvalido: {
    path: {
      agencia: 44,
      conta: 112152980
    },
    body: {
      banco: 1,
      agencia: 12,
      conta: 123,
      digitoConta: '4',
      nome: 'atualizacao',
      apelido: 'teste atualizacao',
      inscricao: '01086631405',
      email: '123@teste.com',
      tipoConta: 2,
      tipoFavorecido: 2,
      id: 1497237,
      idFavorecido: 812663
    }
  },

  // CT006 - Atualizar favorecido tipo conta invalido
  tipoContaInvalido: {
    path: {
      agencia: 44,
      conta: 112152980
    },
    body: {
      banco: 1,
      agencia: 12,
      conta: 123,
      digitoConta: '4',
      nome: 'atualizacao',
      apelido: 'teste atualizacao',
      inscricao: '01086631404',
      email: '123@teste.com',
      tipoConta: 20,
      tipoFavorecido: 2,
      id: 1497237,
      idFavorecido: 812663
    }
  },

  // CT007 - Atualizar favorecido tipo favorecido invalido
  tipoFavorecidoInvalido: {
    path: {
      agencia: 44,
      conta: 112152980
    },
    body: {
      banco: 1,
      agencia: 12,
      conta: 123,
      digitoConta: '4',
      nome: 'atualizacao',
      apelido: 'teste atualizacao',
      inscricao: '01086631404',
      email: '123@teste.com',
      tipoConta: 2,
      tipoFavorecido: 20,
      id: 1497237,
      idFavorecido: 812663
    }
  },

  // CT008 - Atualizar favorecido id invalido
  idInvalido: {
    path: {
      agencia: 44,
      conta: 112152980
    },
    body: {
      banco: 1,
      agencia: 12,
      conta: 123,
      digitoConta: '4',
      nome: 'atualizacao',
      apelido: 'teste atualizacao',
      inscricao: '01086631404',
      email: '123@teste.com',
      tipoConta: 2,
      tipoFavorecido: 2,
      id: 14972379,
      idFavorecido: 812663
    }
  },

  // CT009 - Atualizar favorecido id favorecido invalido
  idFavorecidoInvalido: {
    path: {
      agencia: 44,
      conta: 112152980
    },
    body: {
      banco: 1,
      agencia: 12,
      conta: 123,
      digitoConta: '4',
      nome: 'atualizacao',
      apelido: 'teste atualizacao',
      inscricao: '01086631404',
      email: '123@teste.com',
      tipoConta: 2,
      tipoFavorecido: 2,
      id: 1497237,
      idFavorecido: 8126639
    }
  }
}