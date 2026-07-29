import { favorecidosRoutes } from '../../../../routes/ceat-conta-corrente-360-bff/favorecidos.routes'

Cypress.Commands.add('ajustarPayloadExclusaoFavorecido', (params) => {

  const routeConsulta = favorecidosRoutes.consulta
    .replace('{agencia}', params.path.agencia)
    .replace('{conta}', params.path.conta)

  const payload = { ...params.body }

  const normalize = (v) => String(v).trim()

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

    // ✅ verifica se o ID informado existe
    const existeId = contas.find(c =>
      normalize(c.id) === normalize(item.id) &&
      normalize(c.idFavorecido) === normalize(item.idFavorecido)
    )

    if (existeId) {
      cy.log('✅ Favorito informado existe — seguindo com exclusão')
      return cy.wrap(payload)
    }

    cy.log('⚠️ ID informado não existe — buscando outro válido')

    // ✅ tenta achar outro com mesmo idFavorecido
    const outroFavorito = contas.find(c =>
      normalize(c.idFavorecido) === normalize(item.idFavorecido)
    )

    if (outroFavorito) {
      cy.log(`✅ Substituindo ID para ${outroFavorito.id}`)

      payload[0].id = outroFavorito.id

      return cy.wrap(payload)
    }

    cy.log('⚠️ Nenhum favorito encontrado — será necessário cadastrar')

    // 🚀 CADASTRA NOVO
    const routeCadastro = favorecidosRoutes.cadastro
      .replace('{agencia}', params.path.agencia)
      .replace('{conta}', params.path.conta)

    const novoPayload = {
      banco: 33,
      agencia: 90,
      conta: Math.floor(Math.random() * 10000),
      digitoConta: Math.floor(Math.random() * 90 + 10).toString(),
      nome: "auto-gerado",
      apelido: "auto",
      inscricao: "36832788894",
      email: "auto@teste.com",
      tipoConta: 1,
      tipoFavorecido: 1
    }

    return cy.requestGlobal(
      'POST',
      Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
      routeCadastro,
      {
        body: novoPayload,
        auth: { bearer: Cypress.env('authTokenCeat') }
      }
    ).then(() => {

      cy.log('✅ Novo favorito cadastrado — consultando novamente')

      return cy.requestGlobal(
        'GET',
        Cypress.env('url').ceat['ceat-conta-corrente-360-bff'],
        routeConsulta,
        {
          auth: { bearer: Cypress.env('authTokenCeat') }
        }
      ).then((novaConsulta) => {

        const novasContas = novaConsulta.body?.data?.contas || []

        const novoFav = novasContas.find(c =>
          normalize(c.inscricao) === normalize(novoPayload.inscricao)
        )

        payload[0].id = novoFav.id
        payload[0].idFavorecido = novoFav.idFavorecido

        cy.log(`✅ Novo ID obtido: ${novoFav.id}`)

        return cy.wrap(payload)
      })
    })
  })
})