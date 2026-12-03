/**
 * ┌──────────────────────────────────────────────────────────────┐
 * │  TUDO QUE VOCÊ COSTUMA EDITAR NO PORTFÓLIO ESTÁ NESTE ARQUIVO │
 * └──────────────────────────────────────────────────────────────┘
 *
 * Esconder um projeto ou skill ..... mostrar: false
 * Mudar a ordem .................... mova o bloco de lugar
 * Texto em dois idiomas ............ { pt: "Olá", en: "Hello" }
 * Mesmo texto nos dois ............. "Olá"
 *
 * Depois de salvar: o modo dev atualiza sozinho; em produção rode
 * `docker compose up -d --build`. Nome de skill digitado errado dá erro no build.
 */
import type { Etapa, Perfil, Projeto, Skill } from "./src/lib/types";

// ═══════════════════════════ PERFIL ═══════════════════════════

export const perfil: Perfil = {
  nome: "Álison Batista",
  email: "alisonbatista.contato@gmail.com",
  github: "https://github.com/alisonnRB",
  linkedin: "https://www.linkedin.com/in/%C3%A1lison-batista/",
  // Coloque o PDF em public/curriculo.pdf e escreva "/curriculo.pdf" aqui.
  curriculo: "",
  cargo: { pt: "Desenvolvedor Full Stack", en: "Full Stack Developer" },
  chamada: {
    pt: "No GT-BAITA, trabalhando com identidade federada e OpenID Connect.",
    en: "At GT-BAITA, working on federated identity and OpenID Connect.",
  },
  local: { pt: "Rio Grande do Sul, Brasil", en: "Rio Grande do Sul, Brazil" },
  ficha: [
    { rotulo: { pt: "Atualmente", en: "Currently" }, valor: "GT-BAITA" },
    {
      rotulo: { pt: "Foco", en: "Focus" },
      valor: { pt: "Full stack e identidade (OpenID Connect)", en: "Full stack and identity (OpenID Connect)" },
    },
    {
      rotulo: { pt: "Formação", en: "Education" },
      valor: { pt: "Análise e Desenvolvimento de Sistemas, IFRS", en: "Systems Analysis and Development, IFRS" },
    },
    { rotulo: { pt: "Base", en: "Based in" }, valor: { pt: "Rio Grande do Sul, Brasil", en: "Rio Grande do Sul, Brazil" } },
  ],
};

// ═══════════════════════════ JORNADA ═══════════════════════════
// Linha do tempo, do mais recente para o mais antigo. Lista vazia = não aparece.
// Preencha "periodo" com as datas (ex.: "2025 - hoje").

export const jornada: Etapa[] = [
  {
    titulo: "GT-BAITA",
    periodo: { pt: "Atual", en: "Current" },
    descricao: { pt: "Identidade federada e OpenID Connect.", en: "Federated identity and OpenID Connect." },
  },
  {
    titulo: { pt: "Análise e Desenvolvimento de Sistemas", en: "Systems Analysis and Development" },
    lugar: "IFRS",
    periodo: { pt: "Cursando", en: "In progress" },
  },
  {
    titulo: { pt: "Técnico em Informática", en: "IT Technician" },
    periodo: { pt: "Concluído", en: "Completed" },
    descricao: {
      pt: "Projeto de conclusão: IHM, uma rede social de leitura e escrita.",
      en: "Final project: IHM, a social network for readers and writers.",
    },
  },
];

// ═══════════════════════════ SKILLS ═══════════════════════════
// categoria: "linguagem" | "frontend" | "backend" | "dados" | "devops" | "identidade"
// icone: um nome da lista em src/lib/icons.ts (opcional)

