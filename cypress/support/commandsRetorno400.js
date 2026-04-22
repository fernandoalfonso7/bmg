Cypress.Commands.add(
  'validarErro400Padrao',
  (response, notificacoesEsperadas = []) => {

    expect(response.status).to.eq(400)
    expect(response.body.success).to.eq(false)
    expect(response.body.code).to.eq(400)

    const notifications = response.body.notifications
    expect(notifications).to.be.an('array')
    expect(notifications.length).to.be.greaterThan(0)

    notificacoesEsperadas.forEach(({ key, type = 'Business', message }) => {

      const notificacao = notifications.filter(
        n => String(n.key).trim() === String(key).trim()
      )[0]

      expect(
        notificacao,
        `Notificação com key '${key}' não encontrada`
      ).to.exist

      expect(notificacao.type).to.eq(type)
      expect(notificacao.messages).to.include(message)
    })
  }
)