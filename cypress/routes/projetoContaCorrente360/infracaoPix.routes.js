/**
 * Rotas do grupo "infracao-pix"
 * Projeto: CEAT - Conta Corrente 360
 */
export const infracaoPixRoutes = {
  buscarInfracoesPorConta: '/v1/infracao-pix/agencias/{agencia}/numero-contas/{numeroConta}/inscricoes/{inscricao}',
  criarInfracaoPix: '/v1/infracao-pix',
  cancelarInfracaoPix: '/v1/infracao-pix/canceladas'
}