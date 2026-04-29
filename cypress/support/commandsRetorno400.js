Cypress.Commands.add(
  'validarErro400Padrao',
  (response, notificacoesEsperadas = []) => {

    expect(response.status).to.eq(400)
    expect(response.body.success).to.eq(false)
    expect(response.body.code).to.eq(400)

    const notifications = response.body.notifications

    expect(notifications).to.be.an('array').and.not.empty

    notificacoesEsperadas.forEach(({ key, type = 'Business', messages = [] }) => {

      const notificacao = notifications.find(
        n => String(n.key).trim() === String(key).trim()
      )

      expect(
        notificacao,
        `Notificação com key '${key}' não encontrada`
      ).to.exist

      expect(notificacao.type).to.eq(type)

      messages.forEach(expected => {
        const encontrou = notificacao.messages.some(msg =>
          msg.includes(expected)
        )

        expect(
          encontrou,
          `Mensagem '${expected}' não encontrada para '${key}'`
        ).to.be.true
      })

    })
  }
)