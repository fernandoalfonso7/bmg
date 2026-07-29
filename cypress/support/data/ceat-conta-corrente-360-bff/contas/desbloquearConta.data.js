const X_API_DOCUMENTO = '10140265635'

export const contasDesbloqueioData = {

  documento: X_API_DOCUMENTO,

  desbloqueioSucesso: {
    body: {
      idOrigemIntegracao: 1,
      agencia: 89,
      numeroConta: 111987925,
      motivoBloqueio: 4,
      siglaSistemaOrigem: 'ceat'
    }
  },

  contaNaoBloqueada: {
    body: {
      idOrigemIntegracao: 1,
      agencia: 89,
      numeroConta: 111987925,
      motivoBloqueio: 4,
      siglaSistemaOrigem: 'ceat'
    }
  },

  agenciaContaInvalida: {
    body: {
      idOrigemIntegracao: 1,
      agencia: 891,
      numeroConta: 111987925,
      motivoBloqueio: 4,
      siglaSistemaOrigem: 'ceat'
    }
  },

  payloadVazio: {
    body: {}
  }
}