Cypress.Commands.add('validarQuestionario200', (response) => {

  expect(response.body.success).to.eq(true)
  expect(response.body.code).to.eq(200)
  expect(response.body).to.have.property('data')

})

Cypress.Commands.add('gerarProtocolo', () => {
  return `${Date.now()}${Math.floor(Math.random() * 1000)}`
    .slice(0, 16)
})
