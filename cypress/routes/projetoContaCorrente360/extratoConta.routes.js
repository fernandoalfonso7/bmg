/**
 * Rotas do grupo "extrato-conta"
 * Projeto: CEAT - Conta Corrente 360
 */
export const extratoContaRoutes = {
  consultarExtratoPorAgenciaConta: '/v1/extrato-conta/{Agencia}/{Conta}',
  consultarExtratoPdfPorAgenciaConta: '/v1/extrato-conta/{Agencia}/{Conta}/extrato-pdf',
  consultarDetalheLancamento: '/v1/extrato-conta/lancamentos/{idLancamento}'
}