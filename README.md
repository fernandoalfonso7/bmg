# Nome do Seu Projeto 

> Projeto de automação do sistema de NOME DO SEU PROJETO feito pelo time de QA do BMG.

## 💻 Pré-requisitos

É necessário que você faça algumas configurações e baixe alguns itens antes de rodar o projeto:

* Baixar o Node.js

    https://nodejs.org/en 

* Baixar o Cypress

   - Lembrando que no banco nós não temos permissão para utilizar o "npm install cypress", portanto é necessário que o cypress offline seja baixado.
   - Atualmente a versão do cypress está disponível na central de software da sua máquina.
   - Quando o cypress for instalado, precisaremos seguir alguns passos:
        1. Zipar a pasta Cypress que foi criada no caminho: `C:\Program Files`
        2. Acessar o caminho: `seuUsuário/Appdata/local/Cypress/cache`
        3. Criar a seguinte pasta no caminho acima: `13.6.6`
        4. Colar o arquivo zip da pasta Cypress que foi criada no item 01 dentro da pasta 13.6.6
        5. No final o caminho da sua pasta deve se parecer com: `C:\Users\seuUsuário\AppData\Local\Cypress\Cache\13.6.6\Cypress`

* Baixar o gitBash
    
    - O gitbash está disponível na central de software, você precisa procurar e instalar na sua máquina.

## 🚀 Clonando o projeto 

Para poder rodar o projeto você precisa clonar/baixar o projeto dentro do gitLab.
- Abra o gitBash dentro da pasta deseja para que o projeto fique armazenado.
- Como o repositório esta no azure, precisaremos desativar a chave SSL com o seguinte comando:
    `git config --global http.sslVerify false`
- Agora estaremos prontos para iniciar o clone do projeto.
- Já no gitBash siga os seguintes comandos para configurar globalmente o git com suas credenciais:
    - `git config --global user.name "Seu Nome Completo"`
    - `git config --global user.email "emailDoBanco@bancobmg.com.br"`
- Uma vez que o projeto foi clonado, vamos instalar as dependências do projeto.
- Abra o terminal dentro do VisualStudioCode (ou IDE de preferência) e rode o comando: `npm install`

## 🚀 Usando o projeto 

Uma vez que o projeto foi clonado e as dependencias instaladas, vamos começar a rodar o projeto.
- Para executar os testes em headless
`npm run cy:run`
- Para executar os testes via lunchpad você deve executar o comando abaixo no terminal:
`npm run open`
- Para executar todos os testes de um determinado arquivo via terminal você pode executar o seguinte comando:
`npx run --spec 'cypres/e2e/api/pastaDoTeste/nomeArquivoDoTeste.cy.js'`