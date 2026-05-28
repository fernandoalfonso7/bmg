export const favorecidosConsultaData = {
  // CT001 - Consulta agencia valida e conta valida
  consultaSucesso: {
    path: {
      agencia: 44,
      conta: 112152980
    }
  },

  // CT002 - Consulta agencia invalida e conta valida
  agenciaInvalida: {
    path: {
      agencia: 443,
      conta: 112152980
    }
  },

  // CT003 - Consulta agencia valida e conta invalida
  contaInvalida: {
    path: {
      agencia: 44,
      conta: 112152989
    }
  },

  // CT004 - Consulta agencia invalida e conta invalida
  agenciaContaInvalidas: {
    path: {
      agencia: 443,
      conta: 112152989
    }
  },

  // CT005 - Consulta agencia com zero
  agenciaZero: {
    path: {
      agencia: 0,
      conta: 112152980
    }
  },

  // CT006 - Consulta conta com zero
  contaZero: {
    path: {
      agencia: 44,
      conta: 0
    }
  }
}