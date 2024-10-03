/// <reference types="cypress"/>

let env = 'cadastroUnico'
Cypress.env('env', env)

describe('Cenários referentes ao ', () => {
    context('Cenários testando o envio da request', () => {
        it('CT01 - Validar POST de ', () => {
            cy.getGenerico('ROTA', id, auth)
                .then((response => {
                    cy.validarStatusCode(response, 200)
                }))
        })
    })
})