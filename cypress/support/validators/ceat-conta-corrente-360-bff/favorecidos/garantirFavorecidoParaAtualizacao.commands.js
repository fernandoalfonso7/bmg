import { favorecidosRoutes } from '../../../../routes/ceat-conta-corrente-360-bff/favorecidos.routes'

Cypress.Commands.add('garantirFavorecidoParaAtualizacao', (params) => {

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

    // ✅ 1 - Existe algum favorecido?
    if (contas.length > 0) {

      const escolhido = contas[0]

      cy.log(`✅ Favorecido encontrado: ${escolhido.id}`)

      payload.id = escolhido.id
      payload.idFavorecido = escolhido.idFavorecido

      return cy.wrap(payload)
    }

    // 🚨 2 - Não existe → cria um
    cy.log('⚠️ Nenhum favorecido encontrado — criando novo para atualização')

    return cy.ajustarPayloadCadastroFavorecido({
      path: params.path,
      body: {
        banco: 33,
        agencia: 90,
        conta: Math.floor(Math.random() * 10000),
        digitoConta: Math.floor(Math.random() * 90 + 10).toString(),
        nome: "auto-update",
        apelido: "auto-update",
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

          payload.id = novoFav.id
          payload.idFavorecido = novoFav.idFavorecido

          cy.log(`✅ Novo favorecido criado para update: ${novoFav.id}`)

          return cy.wrap(payload)
        })
      })
    })
  })
})