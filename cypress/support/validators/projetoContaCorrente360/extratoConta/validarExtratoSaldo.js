export const validarExtratoSaldo = (data) => {

  expect(data, 'data não retornado pela API').to.exist

  expect(data).to.have.property('paginaAtual')
  expect(data).to.have.property('totalPaginas')
  expect(data).to.have.property('totalRegistros')
}