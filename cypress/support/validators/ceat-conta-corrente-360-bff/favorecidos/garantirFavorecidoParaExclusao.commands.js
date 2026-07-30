import { favorecidosRoutes } from '../../../../routes/ceat-conta-corrente-360-bff/favorecidos.routes'

Cypress.Commands.add('garantirFavorecidoParaExclusao', (params) => {

  const routeConsulta = favorecidosRoutes.consulta
    .replace('{agencia}', params.path.agencia)
    .replace('{conta}', params.path.conta)

  const normalize = (v) => String(v).trim()
  const payload = JSON.parse(JSON.stringify(params.body))

  return cy.requestGlobal(
    'GET',
    Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
    routeConsulta,
    {
      failOnStatusCode: false,
      auth: { bearer: Cypress.env('authTokenCeat') }
    }
  ).then((response) => {

    const contas = response.body?.data?.contas || []
    const item = payload[0]

    // ✅ 1 - existe exatamente o ID?
    const existe = contas.find(c =>
      normalize(c.id) === normalize(item.id) &&
      normalize(c.idFavorecido) === normalize(item.idFavorecido)
    )

    if (existe) {
      cy.log('✅ ID válido encontrado — pronto para exclusão')
      return cy.wrap(payload)
    }

    // ✅ 2 - tenta outro com mesmo idFavorecido
    const outro = contas.find(c =>
      normalize(c.idFavorecido) === normalize(item.idFavorecido)
    )

    if (outro) {
      cy.log(`⚠️ Substituindo ID para ${outro.id}`)
      payload[0].id = outro.id
      return cy.wrap(payload)
    }

    // 🚨 3 - não existe nenhum → reaproveita cadastro inteligente
    cy.log('⚠️ Nenhum favorito encontrado — criando novo')

    return cy.ajustarPayloadCadastroFavorecido({
      path: params.path,
      body: {
        banco: 33,
        agencia: 90,
        conta: Math.floor(Math.random() * 10000),
        digitoConta: Math.floor(Math.random() * 90 + 10).toString(),
        nome: "auto",
        apelido: "auto",
        inscricao: "36832788894",
        email: "auto@teste.com",
        tipoConta: 1,
        tipoFavorecido: 1
      }
    }).then((novoBody) => {

      const routeCadastro = favorecidosRoutes.cadastro
        .replace('{agencia}', params.path.agencia)
        .replace('{conta}', params.path.conta)

      return cy.requestGlobal(
        'POST',
        Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
        routeCadastro,
        {
          body: novoBody,
          auth: { bearer: Cypress.env('authTokenCeat') }
        }
      ).then(() => {

        return cy.requestGlobal(
          'GET',
          Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
          routeConsulta,
          {
            auth: { bearer: Cypress.env('authTokenCeat') }
          }
        ).then((novaConsulta) => {

          const novoFav = novaConsulta.body.data.contas[0]

          payload[0].id = novoFav.id
          payload[0].idFavorecido = novoFav.idFavorecido

          cy.log(`✅ Novo favorito pronto para exclusão: ${novoFav.id}`)

          return cy.wrap(payload)
        })
      })
    })
  })
})