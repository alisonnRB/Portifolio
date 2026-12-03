import type { Text } from "../i18n";
import type { SkillId } from "./skills";

export type Project = {
  slug: string;
  name: string;
  /** "boss" = projetos principais; "side" = sites e experimentos menores */
  tier: "boss" | "side";
  tagline: Text;
  description: Text[];
  highlights: Text[];
  skills: SkillId[];
  github: string;
  demo?: string;
  cover?: string;
};

const repo = (name: string) => `https://github.com/alisonnRB/${name}`;

export const PROJECTS: Project[] = [
  {
    slug: "ihm",
    name: "IHM",
    tier: "boss",
    tagline: { pt: "Rede social de leitura e escrita.", en: "A social network for readers and writers." },
    description: [
      {
        pt: "O IHM (Indicação, História e Memória) é uma rede social para leitores e escritores: livros com capítulos, feed com enquetes, comentários, seguidores, notificações e chat em tempo real.",
        en: "IHM is a social network for readers and writers: books with chapters, a feed with polls, comments, followers, notifications and real-time chat.",
      },
      {
        pt: "Nasceu como projeto de conclusão do curso técnico e evoluiu para uma arquitetura em containers, com front-end React, API PHP, chat via WebSocket e login OpenID Connect com Keycloak.",
        en: "It started as my technical-course final project and grew into a containerised architecture, with a React front-end, a PHP API, WebSocket chat and OpenID Connect login through Keycloak.",
      },
    ],
    highlights: [
      { pt: "Editor de texto rico e publicação capítulo a capítulo", en: "Rich-text editor with chapter-by-chapter publishing" },
      { pt: "Chat em tempo real entre seguidores mútuos", en: "Real-time chat between mutual followers" },
      { pt: "Tema claro/escuro e três idiomas", en: "Light/dark theme and three languages" },
      { pt: "Tudo sobe com um único docker compose", en: "The whole stack starts with a single docker compose" },
    ],
    skills: ["react", "vite", "javascript", "php", "websocket", "mysql", "postgresql", "keycloak", "openid", "docker", "nginx"],
    github: repo("IHM"),
  },
  {
    slug: "oidc",
    name: "Ecossistema OIDC",
    tier: "boss",
    tagline: {
      pt: "Provedor de identidade, serviço cliente e infraestrutura como código.",
      en: "Identity provider, relying service and infrastructure as code.",
    },
    description: [
      {
        pt: "Desafio técnico do processo seletivo do GT-BAITA: construir um ecossistema baseado em OpenID Connect usando ferramentas de DevOps, automação e segurança.",
        en: "Technical challenge from the GT-BAITA selection process: build an OpenID Connect ecosystem using DevOps, automation and security tooling.",
      },
      {
        pt: "Um Keycloak atua como provedor de identidade e uma aplicação Laravel como serviço cliente, tudo orquestrado com Docker e Terraform.",
        en: "Keycloak acts as the identity provider and a Laravel application as the relying service, all orchestrated with Docker and Terraform.",
      },
    ],
    highlights: [
      { pt: "Registro dinâmico de clientes", en: "Dynamic client registration" },
      { pt: "Controle de acesso por atributos do token", en: "Access control based on token claims" },
      { pt: "Testes automatizados do fluxo de login", en: "Automated tests for the login flow" },
      { pt: "Pipeline no GitLab CI", en: "GitLab CI pipeline" },
    ],
    skills: ["openid", "keycloak", "php", "laravel", "mysql", "docker", "terraform", "gitlab"],
    github: repo("Desafio-Projeto-de-Pesquisa"),
  },
  {
    slug: "homologador",
    name: "Homologador",
    tier: "boss",
    tagline: { pt: "Cadastro e homologação de atributos.", en: "Attribute registration and approval." },
    description: [
      {
        pt: "Aplicação web em que usuários submetem atributos e acompanham o processo, enquanto homologadores aprovam ou rejeitam cada solicitação com parecer e histórico completo.",
        en: "A web app where users submit attributes and follow their progress, while reviewers approve or reject each request with notes and a full history.",
      },
    ],
    highlights: [
      { pt: "API FastAPI com perfis de acesso e JWT", en: "FastAPI API with roles and JWT" },
      { pt: "Senhas com bcrypt e e-mails não expostos", en: "bcrypt passwords and private e-mail addresses" },
      { pt: "Linha do tempo de pareceres e reenvio", en: "Review timeline and resubmission" },
      { pt: "PostgreSQL com Docker Compose", en: "PostgreSQL with Docker Compose" },
    ],
    skills: ["python", "fastapi", "typescript", "html", "css", "postgresql", "jwt", "docker", "pytest"],
    github: repo("homologador"),
  },
  {
    slug: "color-analist",
    name: "Color Analist",
    tier: "boss",
    tagline: { pt: "Extrai paletas de cores de imagens.", en: "Extracts colour palettes from images." },
    description: [
      {
        pt: "Ferramenta que captura informações de cores em imagens para auxiliar no design, usando cálculos como a proporção áurea.",
        en: "A tool that captures colour information from images to support design work, using calculations such as the golden ratio.",
      },
    ],
    highlights: [
      { pt: "API Laravel para análise das imagens", en: "Laravel API for image analysis" },
      { pt: "Interface em Vue com Pinia e Sass", en: "Vue interface with Pinia and Sass" },
    ],
    skills: ["vue", "sass", "javascript", "php", "laravel"],
    github: repo("Color-Analist-laravel"),
  },
  {
    slug: "my-quest",
    name: "My Quest",
    tier: "boss",
    tagline: { pt: "Gera questões de estudo com IA.", en: "Generates AI-powered practice questions." },
    description: [
      {
        pt: "Aplicação para treinar qualquer assunto: gera questões de prática com inteligência artificial.",
        en: "An app for practising any subject: it generates practice questions with artificial intelligence.",
      },
    ],
    highlights: [
      { pt: "Front-end em Angular com renderização no servidor", en: "Angular front-end with server-side rendering" },
      { pt: "Estilização com Tailwind CSS", en: "Styled with Tailwind CSS" },
    ],
    skills: ["angular", "typescript", "tailwind", "node"],
    github: repo("myQuest"),
  },
  {
    slug: "palabraria",
    name: "Palabraria",
    tier: "boss",
    tagline: { pt: "Dicionário colaborativo de espanhol.", en: "A collaborative Spanish dictionary." },
    description: [
      {
        pt: "Dicionário virtual livre e acessível de língua espanhola, pensado para ser alimentado de forma colaborativa entre instituições.",
        en: "A free and accessible virtual dictionary of the Spanish language, designed to be built collaboratively between institutions.",
      },
    ],
    highlights: [
      { pt: "Front-end React com Sass", en: "React front-end with Sass" },
      { pt: "Servidor PHP orientado a objetos com JWT e WebSocket", en: "Object-oriented PHP server with JWT and WebSocket" },
    ],
    skills: ["react", "sass", "javascript", "php", "jwt", "websocket"],
    github: repo("new-palabraria"),
  },
  {
    slug: "modern-space",
    name: "Modern Space",
    tier: "side",
    tagline: { pt: "Vitrine de móveis contemporâneos.", en: "Showcase for contemporary furniture." },
    description: [
      {
        pt: "Site de apresentação para uma loja de móveis planejados e modulados, com linhas de produtos, categorias e promoções.",
        en: "Presentation site for a custom and modular furniture store, with product lines, categories and offers.",
      },
    ],
    highlights: [{ pt: "Layout elegante e responsivo", en: "Elegant, responsive layout" }],
    skills: ["next", "react", "javascript", "tailwind"],
    github: repo("Modern-Space"),
    demo: "https://modern-space-zeta.vercel.app",
    cover: "/covers/modern-space.webp",
  },
  {
    slug: "catche-beer",
    name: "Catche Beer",
    tier: "side",
    tagline: { pt: "Delivery de bebidas.", en: "Beverage delivery." },
    description: [
      {
        pt: "Site de delivery de bebidas com catálogo diversificado, indicador de loja aberta ou fechada e navegação simples.",
        en: "Beverage delivery site with a varied catalogue, an open/closed store indicator and simple navigation.",
      },
    ],
    highlights: [{ pt: "Pensado para celular, tablet e desktop", en: "Built for phone, tablet and desktop" }],
    skills: ["next", "react", "javascript", "tailwind"],
    github: repo("catche-beer"),
    demo: "https://catche-beer.vercel.app",
    cover: "/covers/catche-beer.webp",
  },
  {
    slug: "lumen",
    name: "Lumen",
    tier: "side",
    tagline: { pt: "Portfólio de duas fotógrafas.", en: "Portfolio for two photographers." },
    description: [
      {
        pt: "Portfólio de duas irmãs fotógrafas, com galeria interativa por categoria, apresentação e contato.",
        en: "Portfolio for two photographer sisters, with an interactive gallery by category, an about section and contact.",
      },
    ],
    highlights: [{ pt: "Identidade visual própria e galeria", en: "Custom visual identity and gallery" }],
    skills: ["next", "react", "javascript", "tailwind"],
    github: repo("Lumen"),
    demo: "https://lumen-rho.vercel.app",
    cover: "/covers/lumen.webp",
  },
  {
    slug: "work-coffee",
    name: "Work Coffee",
    tier: "side",
    tagline: { pt: "Cafeteria conceito para trabalhar.", en: "Concept coffee shop for working." },
    description: [
      {
        pt: "Site conceito de uma cafeteria em que o cliente paga pelo tempo de uso do espaço, com cardápio e planos.",
        en: "Concept site for a coffee shop where customers pay for time spent in the space, with menu and plans.",
      },
    ],
    highlights: [{ pt: "Página única com narrativa visual", en: "Single page with visual storytelling" }],
    skills: ["next", "react", "javascript", "tailwind"],
    github: repo("Work-Coffee"),
    demo: "https://work-coffee.vercel.app",
    cover: "/covers/work-coffee.webp",
  },
  {
    slug: "lights",
    name: "Lights",
    tier: "side",
    tagline: { pt: "Jogo de memória com luzes.", en: "A memory game with lights." },
    description: [
      {
        pt: "Jogo de memorização de cores e luzes que estimula a percepção visual.",
        en: "A colour-and-light memorisation game that exercises visual perception.",
      },
    ],
    highlights: [{ pt: "Animações com react-spring", en: "Animations with react-spring" }],
    skills: ["react", "javascript", "css"],
    github: repo("Lights"),
  },
];
