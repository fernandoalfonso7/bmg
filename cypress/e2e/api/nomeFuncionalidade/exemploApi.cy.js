// @testExecutionKey=ABCD-1234
import { fakerPT_BR as faker } from '@faker-js/faker'

Cypress.env('env', Cypress.env('url').demoApi)
let dados = Cypress.env('dadosApi')
let usuario = faker.person.firstName() + faker.string.numeric(6)
let senha = faker.internet.password({prefix: '@' })
let token
let userId
let bookId1
let bookId2

describe('Suite Livros', () => {
    context('Fluxo de adição de livro ao usuário', () => {
        before('Pré-condição: Criar usuário e autenticar', () => {
            cy.fixture("nomeFuncionalidade/bodyCriarUser").then((body) => {
                body.userName = usuario
                body.password = senha
                cy.requestGlobal('POST', null, 'Account/v1/User', { body }).then((response) => {
                    cy.validarStatusCode(response, 201)
                    cy.validarContrato('nomeFuncionalidade/postCriarUser201.json', response.body)
                    userId = response.body.userID
                    cy.requestGlobal('POST', null, 'Account/v1/GenerateToken', { body }).then((response) => {
                        cy.validarStatusCode(response, 200)
                        token = response.body.token
                        expect(response.body.result).to.equal(dados.msgAutorizado)
                        cy.requestGlobal('POST', null, 'Account/v1/Authorized', { body }).then((response) => {
                            cy.validarStatusCode(response, 200)
                            expect(response.body).to.equal(true)
                        });
                    });
                });
            });
        });
        it('CT01 - Buscar livros', {jiraKey: 'ABCD-5678', tags: "@smoke"}, () => {
            cy.requestGlobal('GET', null, 'BookStore/v1/Books').then((response) => {
                cy.validarStatusCode(response, 200)
                cy.validarContrato('nomeFuncionalidade/getLivros200.json', response.body)
                cy.screenshotEvidencia('Resposta da API - Buscar livros')
                bookId1 = response.body.books[0].isbn
                bookId2 = response.body.books[1].isbn
            });
        });
        it('CT02 - Vincular livro ao usuário', {jiraKey: 'ABCD-9012', tags: "@smoke"}, () => {
            const novosIds = [{ isbn: bookId1 },{ isbn: bookId2 }]
            cy.fixture("nomeFuncionalidade/bodyVincularLivro").then((body) => {
                body.userId = userId
                body.collectionOfIsbns = novosIds
                cy.requestGlobal('POST', null, 'BookStore/v1/Books', { body, auth: { bearer: token } }).then((response) => {
                    cy.validarStatusCode(response, 201)
                    cy.validarContrato('nomeFuncionalidade/postVincularLivro201.json', response.body)
                    cy.screenshotEvidencia('Resposta da API - Vincular livro ao usuário')
                    const livros = [bookId1, bookId2]
                    const livrosRetorno = response.body.books.map(b => b.isbn)
                    expect(livrosRetorno).to.include.members(livros)
                });
            });
        });
        after('Pós-condição: Deletar usuário', () => {
            cy.requestGlobal('DELETE', null, 'Account/v1/User/', { idSuffix: userId, auth: { bearer: token } }).then((response) => {
                cy.validarStatusCode(response, 204)
            });
        });
    });
});