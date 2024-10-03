const { expect } = require("chai").use(require('chai-json-schema'));

Cypress.Commands.add('validarStatusCode', (response, statusCode) => {
   expect(response.status).to.equal(statusCode)
   cy.log('Status code validado com sucesso: ' + statusCode)
});

Cypress.Commands.add('validarValorCampo', (response, campo, valor) => {
   expect(response).to.have.property(campo, valor);
   cy.log(`Valor do campo ${campo} validado com sucesso!`)
});

Cypress.Commands.add('validarContainsCampo', (response, campo, valor) => {
    expect(response).to.contains(valor);
    cy.log(`Valor do campo ${campo} validado com sucesso!`)
 });

Cypress.Commands.add('validarValorCampoVetor', (response, campo, valor) => {
   const tamanho = response.length;
   for (let i = 0; i < tamanho; i++) {
      expect(response[i]).to.have.property(campo, valor);
   }
   cy.log(`Valor do campo ${campo} validado com sucesso!`)
});

Cypress.Commands.add('validarContrato', (schemaPath, responseBody) => {
   cy.log('Response Body:', JSON.stringify(responseBody, null, 2));
   cy.readFile(`cypress/schemas/${schemaPath}`).then((schema) => {
      expect(responseBody).to.be.jsonSchema(schema);
      cy.log('Contrato validado com sucesso!')
   });
});

Cypress.Commands.add('obterDataAtual', () => {
   const dataAtual = new Date()
   const ano = dataAtual.getFullYear()
   const mes = (dataAtual.getMonth() + 1).toString().padStart(2,'0')
   const dia = dataAtual.getDate().toString().padStart(2,'0')
   return `${dia}/${mes}/${ano}`
})