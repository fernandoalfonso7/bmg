import './commandsApi'
import './commandsDelete'
import './commandsGet'
import './commandsPatch'
import './commandsPost'
import 'cypress-iframe'
import chai from 'chai';
import chaiJsonSchema from 'chai-json-schema';

chai.use(chaiJsonSchema);
cy.chai = chai

Cypress.on('uncaught:exception', (err, runnable) => {
    // returning false here prevents Cypress from failing the test
    return false
  })
