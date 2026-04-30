// =============================================================================
// Definições de tipos para comandos customizados do Cypress
// Este arquivo fornece autocomplete e documentação inline para todos os
// comandos adicionados via Cypress.Commands.add() neste projeto.
//
// COMO USAR:
//   Basta manter este arquivo na pasta cypress/support/.
//   O VS Code (e editores compatíveis com TypeScript) irão reconhecer
//   automaticamente as definições e oferecer autocomplete + JSDoc nos testes.
//
//   Se o autocomplete não funcionar, adicione no topo do seu arquivo .cy.js:
//     /// <reference path="../../support/index.d.ts" />
//
// COMO DOCUMENTAR NOVOS COMANDOS:
//   1. Crie o comando em commandsApi.js ou commandsWeb.js com Cypress.Commands.add('nomeDoComando', ...)
//   2. Adicione a assinatura correspondente na interface Chainable abaixo.
//   3. Use JSDoc /** ... */ para descrever parâmetros, exemplos e retorno.
// =============================================================================

declare namespace Cypress {
    interface Chainable<Subject = any> {

        // =====================================================================
        // COMMANDS API (commandsApi.js)
        // =====================================================================

        /**
         * Comando unificado para realizar requisições HTTP.
         *
         * Suporta múltiplos métodos HTTP e esquemas de autenticação.
         * Se `url` for `null`, utiliza automaticamente `Cypress.env('env')` como URL base.
         *
         * @param method - Método HTTP (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`)
         * @param url - URL base da API. Se `null`, usa `Cypress.env('env')`
         * @param endpoint - Caminho do endpoint (ex: `'/v1/recurso'`)
         * @param options - Opções da requisição
         * @param options.body - Corpo da requisição (JSON ou form data)
         * @param options.qs - Parâmetros de query string
         * @param options.headers - Headers adicionais
         * @param options.auth - Configuração de autenticação:
         *   - `{ bearer: 'token' }` → Authorization: Bearer \<token\>
         *   - `{ xToken: 'token' }` → X-access-token: \<token\>
         *   - `{ basic: { user, pass } }` → Basic Auth
         *   - `{ dual: { auth, internalToken } }` → Authorization + Authorization-internal
         * @param options.contentType - Substitui Content-Type padrão (`application/json`)
         * @param options.idSuffix - ID ou path extra adicionado ao final da URL
         * @param options.isForm - Se `true`, serializa body como `application/x-www-form-urlencoded`
         *
         * @example
         * // GET com Bearer token
         * cy.requestGlobal('GET', rota.minhaApi, '/v1/clientes', { auth: { bearer: token } })
         *
         * @example
         * // POST com body
         * cy.requestGlobal('POST', null, '/v1/recurso', { body: payload, auth: { bearer: token } })
         *
         * @example
         * // DELETE com ID no path
         * cy.requestGlobal('DELETE', rota.minhaApi, '/v1/cliente/', { idSuffix: '123', auth: { xToken: token } })
         */
        requestGlobal(
            method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE',
            url: string | null,
            endpoint: string,
            options?: {
                body?: object;
                qs?: object;
                headers?: object;
                auth?: {
                    bearer?: string;
                    xToken?: string;
                    basic?: { user: string; pass: string };
                    dual?: { auth: string; internalToken: string };
                };
                contentType?: string;
                idSuffix?: string;
                isForm?: boolean;
            }
        ): Chainable<Cypress.Response<any>>;

        /**
         * Gera um token de autenticação para as APIs do CEAT.
         *
         * O token é gerado a cada execução, pois expira.
         * O valor é armazenado em `Cypress.env('authTokenCeat')`.
         *
         * @example
         * cy.gerarTokenCeat()
         */
        gerarTokenCeat(): Chainable<void>;

        /**
         * Valida que o status code da resposta é igual ao esperado.
         *
         * @param response - Objeto de resposta do `cy.request` / `cy.requestGlobal`
         * @param statusCode - Código HTTP esperado (ex: `200`, `201`, `404`)
         *
         * @example
         * cy.requestGlobal('GET', null, '/v1/recurso').then((response) => {
         *     cy.validarStatusCode(response, 200)
         * })
         */
        validarStatusCode(response: Cypress.Response<any>, statusCode: number): Chainable<void>;

        /**
         * Valida que um campo do objeto de resposta possui exatamente o valor esperado.
         *
         * @param response - Objeto (geralmente `response.body`) a ser validado
         * @param campo - Nome da propriedade
         * @param valor - Valor esperado
         *
         * @example
         * cy.validarValorCampo(response.body, 'nome', 'João')
         */
        validarValorCampo(response: object, campo: string, valor: any): Chainable<void>;

