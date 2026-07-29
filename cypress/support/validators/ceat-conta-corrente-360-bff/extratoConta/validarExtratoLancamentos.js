export const validarExtratoLancamentos = (data) => {

  expect(data, 'data não retornado pela API').to.exist

  expect(data).to.have.property('lancamentos')
  expect(data.lancamentos).to.be.an('array')
  expect(data.lancamentos.length).to.be.greaterThan(0)

  data.lancamentos.forEach((lancamento) => {

    expect(lancamento).to.have.property('idLancamento')
    expect(lancamento).to.have.property('dataLancamento')
    expect(lancamento).to.have.property('dataHoraLancamento')
    expect(lancamento).to.have.property('descricaoHistorico')
    expect(lancamento).to.have.property('documento')
    expect(lancamento).to.have.property('valor')
    expect(lancamento).to.have.property('tipoLancamento')
    expect(lancamento).to.have.property('ordenacao')
    expect(lancamento).to.have.property('idHistorico')
    expect(lancamento).to.have.property('possuiComprovante')
    expect(lancamento).to.have.property('idTransacao')

  })

  expect(data).to.have.property('numeroNBNIT')
  expect(data).to.have.property('valorUltimoLancamentoINSS')
  expect(data).to.have.property('valorTotalAProcessar')

  expect(data).to.have.property('paginaAtual')
  expect(data).to.have.property('totalPaginas')
  expect(data).to.have.property('totalRegistros')
}