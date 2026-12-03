# 🚀 Blog Angular

<p align="center">
  **Blog desenvolvido com Angular, TypeScript e SCSS**
  <br />
  Projeto desenvolvido durante a trilha Formação Angular Developer da DIO.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Angular-22-DD0031?style=for-the-badge&logo=angular&logoColor=white" alt="Angular" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/SCSS-CC6699?style=for-the-badge&logo=sass&logoColor=white" alt="SCSS" />
  <img src="https://img.shields.io/badge/RxJS-B7178C?style=for-the-badge&logo=reactivex&logoColor=white" alt="RxJS" />
  <img src="https://img.shields.io/badge/Status-Em%20desenvolvimento-yellow?style=for-the-badge" alt="Status" />
</p>

---

## 📌 Sobre o projeto

O **Blog Angular** é uma aplicação web desenvolvida para apresentar conteúdos em formato de blog, utilizando uma estrutura organizada de componentes e páginas.

O projeto foi construído com foco na prática dos principais conceitos do Angular, incluindo componentes reutilizáveis, comunicação entre partes da aplicação, roteamento, carregamento dinâmico de dados e organização de estilos.

A aplicação apresenta uma página inicial com artigos em destaque, cards de conteúdo e navegação para páginas individuais de cada publicação.

## ✨ Funcionalidades

- **Página inicial:** apresentação dos artigos e conteúdos em destaque.
- **Big Card:** componente para destacar a publicação principal.
- **Small Cards:** exibição organizada de outras publicações.
- **Menu de navegação:** navegação entre as áreas da aplicação.
- **Página de conteúdo:** visualização individual de cada artigo.
- **Dados dinâmicos:** carregamento das publicações por meio de arquivo JSON.
- **Busca de artigos:** localização de publicações pelo conteúdo.
- **Filtro por categoria:** organização dos artigos por assunto.
- **Rotas:** navegação entre páginas utilizando Angular Router.
- **Responsividade:** adaptação da interface para diferentes tamanhos de tela.
- **Página não encontrada:** tratamento de rotas inválidas.

## 🛠️ Tecnologias utilizadas

| Tecnologia | Utilização |
|---|---|
| Angular | Framework principal |
| TypeScript | Linguagem de programação |
| HTML5 | Estrutura das páginas |
| SCSS | Estilização dos componentes |
| RxJS | Gerenciamento de fluxos assíncronos |
| Angular Router | Navegação entre páginas |
| HttpClient | Requisições e carregamento dos dados |
| JSON | Armazenamento das publicações |
| Git e GitHub | Versionamento do projeto |
| GitHub Codespaces | Ambiente de desenvolvimento |

## 🏗️ Estrutura do projeto

```text
blog-angular/
├── .devcontainer/
│   └── devcontainer.json
├── .github/
│   └── workflows/
│       └── ci.yml
├── public/
│   └── data/
│       └── posts.json
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── navbar/
│   │   │   ├── featured-post/
│   │   │   ├── post-card/
│   │   │   └── footer/
│   │   ├── pages/
│   │   │   ├── home/
│   │   │   ├── post-detail/
│   │   │   └── not-found/
│   │   ├── services/
│   │   │   └── post.service.ts
│   │   ├── app.config.ts
│   │   ├── app.routes.ts
│   │   └── app.ts
│   ├── index.html
│   ├── main.ts
│   └── styles.scss
├── .editorconfig
├── .gitignore
├── angular.json
├── package.json
├── tsconfig.json
└── README.md
```

## ⚙️ Instalação e execução

### Pré-requisitos

- Node.js
- npm
- Git

### 1. Clone o repositório

```bash
git clone https://github.com/WalterMatheusgg/Angular.git
```

### 2. Entre na pasta

```bash
cd Angular
```

### 3. Instale as dependências

```bash
npm install
```

### 4. Execute a aplicação

```bash
npm start
```

A aplicação estará disponível em:

```text
http://localhost:4200
```

### 5. Gere a versão de produção

```bash
npm run build
```

Os arquivos compilados serão gerados no diretório de saída configurado pelo Angular.

## 🧠 Conhecimentos praticados

Durante o desenvolvimento, foram trabalhados conceitos importantes do ecossistema Angular:

- Preparação do ambiente de desenvolvimento.
- Criação e organização de componentes.
- Construção de layouts reutilizáveis.
- Separação entre estrutura, comportamento e apresentação.
- Organização de arquivos SCSS.
- Configuração de rotas.
- Criação de serviços.
- Consumo de dados com HttpClient.
- Utilização de dados JSON.
- Exibição dinâmica de conteúdos.
- Busca e filtragem de publicações.
- Versionamento com Git e GitHub.
- Desenvolvimento utilizando GitHub Codespaces.

## 🎯 Objetivo

Consolidar conhecimentos em Angular por meio da construção de uma aplicação prática, organizada e responsiva, aplicando boas práticas de desenvolvimento e componentização.

## 👨‍💻 Autor

**Walter Matheus Soares da Silva**

Desenvolvedor Full Stack | Java, Spring Boot e Angular

- GitHub: [WalterMatheusgg](https://github.com/WalterMatheusgg)

---

<p align="center">
  Desenvolvido por Walter Matheus 🚀
</p>
