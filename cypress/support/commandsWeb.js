// =============================================================================
// Commands Web Reutilizáveis
// Comandos genéricos para testes de interface (web) que podem ser utilizados
// em qualquer page object ou spec file. Ações específicas de uma tela devem
// ficar nos respectivos Page Objects (support/pages/).
// =============================================================================

/**
 * Valida que um texto está visível na página.
 * Útil para mensagens de sucesso, erro, títulos, etc.
 *
 * @param {string} texto - Texto esperado na tela
 *
 * @example
 * cy.validarTextoVisivel('Operação realizada com sucesso')
 */
Cypress.Commands.add('validarTextoVisivel', (texto) => {
    cy.contains(texto).should('be.visible')
})

/**
 * Valida que a URL atual contém determinado trecho.
 *
 * @param {string} trecho - Texto que a URL deve conter
 *
 * @example
 * cy.validarUrlContem('/dashboard')
 */
Cypress.Commands.add('validarUrlContem', (trecho) => {
    cy.url().should('include', trecho)
})

/**
 * Preenche múltiplos campos de formulário a partir de um objeto chave/valor.
 * As chaves devem ser seletores CSS e os valores o texto a ser digitado.
 *
 * @param {Object<string, string>} campos - Mapa de seletor → valor
 * @param {Object} [opcoes={}] - Opções extras repassadas ao cy.type (ex: { log: false })
 *
 * @example
 * cy.preencherFormulario({
 *     'input[id="nome"]': 'João',
 *     'input[id="email"]': 'joao@email.com'
 * })
 */
Cypress.Commands.add('preencherFormulario', (campos, opcoes = {}) => {
    Object.entries(campos).forEach(([seletor, valor]) => {
        cy.get(seletor).clear().type(valor, opcoes)
    })
})

/**
 * Navega em menus dropdown (hover no item pai e clique no submenu).
 *
 * @param {string} containerSeletor - Seletor do container do menu
 * @param {string} menuPaiSeletor - Seletor do item pai (hover)
 * @param {string} submenuSeletor - Seletor do submenu (clique)
 *
 * @example
 * cy.selecionarMenuNavegacao('ul.top-menu', 'a[href="/computers"]', 'a[href="/desktops"]')
 */
Cypress.Commands.add('selecionarMenuNavegacao', (containerSeletor, menuPaiSeletor, submenuSeletor) => {
    cy.get(containerSeletor).find(menuPaiSeletor).trigger('mouseover')
    cy.get(containerSeletor).find(submenuSeletor).click()
})

/**
 * Aguarda até que um elemento esteja visível na tela, com timeout customizável.
 *
 * @param {string} seletor - Seletor CSS do elemento
 * @param {number} [timeout=10000] - Tempo máximo de espera em milissegundos
 *
 * @example
 * cy.aguardarElemento('div.loading', 15000)
 */
Cypress.Commands.add('aguardarElemento', (seletor, timeout = 10000) => {
    cy.get(seletor, { timeout }).should('be.visible')
})

/**
 * Clica em um elemento identificado por seletor CSS, aguardando que esteja visível.
 *
 * @param {string} seletor - Seletor CSS do elemento
 *
 * @example
 * cy.clicarElemento('button[id="salvar"]')
 */
Cypress.Commands.add('clicarElemento', (seletor) => {
    cy.get(seletor).should('be.visible').click()
})