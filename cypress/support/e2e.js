import './commandsApi'
import './commandsWeb'
import './commandsRetorno400'
import './commandsRetorno422'
import './commandsvalidarPdfBase64'
import 'cypress-iframe'
import chai from 'chai'
import chaiJsonSchema from 'chai-json-schema'
import 'cypress-plugin-api'
import 'cypress-mochawesome-reporter/register'
import './validators/ceat-conta-corrente-360-bff/contas/garantirContaDesbloqueada'
import './validators/ceat-conta-corrente-360-bff/contas/garantirContaBloqueada'
import './validators/ceat-conta-corrente-360-bff/infracaoPix/criarTransacaoPix.commands'
import './validators/ceat-conta-corrente-360-bff/infracaoPix/criarInfracaoPix.commands'
import './validators/ceat-conta-corrente-360-bff/favorecidos/ajustarPayloadCadastro.commands'
import './validators/ceat-conta-corrente-360-bff/favorecidos/garantirFavorecidoParaExclusao.commands'
import './validators/ceat-conta-corrente-360-bff/favorecidos/ajustarPayloadExclusaoFavorecido.commands'
import './validators/ceat-conta-corrente-360-bff/favorecidos/garantirFavorecidoParaAtualizacao.commands'
import './validators/ceat-conta-corrente-360-bff/tedAutomatico/garantirTedAutomaticoExistente'
import './validators/ceat-conta-corrente-360-bff/tedAutomatico/garantirTedAutomaticoInexistente'
import './validators/ceat-conta-corrente-360-bff/limites/validarLimites.commands'
import './validators/ceat-conta-corrente-360-bff/limites/validarLimiteOperacionalItem.commands'
import './validators/ceat-visao-360-bff/mandala/validarMandala.commands'
import './validators/ceat-visao-360-bff/biometria-digital/validarBiometriaDigital.commands'
import './validators/ceat-visao-360-bff/sessao/validarSessao.commands'
import './validators/ceat-visao-360-bff/questionario/validarQuestionario.commands'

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

// =====================================================================
// ▼▼▼ INÍCIO — SETUP XRAY (NÃO ALTERAR) ▼▼▼
// ---------------------------------------------------------------------
// Tudo entre estes marcadores é responsável por:
//   • coletar o jiraKey de cada it() e enviar ao writer (utils/xrayJunitWriter.js)
//   • capturar a screenshot "Validação final" como evidência
//   • disponibilizar o cy.screenshotEvidencia() para evidências de etapas
//
// Esses hooks são blindados com try/catch para NUNCA lançarem — se um
// afterEach global lançar, o Cypress marca todos os testes seguintes do
// spec como failed.
//
// Se precisar adicionar lógica em afterEach que NÃO seja XRay, crie um
// novo afterEach FORA deste bloco (ex.: ao final do arquivo).
// =====================================================================

// Configura defaults de screenshot (evidências XRay)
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

// Pós-condição XRay: coleta jiraKey + captura "Validação final".
afterEach(function () {
  try {
    const test = this.currentTest
    if (!test) return

    // Coleta o jiraKey definido em it('...', { jiraKey: 'XYZ-1' }, ...) e
    // envia ao processo Node via task. Cobre múltiplas localizações da
    // config nas versões do Cypress 12+/13.
    const cfg =
      test._testConfig?.unverifiedTestConfig
      || test._testConfig?._cypressTestConfig
      || test.cfg
      || {}
    // Aceita variações de capitalização (jiraKey, jirakey, JiraKey, JIRAKEY)
    const jiraKey =
      cfg.jiraKey
      || cfg.jirakey
      || cfg.JiraKey
      || cfg.JIRAKEY
      || (Object.keys(cfg).find(k => k.toLowerCase() === 'jirakey') &&
          cfg[Object.keys(cfg).find(k => k.toLowerCase() === 'jirakey')])
    if (jiraKey && typeof test.fullTitle === 'function') {
      // .then(null,()=>{}) para não falhar o teste caso a task não esteja
      // registrada (ex.: modo component, abrir sem o plugin)
      cy.task(
        'xrayCollectJiraKey',
        { fullTitle: test.fullTitle(), jiraKey },
        { log: false }
      ).then(null, () => { /* swallow */ })
    }

    const baseTitle = test.title || 'sem-titulo'
    const screenshotName = `Validação final - ${baseTitle}`

    cy.then(() => { try { safeScreenshot(screenshotName) } catch (_) { /* swallow */ } })
  } catch (e) {
    // Garantia final: nada que aconteça aqui pode falhar o teste
    // eslint-disable-next-line no-console
    console.warn('[afterEach XRay] erro ignorado:', e?.message || e)
  }
})

/**
 * Captura screenshot de etapa para evidência XRay. Nunca falha o teste.
 * @param {string} nomeEtapa - Nome descritivo da etapa
 * @example cy.screenshotEvidencia('Login realizado')
 */
Cypress.Commands.add('screenshotEvidencia', (nomeEtapa) => {
  const testTitle = Cypress.currentTest?.title || 'etapa'
  safeScreenshot(`${testTitle} - ${nomeEtapa}`)
})

// =====================================================================
// ▲▲▲ FIM — SETUP XRAY (NÃO ALTERAR) ▲▲▲
// =====================================================================
