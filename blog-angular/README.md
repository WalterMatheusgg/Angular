<div align="center">

# 📰 Blog Angular — Ideias, tecnologia e desenvolvimento

### Um blog moderno desenvolvido com Angular, TypeScript e componentes reutilizáveis

![Angular](https://img.shields.io/badge/Angular-22-DD0031?style=for-the-badge&logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![SCSS](https://img.shields.io/badge/SCSS-Styles-CC6699?style=for-the-badge&logo=sass&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-22%2B-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-0F766E?style=for-the-badge)

</div>

## 🎯 Sobre o projeto

O **Blog Angular** é uma aplicação web de conteúdo criada para praticar e demonstrar os principais recursos do Angular em uma interface moderna, responsiva e organizada.

A aplicação apresenta publicações em destaque, lista de artigos, busca por título e resumo, filtro por categoria e páginas individuais para leitura. O conteúdo inicial é mantido em uma fonte local tipada, facilitando uma futura integração com uma API REST.

O projeto foi estruturado com componentes standalone, rotas, modelos TypeScript e separação entre apresentação e dados.

## ✨ Funcionalidades

- Página inicial com artigo principal em destaque.
- Listagem de publicações em cards reutilizáveis.
- Página de leitura individual com rota dinâmica por slug.
- Busca de artigos por título, resumo e categoria.
- Filtro por categoria.
- Navegação entre páginas com Angular Router.
- Sugestões de leitura relacionada.
- Página de conteúdo não encontrado (404).
- Layout responsivo para desktop, tablet e celular.
- Estados vazios para pesquisas sem resultados.
- Carregamento assíncrono de publicações via HttpClient a partir de um arquivo JSON.

## 🖥️ Demonstração da interface

A experiência foi pensada como um blog editorial: cabeçalho simples, destaque visual, cartões de leitura, tipografia confortável e uma área de conteúdo sem distrações.

> As imagens ilustrativas são carregadas de URLs públicas do Unsplash. Para uso em produção, recomenda-se hospedar imagens próprias ou utilizar um serviço de mídia.

## 🧰 Tecnologias utilizadas

| Tecnologia | Utilização |
|---|---|
| Angular 22 | Framework principal e componentes standalone |
| TypeScript 6 | Tipagem, modelos e lógica da aplicação |
| Angular Router | Navegação e rotas dinâmicas |
| HTML5 | Estrutura semântica |
| SCSS | Estilização modular e responsiva |
| Node.js e npm | Ambiente de execução e gerenciamento de dependências |
| Git e GitHub | Versionamento e publicação do código |

## 📁 Estrutura do projeto

```text
blog-angular/
├── public/
│   ├── data/
│   │   └── posts.json
│   └── favicon.svg
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── footer/
│   │   │   ├── navbar/
│   │   │   ├── post-card/
│   │   │   └── featured-post/
│   │   ├── data/
│   │   │   └── posts.ts
│   │   ├── models/
│   │   │   └── post.model.ts
│   │   ├── services/
│   │   │   └── post.service.ts
│   │   ├── pages/
│   │   │   ├── home/
│   │   │   ├── post-detail/
│   │   │   └── not-found/
│   │   ├── app.config.ts
│   │   ├── app.routes.ts
│   │   ├── app.ts
│   │   └── app.html
│   ├── index.html
│   ├── main.ts
│   └── styles.scss
├── .devcontainer/
│   └── devcontainer.json
├── .github/
│   └── workflows/
│       └── ci.yml
├── .editorconfig
├── .gitignore
├── angular.json
├── package.json
├── tsconfig.json
└── README.md
```

## 🚀 Como executar

### Pré-requisitos

- Node.js compatível com Angular 22: `^22.22.3` ou `^24.15.0`.
- npm.
- Git (opcional para clonar e versionar).

Consulte a [tabela oficial de compatibilidade do Angular](https://angular.dev/reference/versions).

### 1. Clonar o repositório

```bash
git clone https://github.com/WalterMatheusgg/blog-angular.git
cd blog-angular
```

### 2. Instalar as dependências

```bash
npm install
```

### 3. Iniciar o servidor de desenvolvimento

```bash
npm start
```

A aplicação ficará disponível em:

```text
http://localhost:4200
```

O repositório inclui configuração de Dev Container para Codespaces com Node.js 24 e encaminhamento automático da porta `4200`. Abra a aba **Ports** e selecione **Open in Browser** se a aplicação não abrir automaticamente.

### 4. Gerar a versão de produção

```bash
npm run build
```

Os arquivos compilados serão gerados no diretório `dist/`.

## 🧪 Validação e qualidade

Execute os comandos abaixo antes de enviar alterações:

```bash
# Verificar a compilação de produção
npm run build

# Executar os testes unitários (quando os testes forem adicionados)
npm test
```

O workflow do GitHub Actions executa a instalação das dependências e a compilação de produção em pushes e pull requests para `main`. A cobertura automatizada pode ser ampliada conforme novas funcionalidades forem implementadas.

## 🔄 Carregamento de conteúdo

As publicações são buscadas de forma assíncrona pelo `PostService`, usando `HttpClient`, no arquivo `public/data/posts.json`. A interface consome o serviço sem conhecer a origem dos dados. Assim, a troca para uma API REST exige apenas ajustar o endpoint e, se necessário, o tratamento da resposta.

## 🧭 Rotas da aplicação

| Rota | Descrição |
|---|---|
| `/` | Página inicial e listagem de publicações |
| `/post/:slug` | Leitura de uma publicação |
| `/**` | Página 404 para endereços inexistentes |

## 🧱 Organização e decisões técnicas

- **Componentes standalone:** reduzem a necessidade de módulos e deixam as dependências explícitas.
- **Modelos TypeScript:** padronizam a estrutura das publicações.
- **Dados separados da interface:** permitem trocar a fonte local por um serviço HTTP futuramente.
- **Rotas por slug:** deixam os endereços dos artigos legíveis.
- **Componentes reutilizáveis:** evitam duplicação entre a página inicial e outras áreas.
- **SCSS global e local:** mantém tokens visuais compartilhados e estilos próximos de cada componente.

## 🔮 Próximas evoluções

- Substituir o JSON local por uma API REST usando o mesmo `PostService`.
- Painel administrativo para criar, editar e excluir publicações.
- Persistência em banco de dados.
- Paginação e ordenação.
- Autenticação de autores.
- SEO por publicação e metadados dinâmicos.
- Testes unitários e testes de navegação.

## 📚 Conhecimentos praticados

- Criação e composição de componentes Angular.
- Data binding e comunicação entre componentes.
- Interfaces e tipagem com TypeScript.
- Angular Router e parâmetros de rota.
- Renderização de listas e condicionais.
- Organização de pastas e separação de responsabilidades.
- Estilização responsiva com SCSS.
- Versionamento com Git e GitHub.

## 👨‍💻 Autor

**Walter Matheus Soares da Silva** · [GitHub](https://github.com/WalterMatheusgg)

Projeto desenvolvido para estudo, prática e evolução do portfólio em desenvolvimento front-end com Angular.

---

<div align="center">

Feito com Angular e dedicação ao aprendizado contínuo. 🚀

</div>