export const skills = {
  javascript: {
    nome: "JavaScript",
    categoria: "linguagem",
    icone: "javascript",
    descricao: { pt: "A base das interfaces e APIs web que construo.", en: "The base of the web interfaces and APIs I build." },
  },
  typescript: {
    nome: "TypeScript",
    categoria: "linguagem",
    icone: "typescript",
    descricao: { pt: "Tipagem estática para código mais seguro e fácil de manter.", en: "Static typing for safer, more maintainable code." },
  },
  python: {
    nome: "Python",
    categoria: "linguagem",
    icone: "python",
    descricao: { pt: "APIs, automações, testes e projetos acadêmicos.", en: "APIs, automation, testing and academic projects." },
  },
  php: {
    nome: "PHP",
    categoria: "linguagem",
    icone: "php",
    descricao: { pt: "APIs REST, MVC e serviços em tempo real.", en: "REST APIs, MVC and real-time services." },
  },
  java: {
    nome: "Java",
    categoria: "linguagem",
    icone: "java",
    descricao: { pt: "Orientação a objetos e sistemas acadêmicos.", en: "Object-oriented programming and academic systems." },
  },
  csharp: {
    nome: "C#",
    categoria: "linguagem",
    icone: "csharp",
    descricao: { pt: "Orientação a objetos, APIs e testes unitários.", en: "Object-oriented programming, APIs and unit tests." },
  },
  html: {
    nome: "HTML",
    categoria: "frontend",
    icone: "html",
    descricao: { pt: "Estrutura semântica e acessível para a web.", en: "Semantic, accessible structure for the web." },
  },
  css: {
    nome: "CSS",
    categoria: "frontend",
    icone: "css",
    descricao: { pt: "Layouts responsivos e animações, como as deste site.", en: "Responsive layouts and animation, like on this site." },
  },
  sass: {
    nome: "Sass",
    categoria: "frontend",
    icone: "sass",
    descricao: { pt: "Estilos organizados com variáveis e mixins.", en: "Organised styles with variables and mixins." },
  },
  react: {
    nome: "React",
    categoria: "frontend",
    icone: "react",
    descricao: { pt: "Interfaces componentizadas e reativas.", en: "Component-based, reactive interfaces." },
  },
  next: {
    nome: "Next.js",
    categoria: "frontend",
    icone: "next",
    descricao: { pt: "Sites rápidos com React, incluindo este portfólio.", en: "Fast React sites, including this portfolio." },
  },
  vue: {
    nome: "Vue",
    categoria: "frontend",
    icone: "vue",
    descricao: { pt: "SPAs reativas com Pinia e Vue Router.", en: "Reactive SPAs with Pinia and Vue Router." },
  },
  angular: {
    nome: "Angular",
    categoria: "frontend",
    icone: "angular",
    descricao: { pt: "Aplicações estruturadas em TypeScript.", en: "Structured TypeScript applications." },
  },
  tailwind: {
    nome: "Tailwind CSS",
    categoria: "frontend",
    icone: "tailwind",
    descricao: { pt: "Estilização utilitária, rápida e consistente.", en: "Fast, consistent utility-first styling." },
  },
  vite: {
    nome: "Vite",
    categoria: "frontend",
    icone: "vite",
    descricao: { pt: "Ambiente de desenvolvimento e build veloz.", en: "Lightning-fast dev server and builds." },
  },
  reactnative: {
    nome: "React Native",
    categoria: "frontend",
    icone: "react",
    descricao: { pt: "Aplicativos mobile com o ecossistema React.", en: "Mobile apps with the React ecosystem." },
  },
  node: {
    nome: "Node.js",
    categoria: "backend",
    icone: "node",
    descricao: { pt: "JavaScript no servidor e ferramentas.", en: "Server-side JavaScript and tooling." },
  },
  laravel: {
    nome: "Laravel",
    categoria: "backend",
    icone: "laravel",
    descricao: { pt: "APIs e aplicações PHP com testes automatizados.", en: "PHP APIs and apps with automated tests." },
  },
  fastapi: {
    nome: "FastAPI",
    categoria: "backend",
    icone: "fastapi",
    descricao: { pt: "APIs Python com validação via Pydantic e SQLAlchemy.", en: "Python APIs with Pydantic validation and SQLAlchemy." },
  },
  dotnet: {
    nome: ".NET",
    categoria: "backend",
    icone: "dotnet",
    descricao: { pt: "APIs e desafios de programação em C#.", en: "APIs and coding challenges in C#." },
  },
  websocket: {
    nome: "WebSocket",
    categoria: "backend",
    descricao: { pt: "Chat e atualizações em tempo real.", en: "Real-time chat and updates." },
  },
  mysql: {
    nome: "MySQL",
    categoria: "dados",
    icone: "mysql",
    descricao: { pt: "Modelagem relacional e consultas SQL.", en: "Relational modelling and SQL queries." },
  },
  postgresql: {
    nome: "PostgreSQL",
    categoria: "dados",
    icone: "postgresql",
    descricao: { pt: "Banco relacional para serviços e identidade.", en: "Relational database for services and identity." },
  },
  docker: {
    nome: "Docker",
    categoria: "devops",
    icone: "docker",
    descricao: { pt: "Ambientes reproduzíveis com Docker e Compose.", en: "Reproducible environments with Docker and Compose." },
  },
  nginx: {
    nome: "nginx",
    categoria: "devops",
    icone: "nginx",
    descricao: { pt: "Servidor web, proxy reverso e cabeçalhos de segurança.", en: "Web server, reverse proxy and security headers." },
  },
  terraform: {
    nome: "Terraform",
    categoria: "devops",
    icone: "terraform",
    descricao: { pt: "Infraestrutura como código.", en: "Infrastructure as code." },
  },
  git: {
    nome: "Git",
    categoria: "devops",
    icone: "git",
    descricao: { pt: "Versionamento e colaboração.", en: "Version control and collaboration." },
  },
  gitlab: {
    nome: "GitLab CI",
    categoria: "devops",
    icone: "gitlab",
    descricao: { pt: "Pipelines de integração contínua.", en: "Continuous integration pipelines." },
  },
  pytest: {
    nome: "pytest",
    categoria: "devops",
    icone: "pytest",
    descricao: { pt: "Testes automatizados em Python.", en: "Automated testing in Python." },
  },
  keycloak: {
    nome: "Keycloak",
    categoria: "identidade",
    icone: "keycloak",
    descricao: { pt: "Provedor de identidade e login centralizado.", en: "Identity provider and single sign-on." },
  },
  openid: {
    nome: "OpenID Connect",
    categoria: "identidade",
    icone: "openid",
    descricao: { pt: "Autenticação federada, registro de clientes e atributos.", en: "Federated authentication, client registration and claims." },
  },
  jwt: {
    nome: "JWT",
    categoria: "identidade",
    icone: "jwt",
    descricao: { pt: "Tokens para autenticação de APIs.", en: "Tokens for API authentication." },
  },
} satisfies Record<string, Skill>;

