export const postTransferenciaParams = {

  // ========================================================================
  // CT01 - Transferência com payload válido - retorno 200
  // ========================================================================

  dadosValidos: {
    body: {
      cabecalho: {
        inscricao: '12345',
        credencial: '12345'
      },
      senhaWs: 'INTEGR.AUTOBAN',
      loginWs: 'INTEGR.AUTOBAN',
      urlWs: 'string',
      idOrigemIntegracao: 44,
      uidIntegracao: '',
      modalidade: 'TEV',
      correntista: false,
      recorrencia: {
        periodo: 0,
        tipo: 'string'
      },
      dataAgendamento: '',
      dadosDebito: {
        remetente: {
          inscricao: 'IUUH4XJZ000188',
          nome: 'CESAR VELOSO',
          ddd: 0,
          telefone: 'string'
        },
        contaDebito: {
          banco: 318,
          agencia: 44,
          digitoConta: 2,
          numeroContaCorrente: 112175145,
          nomeTitular: 'CESAR VELOSO',
          tipoConta: 29
        },
        historicoDebito: 284,
        numeroDocumento: 0,
        complementoHistorico: 'TESTE_QA_ALFANUMERICO'
      },
      dadosCredito: {
        favorecido: {
          nome: 'JOANNA LILLIA',
          inscricao: '82152182880'
        },
        contaCredito: {
          banco: 318,
          agencia: 89,
          digitoConta: '4',
          numeroContaCorrente: 60699274
        },
        numeroDocumento: 0,
        historicoCredito: 284,
        complementoHistorico: 'TESTE_QA_ALFANUMERICO'
      },
      valorTransacao: 35.00,
      referenciaMovimento: 'string',
      validaSaldo: 0,
      agenciaTransacao: 44,
      finalidade: 6,
      tipoConta: '15',
      valorTarifa: 0,
      sistemaOrigem: 'ICC',
      centroCusto: 199,
      codigoProduto: 1005,
      usuarioOrigem: 'ICC'
    }
  },

  // ========================================================================
  // CT02 - Transferência com payload vazio - retorno 400
  // ========================================================================

  payloadVazio: {
    body: {}
  },

  // ========================================================================
  // CT03 - Transferência com data antiga - retorno 422
  // ========================================================================

  dataAntiga: {
    body: {
      cabecalho: {
        inscricao: '12345',
        credencial: '12345'
      },
      senhaWs: 'INTEGR.AUTOBAN',
      loginWs: 'INTEGR.AUTOBAN',
      urlWs: 'string',
      idOrigemIntegracao: 44,
      uidIntegracao: '',
      modalidade: 'TEV',
      correntista: true,
      recorrencia: {
        periodo: 0,
        tipo: 'string'
      },
      dataAgendamento: '2026-05-25',
      dadosDebito: {
        remetente: {
          inscricao: 'IUUH4XJZ000188',
          nome: 'CESAR VELOSO',
          ddd: 0,
          telefone: 'string'
        },
        contaDebito: {
          banco: 318,
          agencia: 44,
          digitoConta: 2,
          numeroContaCorrente: 112175145,
          nomeTitular: 'CESAR VELOSO',
          tipoConta: 29
        }
      },
      dadosCredito: {
        favorecido: {
          nome: 'JOANNA LILLIA',
          inscricao: '82152182880'
        },
        contaCredito: {
          banco: 318,
          agencia: 89,
          digitoConta: '4',
          numeroContaCorrente: 60699274
        }
      },
      valorTransacao: 35.99,
      referenciaMovimento: 'string',
      validaSaldo: 0,
      agenciaTransacao: 44,
      finalidade: 8,
      tipoConta: '15',
      valorTarifa: 0,
      sistemaOrigem: 'ICC',
      centroCusto: 199,
      codigoProduto: 1005,
      usuarioOrigem: 'ICC'
    }
  },

  // ========================================================================
  // CT04 - Transferência com UUID duplicado - retorno 422
  // ========================================================================

  uuidDuplicado: {
    body: {
      cabecalho: {
        inscricao: '12345',
        credencial: '12345'
      },
      senhaWs: 'INTEGR.AUTOBAN',
      loginWs: 'INTEGR.AUTOBAN',
      urlWs: 'string',
      idOrigemIntegracao: 44,
      uidIntegracao: '1e9a7c3d-5b2f-4d6a-8c3e-7f1b2a9d6c8e',
      modalidade: 'TEV',
      correntista: true,
      recorrencia: {
        periodo: 0,
        tipo: 'string'
      },
      dataAgendamento: '2026-05-29',
      valorTransacao: 35.99,
      referenciaMovimento: 'string',
      validaSaldo: 0,
      agenciaTransacao: 44,
      finalidade: 8,
      tipoConta: '15',
      valorTarifa: 0,
      sistemaOrigem: 'ICC',
      centroCusto: 199,
      codigoProduto: 1005,
      usuarioOrigem: 'ICC'
    }
  },

  // ========================================================================
  // CT05 - Transferência com modalidade inválida (DOC) - retorno 422
  // ========================================================================

  modalidadeInvalida: {
    body: {
      modalidade: 'DOC'
    }
  },

  // ========================================================================
  // CT06 - Transferência com agência de débito inexistente
  // ========================================================================

  agenciaContaInvalida: {
    body: {
      dadosDebito: {
        contaDebito: {
          agencia: 440
        }
      }
    }
  },

  // ========================================================================
  // CT07 - Transferência válida com origem 110 - retorno 200
  // ========================================================================

  origem110: {
    body: {
      idOrigemIntegracao: 110
    }
  },

  // ========================================================================
  // CT08 - Transferência agendada (data futura) - retorno 200
  // ========================================================================

  dataFutura: {
    body: {
      dataAgendamento: ''
    }
  }
}