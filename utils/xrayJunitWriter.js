/**
 * Writer de JUnit XML compatível com o XRay para o Cypress.
 *
 * Roda dentro do hook `after:spec` do Cypress, lendo direto
 * o objeto `results` (que já contém `tests` e `screenshots` reais).
 *
 * Uso:
 *   const xrayWriter = require('./utils/xrayJunitWriter');
 *
 *   setupNodeEvents(on, config) {
 *     xrayWriter.register(on);
 *     on('after:spec', async (spec, results) => {
 *       await xrayWriter.writeXrayJunit(spec, results);
 *       // ...envio para XRay
 *     });
 *   }
 *
 * Coleta de jiraKey:
 *   1. Runtime — em afterEach do support, chamar
 *        cy.task('xrayCollectJiraKey', { fullTitle, jiraKey })
 *   2. Fallback — regex no source do .cy.js casando it('title', { jiraKey: 'KEY' })
 */

const fs = require('fs');
const path = require('path');

const REPORTS_DIR = 'cypress/reports';
const jiraKeyMap = new Map();

function register(on) {
  on('task', {
    xrayCollectJiraKey({ fullTitle, jiraKey }) {
      if (fullTitle && jiraKey) jiraKeyMap.set(fullTitle, jiraKey);
      return null;
    },
  });
}

function escapeXml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
    // Remove caracteres XML inválidos
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '');
}

function cdata(value) {
  return `<![CDATA[${String(value ?? '').replace(/]]>/g, ']]]]><![CDATA[>')}]]>`;
}

function readBase64(filePath) {
  try {
    return fs.readFileSync(filePath, { encoding: 'base64' });
  } catch (_) {
    return null;
  }
}

/**
 * Lê o jiraKey do source do spec quando o teste não foi capturado em runtime.
 * Casa com it('título', { jiraKey: 'KEY-123' }, ...) e variantes (it.only, etc).
 */
function parseJiraKeyFromSource(specSource, testTitle) {
  if (!specSource || !testTitle) return null;
  const escapedTitle = testTitle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  // Aceita qualquer capitalização de "jiraKey" (jirakey, JiraKey, JIRAKEY, etc.)
  const re = new RegExp(
    `it(?:\\.only|\\.skip)?\\s*\\(\\s*['"\`]${escapedTitle}['"\`]\\s*,\\s*\\{[^}]*?jirakey\\s*:\\s*['"\`]([A-Z][A-Z0-9]+-\\d+)['"\`]`,
    'is'
  );
  const m = specSource.match(re);
  return m ? m[1] : null;
}

/**
 * Verifica se o nome de um screenshot pertence ao teste informado.
 * Conversões de nome usadas no projeto:
 *   - cy.screenshotEvidencia('etapa') → "<ownTitle> - <etapa>"
 *   - afterEach (Validação final)   → "Validação final - <ownTitle>"
 * Aceita ambos os formatos e também subpastas (ex.: "web/Validação final - <ownTitle>").
 */
function screenshotBelongsToTest(name, ownTitle) {
  if (!name || !ownTitle) return false;
  const baseName = String(name).split(/[\\/]/).pop();
  return (
    baseName === `Validação final - ${ownTitle}` ||
    baseName.startsWith(`${ownTitle} - `)
  );
}

/**
 * Para cada nome de screenshot pega a captura mais recente (último retry).
 * Usa `takenAt` para definir "mais recente", já que `testAttemptIndex` não existe
 * em todas as versões do Cypress.
 */
function pickLatestScreenshotsForTest(screenshots, ownTitle) {
  const forTest = screenshots.filter((s) => screenshotBelongsToTest(s.name, ownTitle));
  if (!forTest.length) return [];
  const byName = new Map();
  for (const s of forTest) {
    const key = s.name || s.path;
    const existing = byName.get(key);
    const sAt = s.takenAt ? Date.parse(s.takenAt) : 0;
    const eAt = existing && existing.takenAt ? Date.parse(existing.takenAt) : 0;
    if (!existing || sAt >= eAt) {
      byName.set(key, s);
    }
  }
  // Ordena por takenAt para preservar a ordem cronológica das evidências
  return [...byName.values()].sort((a, b) => {
    const ta = a.takenAt ? Date.parse(a.takenAt) : 0;
    const tb = b.takenAt ? Date.parse(b.takenAt) : 0;
    return ta - tb;
  });
}

function getTestDurationSeconds(test) {
  if (typeof test.duration === 'number') return test.duration / 1000;
  if (Array.isArray(test.attempts) && test.attempts.length) {
    const total = test.attempts.reduce((acc, a) => acc + (a.wallClockDuration || a.duration || 0), 0);
    return total / 1000;
  }
  return 0;
}

function buildPropertiesXml(test, screenshotsForTest, jiraKey) {
  const lines = [];

  if (jiraKey) {
    lines.push(`        <property name="test_key" value="${escapeXml(jiraKey)}"/>`);
  }

  if (screenshotsForTest.length) {
    const items = screenshotsForTest
      .map((s) => {
        const b64 = readBase64(s.path);
        if (!b64) return null;
        const fileName = path.basename(s.path);
        return `          <item name="${escapeXml(fileName)}">${b64}</item>`;
      })
      .filter(Boolean);
    if (items.length) {
      lines.push(
        `        <property name="testrun_evidence">\n${items.join('\n')}\n        </property>`
      );
    }
  }

  if (test.state === 'failed' && test.displayError) {
    const firstLine = String(test.displayError).split('\n')[0];
    lines.push(`        <property name="testrun_comment" value="${escapeXml(firstLine)}"/>`);
  }

  if (!lines.length) return '';
  return `      <properties>\n${lines.join('\n')}\n      </properties>\n`;
}

