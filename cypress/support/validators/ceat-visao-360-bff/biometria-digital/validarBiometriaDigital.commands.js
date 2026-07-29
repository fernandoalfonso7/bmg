Cypress.Commands.add('validarBiometriaDigitalDedos200', (response) => {

  const data = response.body.data

  expect(response.body.success).to.eq(true)
  expect(response.body.code).to.eq(200)
  expect(data).to.be.an('object')

  expect(data).to.have.property('bioFingers')
  expect(data).to.have.property('bioNsu')
  expect(data).to.have.property('application')
  expect(data).to.have.property('message')

  if (Array.isArray(data.bioFingers)) {
    data.bioFingers.forEach((dedo) => {
      expect(dedo).to.be.a('number')
    })
  }

  expect(data.bioNsu).to.be.a('number')
})

Cypress.Commands.add('validarBiometriaDigital200', (response) => {

  expect(response.body.success).to.eq(true)
  expect(response.body.code).to.eq(200)
  expect(response.body).to.have.property('data')
  expect(response.body).to.have.property('notifications')

  if (Array.isArray(response.body.notifications)) {
    response.body.notifications.forEach((notificacao) => {
      expect(notificacao).to.have.property('timestamp')
      expect(notificacao).to.have.property('key')
      expect(notificacao).to.have.property('type')
      expect(notificacao).to.have.property('messages')
    })
  }
})