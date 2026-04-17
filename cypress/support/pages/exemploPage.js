const url = Cypress.env('url').demoWeb

class ExemploPage {
    // Seletores de elementos da tela
    el = {
        // Seletores CSS <- Preferencial
        logoHome: 'img[alt="Tricentis Demo Web Shop"]',
        btnRegistrar: 'a[class="ico-register"]',
        btnLogin: 'a[class="ico-login"]',
        chkMale: 'input[id="gender-male"]',
        inpNome: 'input[id="FirstName"]',
        inpSobrenome: 'input[id="LastName"]',
        inpEmail: 'input[id="Email"]',
        inpSenha: 'input[id="Password"]',
        inpConfirmarSenha: 'input[id="ConfirmPassword"]',
        btnFinalizarRegistro: 'input[id="register-button"]',
        btnLoginUser: 'input[class="button-1 login-button"]',
        divTopMenu: 'ul[class="top-menu"]',
        btnComputers: 'a[href="/computers"]',
        btnDesktops: 'a[href="/desktops"]',
        txtSimpleComputer: 'Simple Computer',
        chkProcessor: 'input[id="product_attribute_75_5_31_96"]',
        btnAddCart: 'input[id="add-to-cart-button-75"]',
        txtProductAddedCart: 'The product has been added to your',
        btnCheckout: 'button[id="checkout"]',
        divBarNotificacao: 'div[id="bar-notification"]',
        linkCarrinho: 'a[href="/cart"]',
        linkProdutoCarrinho: 'a.product-name',

        // =====================================================================
        // EXEMPLOS DE LOCATORS COMPLEXOS
        // Use funções quando o elemento exige encadeamento, texto parcial,
        // ou quando precisa repassar parâmetros como { timeout }.
        // O parâmetro "opcoes" permite customizar timeout, log, etc.
        // =====================================================================

        // cy.contains(seletor, texto) — busca texto dentro de um seletor específico
        txtSimpleComputerCheckout: (opcoes = {}) =>
            cy.contains('a.product-name', 'Simple Computer', opcoes),

        // cy.get + .find — elemento dentro de um container específico
        btnCartNotificacao: (opcoes = {}) =>
            cy.get('div[id="bar-notification"]', opcoes).find('a[href="/cart"]'),

        // cy.get + .contains — texto dentro de um elemento genérico
        rotuloStatus: (opcoes = {}) =>
            cy.get('.status-label', opcoes).contains('Active', opcoes),

        // cy.get com :nth-child — selecionar item por posição na lista
        primeiroItemLista: (opcoes = {}) =>
            cy.get('ul.product-list li:nth-child(1)', opcoes),

        // cy.get com .find encadeado — elemento profundo em múltiplos níveis
        precoItemCarrinho: (opcoes = {}) =>
            cy.get('table.cart-table', opcoes).find('tr.cart-item').find('.product-unit-price'),

        // Seletores por Texto (cy.contains) — locators simples por string
        tituloBoasVindas: 'Welcome',
    }

    // ---------- Métodos de navegação ----------

    /** Acessa a página inicial da WebShop e valida que carregou corretamente */
    acessarWebShop() {
        cy.visit(url)
        cy.get(this.el.logoHome).should('be.visible')
        cy.url().should('be.equal', url)
    }

    // ---------- Métodos de registro ----------

    /** Preenche e submete o formulário de registro de novo usuário */
    registrarUsuario(nome, sobrenome, email, senha) {
        cy.get(this.el.btnRegistrar).click()
        cy.get(this.el.chkMale).click()
        cy.get(this.el.inpNome).type(nome)
        cy.get(this.el.inpSobrenome).type(sobrenome)
        cy.get(this.el.inpEmail).type(email)
        cy.get(this.el.inpSenha).type(senha, { log: false })
        cy.get(this.el.inpConfirmarSenha).type(senha, { log: false })
        cy.screenshotEvidencia('Preenchimento do formulário de registro')
        cy.get(this.el.btnFinalizarRegistro).click()
    }

    /** Valida que o registro foi concluído com sucesso */
    validarRegistroSucesso(mensagem) {
        cy.contains(mensagem).should('be.visible')
        cy.screenshotEvidencia('Confirmação de registro bem-sucedido')
    }

    // ---------- Métodos de login ----------

    /** Valida que o usuário está logado verificando o e-mail exibido na página */
    validarUsuarioLogado(email) {
        cy.contains(email).should('be.visible')
    }

    // ---------- Métodos de navegação por categorias ----------

    /** Navega pelo menu superior até a página de Desktops */
    navegarParaDesktops() {
        cy.get(this.el.divTopMenu).find(this.el.btnComputers).trigger('mouseover')
        cy.get(this.el.divTopMenu).find(this.el.btnDesktops).click()
    }

    // ---------- Métodos de produto e carrinho ----------

    /** Seleciona o produto 'Simple Computer', configura opções e adiciona ao carrinho */
    adicionarSimpleComputerAoCarrinho() {
        cy.contains(this.el.txtSimpleComputer).scrollIntoView()
        cy.screenshotEvidencia('Página de produtos')
        cy.contains(this.el.txtSimpleComputer).click()
        cy.get(this.el.chkProcessor).click()
        cy.get(this.el.btnAddCart).click()
        cy.contains(this.el.txtProductAddedCart).should('be.visible')
        cy.screenshotEvidencia('Produto adicionado ao carrinho')
    }

    /** Acessa o carrinho pela notificação e valida que o produto está presente */
    validarProdutoNoCarrinho() {
        this.el.btnCartNotificacao().click()
        this.el.txtSimpleComputerCheckout().should('be.visible')
        cy.get(this.el.btnCheckout).should('be.visible')
        cy.screenshotEvidencia('Carrinho de compras com produto adicionado')
    }
}

export default new ExemploPage()