// @testExecutionKey=EFGH-4321
import exemploPage from "../../../support/pages/exemploPage"
import { fakerPT_BR as faker } from '@faker-js/faker'

let email = faker.internet.email()
let password = faker.internet.password()
let dados = Cypress.env('dadosWeb')

describe('Suite produtos', () => {
    context('Fluxo de adição de produtos ao carrinho', () => {
        before('Pré-condição: Registrar usuário', () => {
            exemploPage.acessarWebShop()
            exemploPage.registrarUsuario(
                faker.person.firstName(),
                faker.person.lastName(),
                email,
                password
            )
            exemploPage.validarRegistroSucesso(dados.msgRegistroSucesso)
        });
        it('Adicionar item ao carrinho', {jiraKey: 'EFGH-8765', tags: "@smoke1"}, () => {
            exemploPage.acessarWebShop()
            exemploPage.validarUsuarioLogado(email)
            exemploPage.navegarParaDesktops()
            exemploPage.adicionarSimpleComputerAoCarrinho()
            exemploPage.validarProdutoNoCarrinho()
        });
    });
});
