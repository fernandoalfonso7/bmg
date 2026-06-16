const cpfPadrao = '85233564289'

export const buscarBloqueioContasAgCcParams = {

  documento: cpfPadrao,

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