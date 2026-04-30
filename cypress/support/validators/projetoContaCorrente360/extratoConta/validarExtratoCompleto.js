export const validarExtratoCompleto = (data) => {

  expect(data).to.have.property('contaCorrente')

  const contaCorrente = data.contaCorrente

  expect(contaCorrente).to.have.property('tipoContaCorrente')
  expect(contaCorrente).to.have.property('descricaoTipoConta')
  expect(contaCorrente).to.have.property('situacaoContaCorrente')

  expect(contaCorrente).to.have.property('titular')
  expect(contaCorrente.titular).to.have.property('nome')
  expect(contaCorrente.titular).to.have.property('cpfCnpjFormatado')

  expect(contaCorrente).to.have.property('saldoDisponivel')
  expect(contaCorrente).to.have.property('saldoTotal')

  expect(data).to.have.property('paginaAtual')
  expect(data).to.have.property('totalPaginas')
  expect(data).to.have.property('totalRegistros')

  expect(data).to.have.property('lancamentos')
  expect(data.lancamentos).to.be.an('array')
}