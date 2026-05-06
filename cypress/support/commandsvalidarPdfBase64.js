Cypress.Commands.add('validarPdfBase64', (base64) => {

  Cypress.log({
    name: 'PDF',
    message: 'Validando estrutura PDF',
    consoleProps: () => ({
      tamanho: base64?.length
    })
  })

  // valida sem expor conteúdo
  expect(base64?.length).to.be.greaterThan(1000)

  const prefix = base64.substring(0, 10)
  expect(prefix).to.contain('JVBER')

  const binary = atob(base64)
  expect(binary.substring(0, 4)).to.eq('%PDF')
})