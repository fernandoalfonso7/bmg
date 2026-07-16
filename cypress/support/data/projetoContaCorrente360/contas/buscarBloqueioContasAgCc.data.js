const X_API_DOCUMENTO = '10140265635'

export const buscarBloqueioContasAgCcParams = {

  documento: X_API_DOCUMENTO,

  contaComBloqueio: {
    agencia: 89,
    conta: 111987925,
    'periodo-inicial': '2026-01-02',
    'periodo-final': '2026-04-02'
  },

  contaSemBloqueio: {
    agencia: 89,
    conta: 999999999,
    'periodo-inicial': '2026-01-02',
    'periodo-final': '2026-04-02'
  },

  agenciaZero: {
    agencia: 0,
    conta: 111987925,
    'periodo-inicial': '2026-01-02',
    'periodo-final': '2026-04-02'
  },

  agenciaTresDigitos: {
    agencia: 123,
    conta: 111987925,
    'periodo-inicial': '2026-01-02',
    'periodo-final': '2026-04-02'
  },

  periodoInvalido: {
    agencia: 89,
    conta: 111987925,
    'periodo-inicial': '2026-01-',
    'periodo-final': '2026-04-'
  }
}