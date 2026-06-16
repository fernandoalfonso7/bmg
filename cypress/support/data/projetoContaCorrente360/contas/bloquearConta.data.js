// contasBloqueioData.js

const cpfPadrao = '85233564289'

export const contasBloqueioData = {

  documento: cpfPadrao,

  // CT01 - bloqueio com sucesso
  bloqueioSucesso: {
    body: {
      idOrigemIntegracao: 1,
      agencia: 89,
      numeroConta: 111987925,
      motivoBloqueio: 4,
      siglaSistemaOrigem: "ceat"
    }
  },

  // CT02 - conta já bloqueada
  bloqueioJaRealizado: {
    body: {
      idOrigemIntegracao: 1,
      agencia: 89,
      numeroConta: 111987925,
      motivoBloqueio: 4,
      siglaSistemaOrigem: "ceat"
    }
  },

  // CT03 - agência inválida
  agenciaContaInvalida: {
    body: {
      idOrigemIntegracao: 1,
      agencia: 891,
      numeroConta: 111987925,
      motivoBloqueio: 3,
      siglaSistemaOrigem: "ceat"
    }
  },

  // CT04 - motivo não cadastrado
  motivoNaoCadastrado: {
    body: {
      idOrigemIntegracao: 1,
      agencia: 89,
      numeroConta: 111987925,
      motivoBloqueio: 100,
      siglaSistemaOrigem: "ceat"
    }
  },

  // CT05 - payload vazio
  payloadVazio: {
    body: {}
  }
}