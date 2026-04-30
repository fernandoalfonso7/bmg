# CTQA - Projeto Base de Automação com Cypress

## 📚 Central de Documentações

Toda documentação complementar e artigos sobre tópicos específicos podem ser encontrados na nossa central:

**🔗 [Central de Documentação - Automação Cypress](https://bancobmg.sharepoint.com/sites/coe/SitePages/Automa%C3%A7%C3%A3o%20Cypress.aspx)**

---

## Índice

1. [Visão Geral](#visão-geral)
2. [Pré-requisitos](#pré-requisitos)
3. [Instalação e Primeiro Setup](#instalação-e-primeiro-setup)
4. [Estrutura do Projeto](#estrutura-do-projeto)
5. [Configuração de Ambiente (hml.json)](#configuração-de-ambiente-hmljson)
6. [Variáveis Sensíveis (cypress.env.json)](#variáveis-sensíveis-cypressenvjson)
7. [Pasta Support — Comandos e Pages](#pasta-support--comandos-e-pages)
8. [Padrão Page Objects](#padrão-page-objects)
9. [Autocomplete com index.d.ts](#autocomplete-com-indexdts)
10. [Sistema de Tags (@cypress/grep)](#sistema-de-tags-cypressgrep)
11. [Integração com Xray (Jira)](#integração-com-xray-jira)
12. [Validação de Contrato (JSON Schema)](#validação-de-contrato-json-schema)
13. [Fixtures — Dados de Teste](#fixtures--dados-de-teste)
14. [Executando os Testes](#executando-os-testes)
15. [Executando Regressivo com Xray](#executando-regressivo-com-xray)
16. [Pipeline (Azure DevOps)](#pipeline-azure-devops)
17. [Git — Boas Práticas para Trabalho em Equipe](#git--boas-práticas-para-trabalho-em-equipe)

---

## Visão Geral

Este é o **projeto base** de automação de testes do time de Automação do CoE de Qualidade, construído com [Cypress](https://www.cypress.io/). Ele serve como template para que qualquer equipe crie seu próprio projeto de automação já com toda a estrutura, padrões e integrações configuradas.

**O que já vem pronto:**
- Estrutura de pastas organizada para testes de API e Web
- Padrão **Page Objects** para testes web
- Comandos customizados reutilizáveis (API e Web)
- Integração com **Xray** (Jira) — envio automático de resultados e evidências
- Sistema de **tags** para filtrar testes (`@smoke`, `@regression`, etc.)
- Validação de **contrato** (JSON Schema) para APIs
- Configuração multi-ambiente (HML, PRD, etc.)
- Pipeline **Azure DevOps** configurada
- Gerador de dados fake com **Faker.js**
- Plugin de **screenshots automáticos** como evidências

---

## Pré-requisitos

Antes de começar, certifique-se de ter instalado:

| Ferramenta | Versão mínima | Link |
|---|---|---|
| **Node.js** | 18.x ou superior | [nodejs.org](https://nodejs.org/) |
| **Git** | 2.x | [git-scm.com](https://git-scm.com/) |
| **VS Code** (recomendado) | Última versão | [code.visualstudio.com](https://code.visualstudio.com/) |

> **Dica:** Para verificar se já tem o Node instalado, abra o terminal e digite `node -v`. Para o Git: `git -v`.

---

## Instalação e Primeiro Setup

### 1. Clonar o repositório

```bash
git clone <url-do-repositorio>
cd ctqa-automacao-qa
```

### 2. Instalar dependências

```bash
npm install
```

> O comando `npm install` também aplica automaticamente patches necessários (via `patch-package`) em bibliotecas de terceiros.

### 3. Criar o arquivo de variáveis locais

Crie o arquivo `cypress.env.json` na raiz do projeto (veja a seção [Variáveis Sensíveis](#variáveis-sensíveis-cypressenvjson) para detalhes).

### 4. Abrir o Cypress

```bash
npm run open
```

Isso abrirá a interface gráfica do Cypress onde você poderá ver e executar os testes.

---

## Estrutura do Projeto

```
📁 ctqa-automacao-qa/
│
├── 📄 cypress.config.js          # Configuração principal do Cypress
├── 📄 cypress.env.json            # Variáveis sensíveis (NÃO vai pro Git)
├── 📄 package.json                # Dependências e scripts
├── 📄 azure-pipelines.yml         # Pipeline de CI/CD
│
├── 📁 cypress/
│   ├── 📁 config/                 # Arquivos de configuração por ambiente
│   │   └── 📄 hml.json            #   → Configurações de homologação
│   │
│   ├── 📁 e2e/                    # Arquivos de teste (.cy.js)
│   │   ├── 📁 api/                #   → Testes de API
│   │   │   └── 📁 nomeFuncionalidade/
│   │   │       └── 📄 exemploApi.cy.js
│   │   └── 📁 web/                #   → Testes Web (interface)
│   │       └── 📁 nomeFuncionalidade/
│   │           └── 📄 exemploWeb.cy.js
│   │
│   ├── 📁 fixtures/               # Dados estáticos para testes (bodies, payloads)
│   │   └── 📁 nomeFuncionalidade/
│   │       ├── 📄 bodyCriarUser.json
│   │       └── 📄 bodyVincularLivro.json
│   │
│   ├── 📁 schemas/                # JSON Schemas para validação de contrato
│   │   └── 📁 nomeFuncionalidade/
│   │       ├── 📄 getLivros200.json
│   │       ├── 📄 postCriarUser201.json
│   │       └── 📄 postVincularLivro201.json
│   │
│   ├── 📁 reports/                # Relatórios XML gerados (NÃO vai pro Git)
│   ├── 📁 screenshots/            # Screenshots capturados (NÃO vai pro Git)
│   ├── 📁 downloads/              # Arquivos baixados durante testes
│   │
│   └── 📁 support/                # Comandos, pages e configuração global
│       ├── 📄 e2e.js              #   → Boot do Cypress (imports, plugins, hooks globais)
│       ├── 📄 commandsApi.js      #   → Comandos customizados para testes de API
│       ├── 📄 commandsWeb.js      #   → Comandos customizados para testes Web
│       ├── 📄 index.d.ts          #   → Autocomplete e documentação dos comandos
│       └── 📁 pages/              #   → Page Objects para testes Web
│           └── 📄 exemploPage.js
│
├── 📁 patches/                    # Patches em libs de terceiros (patch-package)
│   └── 📄 cypress-xray-junit-reporter+1.1.12.patch
│
└── 📁 utils/                      # Utilitários do projeto
    └── 📄 resultsXrayUpload.js    #   → Script de upload de resultados para Xray
```

### Convenção de pastas

- Dentro de `e2e/`, `fixtures/` e `schemas/`, agrupe os arquivos **por funcionalidade** (ex: `login/`, `pagamentos/`, `cadastro/`).
- O nome da pasta deve representar a funcionalidade do sistema sendo testada.
- Os arquivos de teste devem seguir o padrão `nomeDoTeste.cy.js`.

### Convenção de nomenclatura — camelCase

Todos os arquivos e pastas do projeto seguem o padrão **camelCase**. Nesse padrão, a primeira palavra começa com letra **minúscula** e cada palavra seguinte começa com letra **maiúscula**, sem espaços ou separadores:

| Padrão | Exemplo | Usado em |
|---|---|---|
| `camelCase` | `exemploApi.cy.js` | Arquivos de teste (`.cy.js`) |
| `camelCase` | `commandsApi.js` | Arquivos de suporte |
| `camelCase` | `bodyCriarUser.json` | Fixtures |
| `camelCase` | `getLivros200.json` | Schemas |
| `camelCase` | `exemploPage.js` | Page Objects |
| `camelCase` | `nomeFuncionalidade/` | Pastas de funcionalidade |

**Como funciona:**
- Junte as palavras sem espaço, traço ou underline.
- A primeira letra fica minúscula.
- Cada palavra seguinte começa com maiúscula.

```
✅ bodyCriarUser.json       (camelCase)
✅ exemploWeb.cy.js          (camelCase)
✅ resultsXrayUpload.js      (camelCase)
❌ body_criar_user.json      (snake_case — não usar)
❌ Body-Criar-User.json      (kebab-case — não usar)
❌ BodyCriarUser.json        (PascalCase — não usar para arquivos)
```

> **Exceções**: arquivos de configuração raiz (`cypress.config.js`, `package.json`, `azure-pipelines.yml`) seguem as convenções do próprio ecossistema e não precisam ser renomeados.

---

## Configuração de Ambiente (hml.json)

O arquivo `cypress/config/hml.json` contém as configurações específicas do ambiente de **homologação**. Ele é carregado automaticamente pelo `cypress.config.js` durante a inicialização.

### Como funciona

No `cypress.config.js`, a função `getConfigurationByFile` lê o arquivo JSON da pasta `cypress/config/` e mescla seu conteúdo com as configurações do Cypress:

```javascript
const file = config.env.configFile || "hml"; // padrão: hml
const customConfig = await getConfigurationByFile(file);
return { ...config, ...customConfig };
```

### Estrutura do hml.json

```json
{
    "env": {
        "url": {
            "demoApi": "https://demoqa.com/",
            "demoWeb": "https://demowebshop.tricentis.com/"
        },
        "dadosApi": {
            "nome": "joao",
            "login": 123456,
            "msgAutorizado": "User authorized successfully."
        },
        "dadosWeb": {
            "nome": "maria",
            "login": 123456,
            "msgRegistroSucesso": "Your registration completed"
        }
    }
}
```

- **`url`**: Armazene aqui todas as URLs base das APIs e aplicações web do seu projeto.
- **`dadosApi` / `dadosWeb`**: Dados de teste específicos do ambiente (mensagens esperadas, nomes, IDs, etc.)

### Como acessar esses dados nos testes

```javascript
// Acessar uma URL
const urlApi = Cypress.env('url').demoApi   // "https://demoqa.com/"

// Acessar dados de teste
const dados = Cypress.env('dadosApi')
console.log(dados.msgAutorizado)            // "User authorized successfully."
```

### Como criar outro ambiente (ex: PRD)

1. Crie um novo arquivo `cypress/config/prd.json` com a mesma estrutura:

```json
{
    "env": {
        "url": {
            "demoApi": "https://api.producao.com.br/",
            "demoWeb": "https://app.producao.com.br/"
        },
        "dadosApi": {
            "nome": "admin",
            "login": 789012,
            "msgAutorizado": "User authorized successfully."
        }
    }
}
```

2. Execute os testes apontando para o novo ambiente:

```bash
npx cypress open --env configFile=prd
npx cypress run --env configFile=prd
```

> Se nenhum `configFile` for passado, o projeto usa `hml` por padrão.

---

## Variáveis Sensíveis (cypress.env.json)

O arquivo `cypress.env.json` fica na **raiz** do projeto e serve para armazenar **dados sensíveis** que **não devem** ser versionados pelo Git (senhas, tokens, credenciais, flags de controle).

### Por que ele é necessário?

- **Segurança**: Credenciais não ficam expostas no repositório.
- **Flexibilidade**: Cada pessoa do time pode ter suas próprias credenciais locais.
- **Praticidade**: O Cypress carrega esse arquivo automaticamente — tudo que estiver nele fica disponível via `Cypress.env()`.

### Por que NÃO vai para o Git?

O arquivo está listado no `.gitignore`. Isso significa que ele nunca será commitado. Cada pessoa que clonar o projeto precisa criar o seu manualmente.

### Como configurar em um projeto novo

Ao clonar o projeto pela primeira vez, crie o arquivo `cypress.env.json` na raiz:

```json
{
    "usuario": {
        "login": "seu.email@bmg.com",
        "senha": "SuaSenhaAqui123"
    },
    "SEND_RESULTS": false
}
```

> **⚠️ IMPORTANTE**: Nunca compartilhe esse arquivo por e-mail, chat ou qualquer outro meio. Cada pessoa cria o seu localmente.

### Exemplo de uso real

Imagine que seu projeto testa uma aplicação que exige login. O `cypress.env.json` ficaria assim:

```json
{
    "usuario": {
        "login": "qa.automacao@bmg.com",
        "senha": "MinhaSenh@Segur4!"
    },
    "adminApi": {
        "clientId": "meuClientId",
        "clientSecret": "meuClientSecret"
    },
    "SEND_RESULTS": false
}
```

Nos testes, você acessa assim:

```javascript
const usuario = Cypress.env('usuario')

cy.get('input[id="email"]').type(usuario.login)
cy.get('input[id="password"]').type(usuario.senha, { log: false }) // log: false oculta a senha no log
```

### Campos importantes

| Campo | Descrição |
|---|---|
| `usuario.login` | Login/e-mail para autenticação nos testes |
| `usuario.senha` | Senha do usuário (nunca comitar!) |
| `SEND_RESULTS` | Se `true`, envia resultados para o Xray após execução. Mantenha `false` no dia a dia |

### Diferença entre `cypress.env.json` e `hml.json`

| | `cypress.env.json` | `cypress/config/hml.json` |
|---|---|---|
| **Conteúdo** | Credenciais e flags sensíveis | URLs, dados de teste do ambiente |
| **Versionado no Git?** | ❌ Não | ✅ Sim |
| **Quem configura?** | Cada pessoa localmente | Compartilhado pelo time |
| **Acesso** | `Cypress.env('campo')` | `Cypress.env('campo')` |

---

## Pasta Support — Comandos e Pages

A pasta `cypress/support/` é o coração da reutilização do projeto. Tudo que é carregado antes dos testes vive aqui.

### e2e.js — Arquivo de boot

Este arquivo é executado **antes de cada spec file**. Ele:

- Importa os comandos customizados (`commandsApi.js` e `commandsWeb.js`)
- Registra plugins (iframe, API, grep, xray)
- Configura o Chai com JSON Schema
- Trata exceções não capturadas do frontend (para não falhar o teste)
- Remove diálogos de `beforeunload` (confirmação de saída)
- Configura o **afterEach** global que captura screenshot ao final de cada teste
- Define o comando `cy.screenshotEvidencia()`

> Você normalmente não precisa alterar este arquivo, a menos que queira adicionar algum plugin global.

### commandsApi.js — Comandos para testes de API

Contém comandos reutilizáveis para testes de API:

| Comando | Descrição |
|---|---|
| `cy.requestGlobal(method, url, endpoint, options)` | Requisição HTTP unificada com múltiplas formas de auth |
| `cy.validarStatusCode(response, statusCode)` | Valida código HTTP |
| `cy.validarValorCampo(response, campo, valor)` | Valida valor exato de um campo |
| `cy.validarContainsCampo(response, campo, valor)` | Valida que contém um valor |
| `cy.validarValorCampoVetor(response, campo, valor)` | Valida campo em todos os itens de um array |
| `cy.validarContrato(schemaPath, responseBody)` | Valida contrato via JSON Schema |
| `cy.obterDataAtual()` | Retorna data atual em `DD/MM/AAAA` |

### commandsWeb.js — Comandos para testes Web

Contém comandos reutilizáveis para testes de interface:

| Comando | Descrição |
|---|---|
| `cy.validarTextoVisivel(texto)` | Valida que um texto está visível na tela |
| `cy.validarUrlContem(trecho)` | Valida que a URL contém um trecho |
| `cy.preencherFormulario(campos, opcoes)` | Preenche múltiplos campos de um formulário |
| `cy.selecionarMenuNavegacao(container, pai, submenu)` | Navega por menu com hover |
| `cy.aguardarElemento(seletor, timeout)` | Aguarda elemento ficar visível |
| `cy.clicarElemento(seletor)` | Clica em elemento após validar visibilidade |

### pages/ — Page Objects

Contém as classes de Page Object para testes web. Cada tela da aplicação deve ter seu próprio arquivo aqui. Veja a seção [Padrão Page Objects](#padrão-page-objects).

---

## Padrão Page Objects

O **Page Object** é um padrão de design onde cada página (ou tela) da aplicação é representada por uma **classe JavaScript**. Essa classe encapsula os **seletores** e as **ações** possíveis naquela página.

### Por que usar Page Objects?

1. **Manutenção fácil**: Se um seletor mudar, você altera em **um único lugar** (a Page), não em dezenas de testes.
2. **Legibilidade**: O spec file fica limpo e descreve o comportamento, não detalhes técnicos de DOM.
3. **Reutilização**: Múltiplos testes podem usar os mesmos métodos.
4. **Padronização**: Todo o time segue a mesma estrutura.

### Estrutura de uma Page

Toda Page Object segue este padrão:

```javascript
// cypress/support/pages/loginPage.js

const url = Cypress.env('url').minhaApp

class LoginPage {
    // === SELETORES ===
    // Agrupe todos os seletores no objeto "el"
    el = {
        // Seletores simples (CSS) — preferencial
        inputEmail: 'input[id="email"]',
        inputSenha: 'input[id="password"]',
        btnEntrar: 'button[id="login"]',
        msgErro: 'div.error-message',

        // Seletores complexos (quando precisa de encadeamento ou texto parcial)
        msgBoasVindas: (opcoes = {}) =>
            cy.contains('h1', 'Bem-vindo', opcoes),
    }

    // === MÉTODOS ===
    // Cada ação na página vira um método

    /** Acessa a página de login */
    acessar() {
        cy.visit(url + '/login')
        cy.get(this.el.inputEmail).should('be.visible')
    }

    /** Realiza login com as credenciais informadas */
    realizarLogin(email, senha) {
        cy.get(this.el.inputEmail).type(email)
        cy.get(this.el.inputSenha).type(senha, { log: false })
        cy.screenshotEvidencia('Formulário de login preenchido')
        cy.get(this.el.btnEntrar).click()
    }

    /** Valida que o login foi bem-sucedido */
    validarLoginSucesso() {
        this.el.msgBoasVindas().should('be.visible')
        cy.screenshotEvidencia('Login realizado com sucesso')
    }

    /** Valida mensagem de erro no login */
    validarErroLogin(mensagem) {
        cy.get(this.el.msgErro).should('contain', mensagem)
    }
}

// Exporta uma instância única (Singleton)
export default new LoginPage()
```

### Usando a Page no teste

```javascript
import loginPage from "../../../support/pages/loginPage"

describe('Login', () => {
    it('Deve logar com sucesso', { tags: "@smoke" }, () => {
        loginPage.acessar()
        loginPage.realizarLogin('usuario@bmg.com', 'Senha123')
        loginPage.validarLoginSucesso()
    })
})
```

### Boas práticas

| Prática | Motivo |
|---|---|
| Seletores ficam no objeto `el` | Centraliza em um único lugar, fácil de manter |
| Prefira seletores CSS (`input[id="x"]`) | Mais estáveis que XPath, mais rápidos |
| Use funções em `el` para seletores complexos | Permite `cy.contains`, encadeamento, `cy.get().find()` |
| Um método = uma ação | `realizarLogin()`, não `digitarEmailESenha()` |
| Exporte como `new MinhaPage()` | Evita instanciar em cada teste |
| Use `cy.screenshotEvidencia()` nos métodos | Gera evidências para o Xray automaticamente |
| Não coloque assertions complexos na Page | A Page executa ações; o teste (`it`) valida o resultado |

### Tipos de seletores no objeto `el`

```javascript
el = {
    // ✅ Seletor CSS simples (preferencial)
    btnSalvar: 'button[id="salvar"]',

    // ✅ Seletor complexo com cy.contains (texto dentro de seletor)
    tituloSecao: (opcoes = {}) =>
        cy.contains('h2', 'Minha Seção', opcoes),

    // ✅ Seletor com encadeamento (elemento dentro de container)
    itemLista: (opcoes = {}) =>
        cy.get('ul.lista', opcoes).find('li.ativo'),

    // ✅ Seletor por posição
    primeiroItem: (opcoes = {}) =>
        cy.get('ul li:nth-child(1)', opcoes),

    // ✅ Texto puro para cy.contains
    msgSucesso: 'Operação realizada',
}
```

> O parâmetro `(opcoes = {})` permite passar timeout customizado: `this.el.tituloSecao({ timeout: 15000 })`.

---

## Autocomplete com index.d.ts

O arquivo `cypress/support/index.d.ts` fornece **autocomplete** e **documentação inline** para todos os comandos customizados do projeto (os que são adicionados com `Cypress.Commands.add()`).

### Como funciona

O TypeScript (e por extensão o VS Code) não sabe que existem comandos como `cy.requestGlobal()` ou `cy.screenshotEvidencia()`, porque eles são adicionados dinamicamente em runtime. O arquivo `.d.ts` declara a assinatura de cada comando, então o editor consegue:

- Mostrar o comando no autocomplete ao digitar `cy.`
- Exibir a documentação JSDoc ao passar o mouse
- Mostrar os parâmetros esperados e seus tipos
- Alertar se um parâmetro obrigatório estiver faltando

### Como usar

Na maioria dos casos, funciona automaticamente. Se não funcionar, adicione esta linha no **topo** do seu arquivo `.cy.js`:

```javascript
/// <reference path="../../support/index.d.ts" />
```

### Como documentar novos comandos

Quando criar um comando novo, siga estes passos:

**1. Crie o comando** (ex: em `commandsApi.js`):

```javascript
Cypress.Commands.add('validarCampoNaoVazio', (response, campo) => {
    expect(response).to.have.property(campo).and.not.be.empty
})
```

**2. Adicione a definição** em `cypress/support/index.d.ts`:

```typescript
/**
 * Valida que um campo do objeto não está vazio.
 *
 * @param response - Objeto a ser validado
 * @param campo - Nome da propriedade
 *
 * @example
 * cy.validarCampoNaoVazio(response.body, 'nome')
 */
validarCampoNaoVazio(response: object, campo: string): Chainable<void>;
```

### Métodos nativos vs. comandos customizados

| | Métodos nativos (`cy.get`, `cy.visit`, etc.) | Comandos customizados (`cy.requestGlobal`, etc.) |
|---|---|---|
| **Autocomplete** | ✅ Automático (vem com o Cypress) | ⚠️ Precisa do `index.d.ts` |
| **Documentação** | ✅ Automática | ⚠️ Precisa do JSDoc no `.d.ts` |
| **Onde mora** | `node_modules/cypress/types/` | `cypress/support/index.d.ts` |
| **Quem mantém** | Equipe do Cypress | Nosso time |

---

## Sistema de Tags (@cypress/grep)

O projeto utiliza o plugin **[@cypress/grep](https://github.com/cypress-io/cypress/tree/develop/npm/grep)** para permitir a **filtragem de testes por tags**. Isso é essencial para executar subconjuntos de testes (ex: só os smoke, só os de regressão).

### Como funciona

As tags são definidas no **terceiro argumento** do `it()`, dentro da propriedade `tags`:

```javascript
it('Deve criar usuário com sucesso', { tags: "@smoke" }, () => {
    // ...
})
```

### Tags comuns

| Tag | Quando usar |
|---|---|
| `@smoke` | Testes críticos de sanidade — roda em todo deploy |
| `@regression` | Testes de regressão completa |
| `@api` | Testes exclusivamente de API |
| `@web` | Testes de interface |
| `@[JIRA-KEY]` | Filtrar por história/funcionalidade específica |

### Como executar por tag

```bash
# Executar somente testes com tag @smoke
npx cypress run --env grepTags="@smoke"

# Executar somente testes com tag @regression
npx cypress run --env grepTags="@regression"

# Executar testes que tenham @smoke E @api (AND)
npx cypress run --env grepTags="@smoke+@api"

# Executar testes que tenham @smoke OU @regression (OR)
npx cypress run --env grepTags="@smoke @regression"

# Excluir testes com determinada tag (NOT)
npx cypress run --env grepTags="-@slow"

# Filtrar por nome do teste (grep por texto)
npx cypress run --env grep="Deve criar usuário"
```

### Exemplo real em um spec

```javascript
describe('Suite de Pagamentos', () => {
    it('CT01 - Pagamento via PIX', { tags: "@smoke" }, () => {
        // Este teste roda no smoke e no regressivo
    })

    it('CT02 - Pagamento via boleto', { tags: "@regression" }, () => {
        // Este teste roda apenas no regressivo
    })

    it('CT03 - Pagamento com cartão internacional', { tags: ["@regression", "@cartao"] }, () => {
        // Múltiplas tags — roda no regressivo e quando filtrar por @cartao
    })
})
```

### Configuração

As tags já vêm configuradas no `cypress.config.js`:

```javascript
env: {
    grepFilterSpecs: true,   // Filtra specs inteiros se nenhum teste bater
    grepOmitFiltered: true   // Omite testes filtrados do relatório
}
```

> **`grepFilterSpecs: true`** é muito importante: se nenhum teste de um spec bater com a tag, **o arquivo inteiro é ignorado**, economizando tempo de execução.

---

## Integração com Xray (Jira)

O projeto possui integração completa com o **Xray** (plugin de testes do Jira). Isso permite que a execução dos testes automatizados **atualize automaticamente** os resultados no Jira, com screenshots como evidências.

### Como funciona o fluxo

1. Cada spec file declara o `@testExecutionKey` (chave da execução no Jira)
2. Cada `it()` declara o `jiraKey` (chave do test case no Jira)
3. Ao rodar os testes, um XML é gerado em `cypress/reports/`
4. Após a execução de cada spec, o XML é enviado ao Xray via API
5. O Xray recebe os resultados (passou/falhou) + screenshots de evidência

### Configuração do spec file

No início de cada arquivo `.cy.js`, declare a chave da **Test Execution** como um comentário:

```javascript
// @testExecutionKey=PROJ-1234
```

Em cada `it()`, declare a chave do **Test Case** no Jira:

```javascript
it('CT01 - Buscar livros', { jiraKey: 'PROJ-5678', tags: "@smoke" }, () => {
    // ...
})
```

### Exemplo completo

```javascript
// @testExecutionKey=PROJ-1234
import { fakerPT_BR as faker } from '@faker-js/faker'

describe('Suite Pagamentos', () => {
    it('CT01 - Pagamento via PIX', { jiraKey: 'PROJ-5678', tags: "@smoke" }, () => {
        // ... ações do teste ...
        cy.screenshotEvidencia('Pagamento realizado com sucesso')
    })

    it('CT02 - Pagamento via boleto', { jiraKey: 'PROJ-9012', tags: "@regression" }, () => {
        // ... ações do teste ...
        cy.screenshotEvidencia('Boleto gerado')
    })
})
```

### Comando `cy.screenshotEvidencia()`

Use este comando durante o teste para capturar **screenshots intermediários** que serão enviados como evidência ao Xray:

```javascript
cy.screenshotEvidencia('Login realizado')
cy.screenshotEvidencia('Formulário preenchido')
cy.screenshotEvidencia('Mensagem de sucesso exibida')
```

Cada chamada gera um screenshot com o nome: `<título do teste> - <nome da etapa>`.

> Além disso, o projeto captura automaticamente um screenshot ao final de **cada teste** (via `afterEach` global no `e2e.js`), então mesmo sem usar `cy.screenshotEvidencia()`, um screenshot final sempre é gerado.

### Habilitando o envio para o Xray

O envio é controlado pela variável `SEND_RESULTS` no `cypress.env.json`:

```json
{
    "SEND_RESULTS": true
}
```

Ou via linha de comando:

```bash
npx cypress run --env SEND_RESULTS=true
```

> **Importante**: Mantenha `SEND_RESULTS: false` durante o desenvolvimento. Ative apenas quando quiser enviar os resultados (ex: regressivo oficial).

### Configuração de credenciais do Xray

As credenciais de autenticação com a API do Xray (Client ID e Client Secret) ficam no arquivo `utils/resultsXrayUpload.js`. Essas credenciais são fornecidas pelo administrador do Xray.

---

## Validação de Contrato (JSON Schema)

Para testes de API, o projeto suporta **validação de contrato** usando JSON Schema. Isso garante que a estrutura da resposta da API (campos, tipos, obrigatoriedade) está de acordo com o esperado.

### Como funciona

1. Crie um arquivo JSON Schema em `cypress/schemas/<funcionalidade>/`
2. Use o comando `cy.validarContrato()` no teste

### Exemplo de schema

`cypress/schemas/usuarios/getUsuario200.json`:
```json
{
    "$schema": "http://json-schema.org/draft-07/schema#",
    "type": "object",
    "properties": {
        "id": { "type": "number" },
        "nome": { "type": "string" },
        "email": { "type": "string" }
    },
    "required": ["id", "nome", "email"]
}
```

### Usando no teste

```javascript
cy.requestGlobal('GET', null, '/v1/usuarios/123').then((response) => {
    cy.validarStatusCode(response, 200)
    cy.validarContrato('usuarios/getUsuario200.json', response.body)
})
```

### Convenção de nomenclatura

O nome do arquivo de schema segue o padrão: `<metodo><Descricao><statusCode>.json`

Exemplos:
- `getLivros200.json`
- `postCriarUser201.json`
- `deleteUsuario204.json`

> **Dica**: Use o site [jsonschema.net](https://www.jsonschema.net/) para gerar schemas automaticamente a partir de um JSON de exemplo.

---

## Fixtures — Dados de Teste

A pasta `cypress/fixtures/` armazena **dados estáticos** usados nos testes, como payloads de requisições, corpos de request, etc.

### Exemplo

`cypress/fixtures/nomeFuncionalidade/bodyCriarUser.json`:
```json
{
    "userName": "string",
    "password": "string"
}
```

### Usando no teste

```javascript
cy.fixture('nomeFuncionalidade/bodyCriarUser').then((body) => {
    body.userName = 'meuUsuario'
    body.password = 'minhaSenha'
    cy.requestGlobal('POST', null, '/Account/v1/User', { body })
})
```

> O `cy.fixture()` lê o arquivo JSON e permite que você sobrescreva os valores antes de usar, mantendo a estrutura como template.

---

## Executando os Testes

### Modo interativo (desenvolvimento)

```bash
# Abre a interface gráfica do Cypress
npm run open
```

Use o modo interativo para **desenvolver e debugar** testes. Você verá o navegador e o passo-a-passo da execução.

### Modo headless (CI/CD e regressivo)

```bash
# Executar todos os testes
npx cypress run

# Executar apenas testes @smoke
npx cypress run --env grepTags="@smoke"

# Executar um spec específico
npx cypress run --spec "cypress/e2e/api/nomeFuncionalidade/exemploApi.cy.js"

# Executar com navegador específico
npx cypress run --browser chrome

# Executar testes de uma pasta inteira
npx cypress run --spec "cypress/e2e/api/**/*.cy.js"

# Combinar filtros
npx cypress run --env grepTags="@smoke",configFile=hml --spec "cypress/e2e/web/**/*.cy.js"
```

### Script do package.json

```bash
# Roda testes @smoke (já configurado no package.json)
npm run cy:run
```

---

## Executando Regressivo com Xray

O fluxo completo para uma **execução regressiva oficial** com envio de resultados ao Xray:

### Passo a passo

**1. Prepare o ambiente**
- Garanta que o `cypress.env.json` está configurado (credenciais, `SEND_RESULTS`)
- Verifique que os `@testExecutionKey` e `jiraKey` estão corretos nos specs

**2. Configure o `cypress.env.json` para enviar resultados**

```json
{
    "usuario": {
        "login": "qa.automacao@bmg.com",
        "senha": "MinhaSenh@Segur4!"
    },
    "SEND_RESULTS": true
}
```

**3. Execute os testes**

```bash
# Regressivo completo
npx cypress run --env SEND_RESULTS=true

# Regressivo apenas @smoke
npx cypress run --env grepTags="@smoke",SEND_RESULTS=true

# Regressivo de um módulo específico
npx cypress run --spec "cypress/e2e/api/pagamentos/**/*.cy.js" --env SEND_RESULTS=true
```

**4. Verifique no Jira**
- Acesse a Test Execution no Jira (ex: `PROJ-1234`)
- Os resultados (Passed/Failed) estarão atualizados
- Os screenshots estarão como evidências em cada Test Case

### Checklist pré-regressivo

- [ ] Testes passando localmente
- [ ] `@testExecutionKey` correto em cada spec
- [ ] `jiraKey` correto em cada `it()`
- [ ] Tags configuradas nos testes
- [ ] `SEND_RESULTS` setado como `true`
- [ ] Ambiente correto (`hml` ou outro)

---

## Pipeline (Azure DevOps)

O arquivo `azure-pipelines.yml` configura a execução dos testes no CI/CD do Azure DevOps. Ele utiliza um template compartilhado:

```yaml
pool:
  name: bmg-eks-front-qa

resources:
  repositories:
    - repository: template
      type: git
      name: asre/asre-manifests-templates
      ref: feature/esteira-qa

extends:
    template: pipeline/front/azure-pipelines-automacao-qa.yaml@template
```

A pipeline é responsável por:
- Instalar dependências
- Executar os testes
- Enviar resultados para o Xray
- Publicar relatórios e artefatos

> As configurações detalhadas da pipeline estão no template referenciado. Consulte o time de DevOps para ajustes.

---

## Git — Boas Práticas para Trabalho em Equipe

### Conceitos básicos

O **Git** é o sistema de controle de versão que permite que várias pessoas trabalhem no mesmo projeto sem conflitos. Pense nele como um "histórico de alterações" onde cada mudança fica registrada.

Conceitos importantes:

- **Branch (ramificação):** Uma cópia isolada do código onde você faz suas alterações sem afetar o trabalho dos outros.
- **Commit:** Um "checkpoint" das suas alterações com uma mensagem descritiva.
- **Push:** Enviar seus commits para o repositório remoto (na nuvem).
- **Pull:** Baixar as alterações mais recentes do repositório remoto.
- **Merge:** Juntar as alterações de uma branch com outra.
- **Pull Request (PR):** Solicitação para que sua branch seja revisada e integrada na branch principal.

### Fluxo de trabalho recomendado

#### 1. Sempre atualize sua branch principal antes de começar

```bash
git checkout main
git pull origin main
```

> ⚠️ **Nunca faça alterações diretamente na branch `main`.** Ela deve sempre refletir o código estável e revisado.

#### 2. Crie uma branch para sua tarefa

O padrão de nomenclatura de branch é: **`prefixo/ANOMES/nome-descritivo`**, onde `ANOMES` é o ano e mês atual (ex: `202604` para abril de 2026).

```bash
git checkout -b feature/202604/nome-descritivo-da-tarefa
```

**Convenção de nomes de branch:**

| Prefixo | Quando usar | Exemplo |
|---|---|---|
| `feature/` | Novo teste ou funcionalidade | `feature/202604/testeSeguroVidaFamiliar` |
| `fix/` | Correção de teste quebrado | `fix/202604/corrigirSeletorLogin` |
| `update/` | Atualização de massa ou configuração | `update/202604/massaDadosHml` |
| `refactor/` | Reestruturação sem mudar comportamento | `refactor/202604/pageSimulacao` |

> O `ANOMES` ajuda a identificar rapidamente quando a branch foi criada e facilita a limpeza de branches antigas.

#### 3. Faça commits pequenos e descritivos

```bash
git add .
git commit -m "feat: adicionar teste de bloqueio por idade menor que 18 anos"
```

**Boas mensagens de commit:**

| Prefixo | Quando usar | Exemplo |
|---|---|---|
| `feat:` | Novo teste ou funcionalidade | `feat: adicionar cenário de cancelamento de seguro` |
| `fix:` | Correção | `fix: corrigir seletor do botão de login` |
| `update:` | Atualização de dados | `update: atualizar massa de CPFs para seguros` |
| `refactor:` | Refatoração | `refactor: extrair método de validação de radios` |
| `docs:` | Documentação | `docs: atualizar README com instruções do Xray` |

**Evite:**
- ❌ `git commit -m "alterações"`
- ❌ `git commit -m "fix"`
- ❌ `git commit -m "arrumando coisa"`

#### 4. Envie sua branch para o repositório remoto

```bash
git push origin feature/202604/nome-descritivo-da-tarefa
```

#### 5. Abra um Pull Request (PR)

No **Azure DevOps**, abra um Pull Request da sua branch para a `main`. Descreva:
- O que foi alterado
- Quais testes foram adicionados/modificados
- Se precisa de alguma ação especial (ex: atualizar massa de dados)

**Regras de aprovação:**
- São necessárias **2 aprovações** para o merge.
- **Pelo menos 1** das aprovações deve ser de alguém do **time de Automação do CoE de Qualidade** (obrigatório).
- A segunda aprovação pode ser de qualquer membro do time.

> Não aprove seu próprio PR. Sempre peça revisão de pelo menos duas pessoas.

#### 6. Após aprovação, faça o merge

Após as 2 aprovações, faça o merge pelo próprio Azure DevOps (botão "Complete" no PR).

### Evitando conflitos

Conflitos acontecem quando duas pessoas alteram a **mesma linha** do **mesmo arquivo** ao mesmo tempo. Para minimizar:

1. **Atualize sua branch frequentemente:**
   ```bash
   git checkout feature/sua-branch
   git pull origin main
   ```
   Faça isso **antes de começar a trabalhar** e **antes de abrir o PR**.

2. **Comunique com o time:** Se alguém está mexendo no mesmo arquivo, combinem para evitar trabalho duplicado.

3. **Faça alterações pequenas e focadas:** Branches que alteram muitos arquivos ao mesmo tempo têm mais chance de conflitar.

4. **Não deixe branches abertas por muito tempo:** Quanto mais tempo sua branch fica sem merge, mais divergente ela fica da `main`.

### Arquivos que mais causam conflito

Alguns arquivos são editados por muitas pessoas. Cuidado extra com:

- `cypress/support/commandsApi.js` — Novos comandos de API
- `cypress/support/commandsWeb.js` — Novos comandos Web
- `cypress/support/e2e.js` — Configuração global
- `cypress.config.js` — Configurações do Cypress
- `cypress/support/index.d.ts` — Tipos dos comandos

> **Dica:** Ao adicionar um novo comando, sempre atualize também o `index.d.ts`. Combine com o time para não duplicar comandos.

### Comandos úteis do dia a dia

```bash
# Ver o status atual (arquivos modificados, branch atual)
git status

# Ver em qual branch você está
git branch

# Trocar para outra branch
git checkout nome-da-branch

# Criar branch e já trocar para ela
git checkout -b nome-da-nova-branch

# Ver o histórico de commits
git log --oneline

# Desfazer alterações em um arquivo (voltar ao último commit)
git checkout -- nome-do-arquivo

# Baixar alterações do remoto sem aplicar (só visualizar)
git fetch origin

# Atualizar sua branch com as mudanças da main
git pull origin main
```

### Resolvendo conflitos (quando acontecem)

Se ao fazer `git pull origin main` aparecer uma mensagem de conflito:

1. Abra os arquivos indicados no terminal.
2. Procure os marcadores de conflito:
   ```
   <<<<<<< HEAD
   seu código aqui
   =======
   código do colega aqui
   >>>>>>> main
   ```
3. Decida qual versão manter (ou combine ambas).
4. Remova os marcadores (`<<<<<<<`, `=======`, `>>>>>>>`).
5. Salve o arquivo, faça `git add .` e `git commit`.

> 💡 **Dica**: O VS Code tem uma interface visual para resolver conflitos — ao abrir o arquivo com conflito, ele mostra botões como "Accept Current", "Accept Incoming" e "Accept Both" acima de cada conflito.

---

## Bibliotecas Utilizadas

| Biblioteca | Descrição |
|---|---|
| `cypress` | Framework de testes E2E |
| `@cypress/grep` | Filtragem de testes por tags |
| `@faker-js/faker` | Geração de dados fake (nomes, e-mails, senhas) |
| `axios` | Cliente HTTP (usado no upload para Xray) |
| `chai-json-schema` / `chai-json-schema-ajv` | Validação de JSON Schema |
| `cpf-cnpj-validator` | Geração e validação de CPF/CNPJ |
| `cypress-iframe` | Suporte a iframes |
| `cypress-plugin-api` | Visualização melhorada de requisições API |
| `cypress-xpath` | Suporte a seletores XPath |
| `cypress-xray-junit-reporter` | Reporter JUnit com integração Xray |
| `patch-package` | Aplicação de patches em node_modules |

---

> **Dúvidas?** Consulte a [Central de Documentação](https://bancobmg.sharepoint.com/sites/coe/SitePages/Automa%C3%A7%C3%A3o%20Cypress.aspx) ou procure o time de Automação do CoE de Qualidade.
