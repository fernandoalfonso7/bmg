export const bloquearContaPayload = {

  bloqueioSucesso: {
    idOrigemIntegracao: 1,
    agencia: 89,
    numeroConta: 111987925,
    motivoBloqueio: 4,
    siglaSistemaOrigem: "ceat"
  },

  bloqueioJaRealizado: {
    idOrigemIntegracao: 1,
    agencia: 89,
    numeroConta: 111987925,
    motivoBloqueio: 4,
    siglaSistemaOrigem: "ceat"
  },

  agenciaContaInvalida: {
    idOrigemIntegracao: 1,
    agencia: 891,
    numeroConta: 111987925,
    motivoBloqueio: 3,
    siglaSistemaOrigem: "ceat"
  },

  motivoNaoCadastrado: {
    idOrigemIntegracao: 1,
    agencia: 89,
    numeroConta: 111987925,
    motivoBloqueio: 100,
    siglaSistemaOrigem: "ceat"
  },

  payloadVazio: {}
}