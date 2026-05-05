/**
 * Rotas do grupo "contas"
 * Projeto: CEAT - Conta Corrente 360
 */
export const contasRoutes = {
  buscarContasPorCpf: '/v1/contas',
  buscarBloqueioContasAgCc: '/v1/contas/bloqueios',
  bloquearConta: '/v1/contas/bloqueio',
  desbloquearConta: '/v1/contas/desbloqueio'
}