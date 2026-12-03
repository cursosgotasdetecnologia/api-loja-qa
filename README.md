
# 🧪 Automação de Testes de API com Playwright e TypeScript

![Playwright](https://img.shields.io/badge/Playwright-Automation-2EAD33?logo=playwright&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-Testing-3178C6?logo=typescript&logoColor=white)
![API REST](https://img.shields.io/badge/API-REST-orange)
![Status](https://img.shields.io/badge/Projeto-Educacional-blue)

## Índice

- [Sobre o Projeto](#-sobre-o-projeto)
- [Objetivo do Projeto](#-objetivo-do-projeto)
- [Tecnologias e Ferramentas](#️-tecnologias-e-ferramentas)
- [Evidências da Automação](#-evidências-da-automa%C3%A7%C3%A3o)
- [Recursos da API Validados](#-recursos-da-api-validados)
- [Projeto e Ambientes de Teste](#-projeto-e-ambientes-de-teste)
- [Organização do Projeto](#-organização-do-projeto)
- [Como Executar o Projeto](#️-como-executar-o-projeto)
- [Aprendizados e Competências Demonstradas](#-aprendizados-e-competências-demonstradas)
- [Autor](#-autor)

<br> 

## 📌 Sobre o Projeto

Projeto de automação de testes de API REST desenvolvido com **Playwright e TypeScript**, com foco na validação de funcionalidades, regras de negócio e respostas da API Loja QA.

A proposta é demonstrar, na prática, como estruturar e executar testes automatizados de API, analisar resultados e produzir evidências que apoiem o trabalho de qualidade de software.

## 🎯 Objetivo do Projeto

Construir uma suíte de testes automatizados para validar os principais recursos da API Loja QA, verificando o comportamento dos endpoints e as respostas retornadas em diferentes cenários.

O projeto utiliza o Playwright Test para organizar, executar e apresentar os resultados dos testes.


## 🛠️ Tecnologias e Ferramentas

- **Playwright Test** — execução e organização dos testes automatizados.
- **TypeScript** — linguagem utilizada na implementação dos testes.
- **Node.js e npm** — ambiente de execução e gerenciamento de dependências.
- **Swagger** — consulta à documentação dos endpoints da API.
- **Git e GitHub** — versionamento e publicação do projeto.
- **Playwright HTML Reporter** — visualização dos resultados das execuções.

## 📊 Evidências da Automação

As imagens abaixo apresentam evidências reais da execução dos testes e dos recursos utilizados para analisar os resultados.

### 1. Execução dos testes via terminal

Resultado da execução da suíte de testes utilizando Playwright Test.

![Evidência de Testes via Terminal](docs/Evidencia%20de%20Testes%20via%20Terminal.PNG)

### 2. Relatório HTML do Playwright

Visão geral do relatório HTML, permitindo consultar os testes executados, seus resultados e informações da execução.

![Evidência de Testes via HTML](docs/Evidencia%20de%20Testes%20via%20HTML.PNG)

### 3. Evidência JSON anexada ao teste

Detalhamento de um teste no relatório HTML, demonstrando a consulta ao corpo JSON da resposta da API anexado como evidência por meio do recurso `testInfo.attach()`.

![Evidência de Testes HTML com JSON](docs/Evidencia%20de%20Testes%20HTML%20com%20JSON.PNG)


## 🧩 Recursos da API Validados

A suíte contempla testes organizados por recursos da API Loja QA:

| Recurso | Cenários principais |
|---|---|
| Clientes | Consulta com token válido, consulta sem token, token inválido e IDs válidos ou inválidos. |
| Fornecedores | Cadastro válido, campos obrigatórios, validação de dados, duplicidade e autenticação. |
| Transportadoras | Fluxo CRUD completo, autenticação e consulta de registros criados, atualizados e excluídos. |

Os cenários validam principalmente o status HTTP, os dados retornados pela API e as mensagens de sucesso ou erro previstas no contrato.

## 🌐 Projeto e Ambientes de Teste

| Recurso | Descrição |
|---|---|
| [Swagger — API Loja QA](https://loja-qa-api.vercel.app/api-docs/) | Documentação dos endpoints e consulta aos contratos da API. |
| [Loja QA Web](https://loja-qa-web.vercel.app/) | Aplicação web utilizada como referência para conhecer o contexto funcional do sistema. |
| [Repositório GitHub](https://github.com/cursosgotasdetecnologia/api-loja-qa/) | Código-fonte dos testes automatizados. |

**Observação:** o foco deste projeto é a automação de testes da API REST. A aplicação web é utilizada como referência complementar.

## 📁 Organização do Projeto

```text
api-loja-qa/
│
├── docs/
│   ├── Evidencia de Testes via Terminal.PNG
│   ├── Evidencia de Testes via HTML.PNG
│   ├── Evidencia de Testes HTML com JSON.PNG
│   └── fornecedores-us-criterios-aceite.html
│
├── tests/
│   ├── clientes/
│   │   └── consulta-cliente.spec.ts
│   ├── fornecedor/
│   │   └── fornecedor-cobertura.spec.ts
│   └── transportadora/
│       ├── transportadora.spec.ts
│       └── transportadora-refatorada.spec.ts
│
├── .env.example
├── .gitignore
├── eslint.config.mjs
├── package.json
├── package-lock.json
├── playwright.config.ts
├── README.md
└── tsconfig.json
```

- **`docs/`**: reúne evidências das execuções e documentos de apoio utilizados na análise dos testes.
- **`tests/`**: concentra os testes separados por recurso da API, facilitando a leitura, manutenção e evolução da suíte.
- **`playwright.config.ts`**: centraliza a configuração do Playwright, como diretório dos testes, workers, retries e relatórios.
- **`.env.example`**: modelo das variáveis de ambiente necessárias para configurar o projeto sem expor dados sensíveis.
- **`eslint.config.mjs`**: define as regras de qualidade e padronização do código TypeScript.
- **`package.json`** e **`package-lock.json`**: gerenciam os scripts e as dependências do projeto.
- **`tsconfig.json`**: configura o compilador TypeScript utilizado pela automação.
- **`test-results/`** e **`playwright-report/`**: diretórios gerados pelas execuções e pelo relatório HTML; não são versionados.


## ▶️ Como executar o projeto

### Pré-requisitos

Antes de executar o projeto, instale:

- **Node.js 20 ou superior**
- **npm**
- **Git**

### 1. Clonar o repositório

```bash
git clone https://github.com/cursosgotasdetecnologia/api-loja-qa.git
cd api-loja-qa
```

### 2. Instalar as dependências

```bash
npm ci
```

### 3. Configurar o ambiente

O projeto utiliza o Playwright para gerar o token diretamente pela API durante a execução dos testes. Por isso, uma configuração adicional não é necessária no cenário atual.

O arquivo `.env.example` está disponível como modelo para futuras configurações. Caso seja necessário, crie o arquivo local com o comando abaixo:

```bash
cp .env.example .env
```

No Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

O arquivo `.env` não deve ser versionado e já está incluído no `.gitignore`.

### 4. Executar os testes

Executar toda a suíte:

```bash
npm test
```

Executar os testes de um recurso:

```bash
npm run test:clientes
npm run test:fornecedores
npm run test:transportadoras
```

Executar com navegador visível:

```bash
npm run test:headed
```

Validar o código com ESLint:

```bash
npm run lint
```

### 5. Visualizar o relatório HTML

```bash
npm run report
```

As pastas `test-results/` e `playwright-report/` são geradas durante as execuções e não são versionadas.

### Comandos Playwright adicionais

Para executar um arquivo específico:

```bash
npx playwright test tests/clientes/consulta-cliente.spec.ts
```

Para listar os testes disponíveis sem executá-los:

```bash
npx playwright test --list
```

## 📌 Aprendizados e Competências Demonstradas

Este projeto reúne práticas importantes para a atuação de QA com foco em automação de testes de API:

- Leitura e interpretação da documentação de uma API REST.
- Análise de endpoints e respostas HTTP.
- Estruturação de testes automatizados com Playwright e TypeScript.
- Organização dos testes por recursos da aplicação.
- Validação de respostas e regras de negócio.
- Análise de resultados por meio do relatório HTML.
- Registro de evidências JSON associadas aos testes.
- Versionamento e publicação do projeto no GitHub.

## 👨‍💻 Autor

**Everton Ulisses - Gotas de Tecnologia**

Projeto desenvolvido para fins educacionais e demonstração prática de automação de testes de API com Playwright e TypeScript.