        /**
         * Valida que o objeto de resposta contém determinado valor (contains).
         *
         * @param response - Objeto a ser validado
         * @param campo - Nome descritivo do campo (usado no log)
         * @param valor - Valor que deve estar contido no objeto
         *
         * @example
         * cy.validarContainsCampo(response.body, 'mensagem', 'sucesso')
         */
        validarContainsCampo(response: object, campo: string, valor: any): Chainable<void>;

        /**
         * Valida que todos os itens de um array possuem o campo com o valor esperado.
         *
         * @param response - Array de objetos a ser validado
         * @param campo - Nome da propriedade em cada item
         * @param valor - Valor esperado em cada item
         *
         * @example
         * cy.validarValorCampoVetor(response.body.items, 'status', 'ativo')
         */
        validarValorCampoVetor(response: any[], campo: string, valor: any): Chainable<void>;

        /**
         * Valida o contrato (JSON Schema) da resposta da API.
         *
         * O schema deve estar em `cypress/schemas/` seguindo o caminho informado.
         *
         * @param schemaPath - Caminho relativo do schema dentro de `cypress/schemas/` (ex: `'nomeFuncionalidade/getLivros200.json'`)
         * @param responseBody - Body da resposta a ser validado
         *
         * @example
         * cy.validarContrato('nomeFuncionalidade/getLivros200.json', response.body)
         */
        validarContrato(schemaPath: string, responseBody: object): Chainable<void>;

        /**
         * Retorna a data atual no formato `DD/MM/AAAA`.
         *
         * @example
         * cy.obterDataAtual().then((data) => {
         *     cy.log(data) // "14/04/2026"
         * })
         */
        obterDataAtual(): Chainable<string>;

        // =====================================================================
        // COMMANDS WEB (commandsWeb.js)
        // =====================================================================

        /**
         * Valida que um texto está visível na página.
         * Útil para mensagens de sucesso, erro, títulos, etc.
         *
         * @param texto - Texto esperado na tela
         *
         * @example
         * cy.validarTextoVisivel('Operação realizada com sucesso')
         */
        validarTextoVisivel(texto: string): Chainable<JQuery<HTMLElement>>;

        /**
         * Valida que a URL atual contém determinado trecho.
         *
         * @param trecho - Texto que a URL deve conter
         *
         * @example
         * cy.validarUrlContem('/dashboard')
         */
        validarUrlContem(trecho: string): Chainable<string>;

        /**
         * Preenche múltiplos campos de formulário a partir de um objeto chave/valor.
         * As chaves devem ser seletores CSS e os valores o texto a ser digitado.
         *
         * @param campos - Mapa de `seletor CSS → valor` a ser digitado
         * @param opcoes - Opções extras repassadas ao `cy.type` (ex: `{ log: false }`)
         *
         * @example
         * cy.preencherFormulario({
         *     'input[id="nome"]': 'João',
         *     'input[id="email"]': 'joao@email.com'
         * })
         */
        preencherFormulario(campos: Record<string, string>, opcoes?: Partial<Cypress.TypeOptions>): Chainable<void>;

        /**
         * Navega em menus dropdown realizando hover no item pai e clique no submenu.
         *
         * @param containerSeletor - Seletor do container do menu
         * @param menuPaiSeletor - Seletor do item pai (hover)
         * @param submenuSeletor - Seletor do submenu (clique)
         *
         * @example
         * cy.selecionarMenuNavegacao('ul.top-menu', 'a[href="/computers"]', 'a[href="/desktops"]')
         */
        selecionarMenuNavegacao(containerSeletor: string, menuPaiSeletor: string, submenuSeletor: string): Chainable<void>;

        /**
         * Aguarda até que um elemento esteja visível na tela, com timeout customizável.
         *
         * @param seletor - Seletor CSS do elemento
         * @param timeout - Tempo máximo de espera em milissegundos (padrão: `10000`)
         *
         * @example
         * cy.aguardarElemento('div.loading', 15000)
         */
        aguardarElemento(seletor: string, timeout?: number): Chainable<JQuery<HTMLElement>>;

        /**
         * Clica em um elemento identificado por seletor CSS, aguardando que esteja visível.
         *
         * @param seletor - Seletor CSS do elemento
         *
         * @example
         * cy.clicarElemento('button[id="salvar"]')
         */
        clicarElemento(seletor: string): Chainable<JQuery<HTMLElement>>;

        // =====================================================================
        // COMMANDS GLOBAIS (e2e.js)
        // =====================================================================

        /**
         * Captura um screenshot de etapa para evidência no XRay.
         * O screenshot é nomeado automaticamente com o título do teste + nome da etapa.
         * Nunca falha o teste, mesmo se a captura de tela não for possível.
         *
         * @param nomeEtapa - Nome descritivo da etapa (ex: `'Login realizado'`)
         *
         * @example
         * cy.screenshotEvidencia('Preenchimento do formulário')
         * cy.screenshotEvidencia('Validação da mensagem de sucesso')
         */
        screenshotEvidencia(nomeEtapa: string): Chainable<void>;
    }
}