function buildTestcaseXml(test, screenshotsForTest, jiraKey) {
  const titleArr = Array.isArray(test.title) ? test.title : [test.title];
  const ownTitle = titleArr[titleArr.length - 1] || '';
  const fullTitle = titleArr.join(' ');
  const time = getTestDurationSeconds(test).toFixed(3);

  let inner = '';

  if (test.state === 'failed') {
    const err = test.displayError || '';
    const firstLine = err.split('\n')[0] || 'Test failed';
    inner += `      <failure message="${escapeXml(firstLine)}" type="AssertionError">${cdata(err)}</failure>\n`;
  } else if (test.state === 'pending' || test.state === 'skipped') {
    inner += `      <skipped/>\n`;
  }

  inner += buildPropertiesXml(test, screenshotsForTest, jiraKey);

  return (
    `    <testcase name="${escapeXml(fullTitle)}" time="${time}" classname="${escapeXml(ownTitle)}">\n` +
    inner +
    `    </testcase>\n`
  );
}

/**
 * Agrupa testes pelo describe pai imediato (último elemento de title antes do próprio).
 * Mantém ordem de aparição do primeiro teste de cada grupo.
 */
function groupTestsBySuite(tests) {
  const groups = new Map();
  for (const t of tests) {
    const titles = Array.isArray(t.title) ? t.title : [t.title];
    const parents = titles.slice(0, -1);
    const suiteKey = parents.length ? parents.join(' > ') : 'Root Suite';
    if (!groups.has(suiteKey)) groups.set(suiteKey, { name: suiteKey, tests: [] });
    groups.get(suiteKey).tests.push(t);
  }
  return [...groups.values()];
}

/**
 * Gera o XML JUnit/XRay para um spec e grava em cypress/reports/<specBaseName>-results.xml.
 * Retorna o caminho do arquivo gravado (ou null se não houve testes a registrar).
 */
async function writeXrayJunit(spec, results) {
  const tests = (results && results.tests) || [];
  if (!tests.length) {
    console.log(`[xrayJunitWriter] Spec sem testes registrados, XML não gerado: ${spec.relative}`);
    return null;
  }
  const screenshots = (results && results.screenshots) || [];

  let specSource = '';
  try {
    specSource = fs.readFileSync(spec.absolute, 'utf8');
  } catch (_) {
    /* ignore — fica só com a coleta runtime */
  }

  const suiteGroups = groupTestsBySuite(tests);
  const specBaseName = path.basename(spec.relative);

  let suitesXml = '';
  let totalTests = 0;
  let totalFailures = 0;
  let totalSkipped = 0;
  let totalTime = 0;

  for (const group of suiteGroups) {
    const failures = group.tests.filter((t) => t.state === 'failed').length;
    const skipped = group.tests.filter((t) => t.state === 'pending' || t.state === 'skipped').length;
    const time = group.tests.reduce((acc, t) => acc + getTestDurationSeconds(t), 0);

    totalTests += group.tests.length;
    totalFailures += failures;
    totalSkipped += skipped;
    totalTime += time;

    let casesXml = '';
    for (const test of group.tests) {
      const titleArr = Array.isArray(test.title) ? test.title : [test.title];
      const fullTitle = titleArr.join(' ');
      const ownTitle = titleArr[titleArr.length - 1] || '';

      const jiraKey =
        jiraKeyMap.get(fullTitle) ||
        parseJiraKeyFromSource(specSource, ownTitle) ||
        null;

      const ssForTest = pickLatestScreenshotsForTest(screenshots, ownTitle);
      casesXml += buildTestcaseXml(test, ssForTest, jiraKey);
    }

    suitesXml +=
      `  <testsuite name="${escapeXml(group.name)}" tests="${group.tests.length}" ` +
      `failures="${failures}" skipped="${skipped}" time="${time.toFixed(3)}" ` +
      `file="${escapeXml(spec.relative)}">\n` +
      casesXml +
      `  </testsuite>\n`;
  }

  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<testsuites name="${escapeXml(specBaseName)}" tests="${totalTests}" ` +
    `failures="${totalFailures}" skipped="${totalSkipped}" time="${totalTime.toFixed(3)}">\n` +
    suitesXml +
    `</testsuites>\n`;

  const outDir = path.resolve(REPORTS_DIR);
  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, `${specBaseName}-results.xml`);
  fs.writeFileSync(outPath, xml, 'utf8');
  console.log(`[xrayJunitWriter] Report gerado: ${outPath}`);
  return outPath;
}

module.exports = {
  register,
  writeXrayJunit,
  // exportado para testes
  _internal: { parseJiraKeyFromSource, pickLatestScreenshotsForTest, screenshotBelongsToTest, jiraKeyMap },
};
