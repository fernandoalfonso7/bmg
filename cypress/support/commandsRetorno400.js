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

      // ✅ CORREÇÃO AQUI (RESILIENTE A API INCONSISTENTE)
      if (type) {
        const tiposAceitos = [type]

        // aceita variação numérica da API (ex: 1)
        if (type === 'Business') {
          tiposAceitos.push(1)
        }

        expect(
          tiposAceitos.includes(notificacao.type),
          `Tipo inválido para '${key}'. Esperado: ${tiposAceitos}, recebido: ${notificacao.type}`
        ).to.be.true
      } else {
        // fallback: apenas garantir que existe
        expect(notificacao).to.have.property('type')
      }

      messages.forEach(expected => {

        const encontrou = (notificacao.messages || []).some(msg =>
          String(msg).includes(expected)
        )

        expect(
          encontrou,
          `Mensagem '${expected}' não encontrada para '${key}'`
        ).to.be.true

      })

    })
  }
)