export type SkillId = keyof typeof skills;

/** As quatro que aparecem "equipadas" no cartão do Cuphead. */
export const equipadas: SkillId[] = ["typescript", "react", "python", "docker"];

// ═══════════════════════════ PROJETOS ═══════════════════════════
/* Modelo para copiar:
  {
    id: "meu-projeto",            // vira o endereço /projects/meu-projeto/
    nome: "Meu Projeto",
    destaque: true,               // true = principal, false = menor
    mostrar: true,
    resumo: "Uma frase.",
    descricao: ["Um parágrafo."],
    pontos: ["Um destaque."],
    skills: ["react", "docker"],  // nomes definidos em "skills" acima
    github: "https://github.com/alisonnRB/meu-projeto",
    demo: "https://...",          // opcional
    capa: "/covers/meu.webp",     // opcional: imagem 16:9 em public/covers/
  },
*/

export const projetos: Projeto<SkillId>[] = [
  {
    id: "ihm",
    nome: "IHM",
    destaque: true,
    mostrar: true,
    resumo: { pt: "Rede social de leitura e escrita.", en: "A social network for readers and writers." },
    descricao: [
      { pt: "O IHM (Indicação, História e Memória) é uma rede social para leitores e escritores: livros com capítulos, feed com enquetes, comentários, seguidores, notificações e chat em tempo real.", en: "IHM is a social network for readers and writers: books with chapters, a feed with polls, comments, followers, notifications and real-time chat." },
      { pt: "Nasceu como projeto de conclusão do curso técnico e evoluiu para uma arquitetura em containers, com front-end React, API PHP, chat via WebSocket e login OpenID Connect com Keycloak.", en: "It started as my technical-course final project and grew into a containerised architecture, with a React front-end, a PHP API, WebSocket chat and OpenID Connect login through Keycloak." },
    ],
    pontos: [
      { pt: "Editor de texto rico e publicação capítulo a capítulo", en: "Rich-text editor with chapter-by-chapter publishing" },
      { pt: "Chat em tempo real entre seguidores mútuos", en: "Real-time chat between mutual followers" },
      { pt: "Tema claro/escuro e três idiomas", en: "Light/dark theme and three languages" },
      { pt: "Tudo sobe com um único docker compose", en: "The whole stack starts with a single docker compose" },
    ],
    skills: ["react", "vite", "javascript", "php", "websocket", "mysql", "postgresql", "keycloak", "openid", "docker", "nginx"],
    github: "https://github.com/alisonnRB/IHM",
  },
  {
    id: "oidc",
    nome: "Ecossistema OIDC",
    destaque: true,
    mostrar: true,
    resumo: { pt: "Provedor de identidade, serviço cliente e infraestrutura como código.", en: "Identity provider, relying service and infrastructure as code." },
    descricao: [
      { pt: "Desafio técnico do processo seletivo do GT-BAITA: construir um ecossistema baseado em OpenID Connect usando ferramentas de DevOps, automação e segurança.", en: "Technical challenge from the GT-BAITA selection process: build an OpenID Connect ecosystem using DevOps, automation and security tooling." },
      { pt: "Um Keycloak atua como provedor de identidade e uma aplicação Laravel como serviço cliente, tudo orquestrado com Docker e Terraform.", en: "Keycloak acts as the identity provider and a Laravel application as the relying service, all orchestrated with Docker and Terraform." },
    ],
    pontos: [
      { pt: "Registro dinâmico de clientes", en: "Dynamic client registration" },
      { pt: "Controle de acesso por atributos do token", en: "Access control based on token claims" },
      { pt: "Testes automatizados do fluxo de login", en: "Automated tests for the login flow" },
      { pt: "Pipeline no GitLab CI", en: "GitLab CI pipeline" },
    ],
    skills: ["openid", "keycloak", "php", "laravel", "mysql", "docker", "terraform", "gitlab"],
    github: "https://github.com/alisonnRB/Desafio-Projeto-de-Pesquisa",
  },
  {
    id: "homologador",
    nome: "Homologador",
    destaque: true,
    mostrar: true,
    resumo: { pt: "Cadastro e homologação de atributos.", en: "Attribute registration and approval." },
    descricao: [
      { pt: "Aplicação web em que usuários submetem atributos e acompanham o processo, enquanto homologadores aprovam ou rejeitam cada solicitação com parecer e histórico completo.", en: "A web app where users submit attributes and follow their progress, while reviewers approve or reject each request with notes and a full history." },
    ],
    pontos: [
      { pt: "API FastAPI com perfis de acesso e JWT", en: "FastAPI API with roles and JWT" },
      { pt: "Senhas com bcrypt e e-mails não expostos", en: "bcrypt passwords and private e-mail addresses" },
      { pt: "Linha do tempo de pareceres e reenvio", en: "Review timeline and resubmission" },
      { pt: "PostgreSQL com Docker Compose", en: "PostgreSQL with Docker Compose" },
    ],
    skills: ["python", "fastapi", "typescript", "html", "css", "postgresql", "jwt", "docker", "pytest"],
    github: "https://github.com/alisonnRB/homologador",
  },
  {
    id: "color-analist",
    nome: "Color Analist",
    destaque: true,
    mostrar: true,
    resumo: { pt: "Extrai paletas de cores de imagens.", en: "Extracts colour palettes from images." },
    descricao: [
      { pt: "Ferramenta que captura informações de cores em imagens para auxiliar no design, usando cálculos como a proporção áurea.", en: "A tool that captures colour information from images to support design work, using calculations such as the golden ratio." },
    ],
    pontos: [
      { pt: "API Laravel para análise das imagens", en: "Laravel API for image analysis" },
      { pt: "Interface em Vue com Pinia e Sass", en: "Vue interface with Pinia and Sass" },
    ],
    skills: ["vue", "sass", "javascript", "php", "laravel"],
    github: "https://github.com/alisonnRB/Color-Analist-laravel",
  },
  {
    id: "my-quest",
    nome: "My Quest",
    destaque: true,
    mostrar: true,
    resumo: { pt: "Gera questões de estudo com IA.", en: "Generates AI-powered practice questions." },
    descricao: [
      { pt: "Aplicação para treinar qualquer assunto: gera questões de prática com inteligência artificial.", en: "An app for practising any subject: it generates practice questions with artificial intelligence." },
    ],
    pontos: [
      { pt: "Front-end em Angular com renderização no servidor", en: "Angular front-end with server-side rendering" },
      { pt: "Estilização com Tailwind CSS", en: "Styled with Tailwind CSS" },
    ],
    skills: ["angular", "typescript", "tailwind", "node"],
    github: "https://github.com/alisonnRB/myQuest",
  },
  {
    id: "palabraria",
    nome: "Palabraria",
    destaque: true,
    mostrar: true,
    resumo: { pt: "Dicionário colaborativo de espanhol.", en: "A collaborative Spanish dictionary." },
    descricao: [
      { pt: "Dicionário virtual livre e acessível de língua espanhola, pensado para ser alimentado de forma colaborativa entre instituições.", en: "A free and accessible virtual dictionary of the Spanish language, designed to be built collaboratively between institutions." },
    ],
    pontos: [
      { pt: "Front-end React com Sass", en: "React front-end with Sass" },
      { pt: "Servidor PHP orientado a objetos com JWT e WebSocket", en: "Object-oriented PHP server with JWT and WebSocket" },
    ],
    skills: ["react", "sass", "javascript", "php", "jwt", "websocket"],
    github: "https://github.com/alisonnRB/new-palabraria",
  },
  {
    id: "modern-space",
    nome: "Modern Space",
    destaque: false,
    mostrar: true,
    resumo: { pt: "Vitrine de móveis contemporâneos.", en: "Showcase for contemporary furniture." },
    descricao: [
      { pt: "Site de apresentação para uma loja de móveis planejados e modulados, com linhas de produtos, categorias e promoções.", en: "Presentation site for a custom and modular furniture store, with product lines, categories and offers." },
    ],
    pontos: [
      { pt: "Layout elegante e responsivo", en: "Elegant, responsive layout" },
    ],
    skills: ["next", "react", "javascript", "tailwind"],
    github: "https://github.com/alisonnRB/Modern-Space",
    demo: "https://modern-space-zeta.vercel.app",
    capa: "/covers/modern-space.webp",
  },
  {
    id: "catche-beer",
    nome: "Catche Beer",
    destaque: false,
    mostrar: true,
    resumo: { pt: "Delivery de bebidas.", en: "Beverage delivery." },
    descricao: [
      { pt: "Site de delivery de bebidas com catálogo diversificado, indicador de loja aberta ou fechada e navegação simples.", en: "Beverage delivery site with a varied catalogue, an open/closed store indicator and simple navigation." },
    ],
    pontos: [
      { pt: "Pensado para celular, tablet e desktop", en: "Built for phone, tablet and desktop" },
    ],
    skills: ["next", "react", "javascript", "tailwind"],
    github: "https://github.com/alisonnRB/catche-beer",
    demo: "https://catche-beer.vercel.app",
    capa: "/covers/catche-beer.webp",
  },
  {
    id: "lumen",
    nome: "Lumen",
    destaque: false,
    mostrar: true,
    resumo: { pt: "Portfólio de duas fotógrafas.", en: "Portfolio for two photographers." },
    descricao: [
      { pt: "Portfólio de duas irmãs fotógrafas, com galeria interativa por categoria, apresentação e contato.", en: "Portfolio for two photographer sisters, with an interactive gallery by category, an about section and contact." },
    ],
    pontos: [
      { pt: "Identidade visual própria e galeria", en: "Custom visual identity and gallery" },
    ],
    skills: ["next", "react", "javascript", "tailwind"],
    github: "https://github.com/alisonnRB/Lumen",
    demo: "https://lumen-rho.vercel.app",
    capa: "/covers/lumen.webp",
  },
  {
    id: "work-coffee",
    nome: "Work Coffee",
    destaque: false,
    mostrar: true,
    resumo: { pt: "Cafeteria conceito para trabalhar.", en: "Concept coffee shop for working." },
    descricao: [
      { pt: "Site conceito de uma cafeteria em que o cliente paga pelo tempo de uso do espaço, com cardápio e planos.", en: "Concept site for a coffee shop where customers pay for time spent in the space, with menu and plans." },
    ],
    pontos: [
      { pt: "Página única com narrativa visual", en: "Single page with visual storytelling" },
    ],
    skills: ["next", "react", "javascript", "tailwind"],
    github: "https://github.com/alisonnRB/Work-Coffee",
    demo: "https://work-coffee.vercel.app",
    capa: "/covers/work-coffee.webp",
  },
  {
    id: "lights",
    nome: "Lights",
    destaque: false,
    mostrar: true,
    resumo: { pt: "Jogo de memória com luzes.", en: "A memory game with lights." },
    descricao: [
      { pt: "Jogo de memorização de cores e luzes que estimula a percepção visual.", en: "A colour-and-light memorisation game that exercises visual perception." },
    ],
    pontos: [
      { pt: "Animações com react-spring", en: "Animations with react-spring" },
    ],
    skills: ["react", "javascript", "css"],
    github: "https://github.com/alisonnRB/Lights",
  },
];
