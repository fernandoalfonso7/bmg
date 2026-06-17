export const validarListaBancos = (body, limite = 100) => {
  // ✅ valida básico
  expect(body.success).to.eq(true)
  expect(body.data).to.be.an('array').and.not.be.empty
  expect(body.code).to.eq(200)

  const lista = body.data

  expect(lista.length).to.be.greaterThan(0)

  // 🚀 define subconjunto
  const inicio = lista.slice(0, Math.floor(limite / 2))
  const fim = lista.slice(-Math.floor(limite / 2))

  const subset = [...inicio, ...fim]

  // ✅ LOGS (aqui está o ganho 🔥)
  if (inicio.length > 0) {
    const primeiro = inicio[0]
    cy.log(`🔵 INÍCIO → Código: ${primeiro.codigo} | Descrição: ${primeiro.descricao}`)
  }

  if (fim.length > 0) {
    const ultimo = fim[fim.length - 1]
    cy.log(`🟢 FIM → Código: ${ultimo.codigo} | Descrição: ${ultimo.descricao}`)
  }

  // ✅ valida subset
  subset.forEach((banco) => {
    expect(banco).to.have.property('codigo').and.to.be.a('number')
    expect(banco).to.have.property('descricao').and.to.be.a('string')
  })
}