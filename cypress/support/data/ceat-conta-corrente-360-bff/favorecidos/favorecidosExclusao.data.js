const X_API_DOCUMENTO = '10140265635'

export const favorecidosExclusaoData = {
    documento: X_API_DOCUMENTO,

  //CT001 - Deletar favorecido - retorno 200
  exclusaoSucesso: {
    path: {
      agencia: 44,
      conta: 112152980
    },
    body: [
      {
        id: 1497212,
        idFavorecido: 812663
      }
    ]
  },

  //CT002 - Deletar favorecido com id inexistente - retorno 422
  idInvalido422: {
    path: {
      agencia: 44,
      conta: 112152980
    },
    body: [
      {
        id: 1497204,
        idFavorecido: 812663
      }
    ]
  },

  //CT003 - Deletar idfavorecido sem vínculo com a conta - retorno 422
  idFavorecidoInvalido422: {
    path: {
      agencia: 44,
      conta: 112152980
    },
    body: [
      {
        id: 1497204,
        idFavorecido: 812664
      }
    ]
  },

  //CT004 - Deletar favorecido já excluido - retorno 422
  favorecidoJaExcluido422: {
    path: {
      agencia: 44,
      conta: 112152980
    },
    body: [
      {
        id: 1497204,
        idFavorecido: 812663
      }
    ]
  },

  //CT005 - Deletar favorecido com payload vazio - retorno 400
  payloadVazio400: {
    path: {
      agencia: 44,
      conta: 112152980
    },
    body: []
  },

  //CT006 - Deletar favorecido com idFavorecido zero - retorno 400
  apenasId400: {
    path: {
      agencia: 44,
      conta: 112152980
    },
    body: [
      {
        id: 1497204
      }
    ]
  },

  //CT007 - Deletar favorecido com id zero - retorno 400
  idZero400: {
    path: {
      agencia: 44,
      conta: 112152980
    },
    body: [
      {
        id: 0,
        idFavorecido: 0
      }
    ]
  },

  //CT008 - Deletar favorecido com payload em formato inválido - retorno 400
  jsonInvalido400: {
    path: {
      agencia: 44,
      conta: 112152980
    },
    body: "[{ id: , idFavorecido: }]"
  },

  //  CT009 - Deletar favorecido com agência e conta inexistentes - retorno 422
  agenciaContaZero400: {
    path: {
      agencia: 0,
      conta: 0
    },
    body: [
      {
        id: 149720,
        idFavorecido: 812663
      }
    ]
  },

  //  CT010 - Deletar favorecido com agência e conta sem vínculo - retorno 422
  agenciaContaSemVinculo422: {
    path: {
      agencia: 1,
      conta: 1
    },
    body: [
      {
        id: 149720,
        idFavorecido: 812663
      }
    ]
  }
  

}