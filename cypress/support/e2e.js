import './commandsApi'
import './commandsWeb'
import 'cypress-iframe'
import chai from 'chai'
import chaiJsonSchema from 'chai-json-schema'
import 'cypress-xray-junit-reporter/support'
import 'cypress-plugin-api'

// Registra o plugin de filtragem de testes por tags (@cypress/grep)
const { register: registerCypressGrep } = require('@cypress/grep')
registerCypressGrep()

// Registra o plugin de validação de JSON Schema via Chai
chai.use(chaiJsonSchema);
cy.chai = chai

// Impede que exceções não capturadas da aplicação (erros de JS do frontend) falhem os testes
Cypress.on('uncaught:exception', (err, runnable) => {
  return false
})

// Remove o diálogo de confirmação de saída de página ("Deseja realmente sair?")
// Cobre tanto atribuição direta (window.onbeforeunload) quanto addEventListener('beforeunload')
Cypress.on('window:before:load', (win) => {
  Object.defineProperty(win, 'onbeforeunload', {
    value: null,
    writable: false,
  })
  const originalAddEventListener = win.addEventListener.bind(win)
  win.addEventListener = (type, ...args) => {
    if (type === 'beforeunload') return
    return originalAddEventListener(type, ...args)
  }
})

// Configura defaults de screenshot
Cypress.Screenshot.defaults({ overwrite: true })

/**
 * Tenta screenshot fullPage → se falhar, tenta runner → se falhar, ignora.
 * Nunca falha o teste/hook.
 */
function safeScreenshot(name) {
  let failed = false
  const handler = () => { failed = true; return false }

  cy.once('fail', handler)
  cy.screenshot(name, { capture: 'fullPage', overwrite: true })

  cy.then(() => {
    if (!failed) { cy.removeListener('fail', handler); return }
    // fullPage falhou — tenta runner
    cy.once('fail', () => false)
    cy.screenshot(name, { capture: 'runner', overwrite: true })
  })
}

// Pós-condição global: captura screenshot ao final de cada teste
afterEach(function () {
  const test = this.currentTest
  const screenshotName = `Validação final - ${test.title}`
  cy.then(() => { cy.log(test.state) })
  cy.then(() => { safeScreenshot(screenshotName) })
})

/** Captura screenshot de etapa para evidência XRay. Nunca falha o teste.
 * @param {string} nomeEtapa - Nome descritivo da etapa
 * @example cy.screenshotEvidencia('Login realizado')
 */
Cypress.Commands.add('screenshotEvidencia', (nomeEtapa) => {
  const testTitle = Cypress.currentTest.title
  safeScreenshot(`${testTitle} - ${nomeEtapa}`)
})