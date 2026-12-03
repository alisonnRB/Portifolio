import {
  siAngular, siCss, siDocker, siDotnet, siFastapi, siGit, siGitlab, siHtml5, siJavascript, siJsonwebtokens,
  siKeycloak, siLaravel, siMysql, siNextdotjs, siNginx, siNodedotjs, siOpenid, siOpenjdk, siPhp, siPostgresql,
  siPytest, siPython, siReact, siSass, siSharp, siTailwindcss, siTerraform, siTypescript, siVite, siVuedotjs,
} from "simple-icons";
import type { Text } from "../i18n";

export type Category = "language" | "frontend" | "backend" | "data" | "devops" | "identity";

export const CATEGORIES: Record<Category, Text> = {
  language: { pt: "Linguagens", en: "Languages" },
  frontend: { pt: "Front-end", en: "Front-end" },
  backend: { pt: "Back-end", en: "Back-end" },
  data: { pt: "Banco de dados", en: "Databases" },
  devops: { pt: "DevOps & Ferramentas", en: "DevOps & Tooling" },
  identity: { pt: "Identidade & Auth", en: "Identity & Auth" },
};

export type Skill = {
  name: string;
  category: Category;
  /** path SVG 24x24; sem ícone usa o texto de `short` */
  icon?: string;
  short?: string;
  description: Text;
};

const skill = (name: string, category: Category, icon: { path: string } | string, pt: string, en: string): Skill => ({
  name,
  category,
  ...(typeof icon === "string" ? { short: icon } : { icon: icon.path }),
  description: { pt, en },
});

export const SKILLS = {
  javascript: skill("JavaScript", "language", siJavascript, "A base das interfaces e APIs web que construo.", "The base of the web interfaces and APIs I build."),
  typescript: skill("TypeScript", "language", siTypescript, "Tipagem estática para código mais seguro e fácil de manter.", "Static typing for safer, more maintainable code."),
  python: skill("Python", "language", siPython, "APIs, automações, testes e projetos acadêmicos.", "APIs, automation, testing and academic projects."),
  php: skill("PHP", "language", siPhp, "APIs REST, MVC e serviços em tempo real.", "REST APIs, MVC and real-time services."),
  java: skill("Java", "language", siOpenjdk, "Orientação a objetos e sistemas acadêmicos.", "Object-oriented programming and academic systems."),
  csharp: skill("C#", "language", siSharp, "Orientação a objetos, APIs e testes unitários.", "Object-oriented programming, APIs and unit tests."),
  html: skill("HTML", "frontend", siHtml5, "Estrutura semântica e acessível para a web.", "Semantic, accessible structure for the web."),
  css: skill("CSS", "frontend", siCss, "Layouts responsivos e animações, como as deste site.", "Responsive layouts and animation, like on this site."),
  sass: skill("Sass", "frontend", siSass, "Estilos organizados com variáveis e mixins.", "Organised styles with variables and mixins."),
  react: skill("React", "frontend", siReact, "Interfaces componentizadas e reativas.", "Component-based, reactive interfaces."),
  next: skill("Next.js", "frontend", siNextdotjs, "Sites rápidos com React, incluindo este portfólio.", "Fast React sites, including this portfolio."),
  vue: skill("Vue", "frontend", siVuedotjs, "SPAs reativas com Pinia e Vue Router.", "Reactive SPAs with Pinia and Vue Router."),
  angular: skill("Angular", "frontend", siAngular, "Aplicações estruturadas em TypeScript.", "Structured TypeScript applications."),
  tailwind: skill("Tailwind CSS", "frontend", siTailwindcss, "Estilização utilitária, rápida e consistente.", "Fast, consistent utility-first styling."),
  vite: skill("Vite", "frontend", siVite, "Ambiente de desenvolvimento e build veloz.", "Lightning-fast dev server and builds."),
  reactnative: skill("React Native", "frontend", siReact, "Aplicativos mobile com o ecossistema React.", "Mobile apps with the React ecosystem."),
  node: skill("Node.js", "backend", siNodedotjs, "JavaScript no servidor e ferramentas.", "Server-side JavaScript and tooling."),
  laravel: skill("Laravel", "backend", siLaravel, "APIs e aplicações PHP com testes automatizados.", "PHP APIs and apps with automated tests."),
  fastapi: skill("FastAPI", "backend", siFastapi, "APIs Python com validação via Pydantic e SQLAlchemy.", "Python APIs with Pydantic validation and SQLAlchemy."),
  dotnet: skill(".NET", "backend", siDotnet, "APIs e desafios de programação em C#.", "APIs and coding challenges in C#."),
  websocket: skill("WebSocket", "backend", "WS", "Chat e atualizações em tempo real.", "Real-time chat and updates."),
  mysql: skill("MySQL", "data", siMysql, "Modelagem relacional e consultas SQL.", "Relational modelling and SQL queries."),
  postgresql: skill("PostgreSQL", "data", siPostgresql, "Banco relacional para serviços e identidade.", "Relational database for services and identity."),
  docker: skill("Docker", "devops", siDocker, "Ambientes reproduzíveis com Docker e Compose.", "Reproducible environments with Docker and Compose."),
  nginx: skill("nginx", "devops", siNginx, "Servidor web, proxy reverso e cabeçalhos de segurança.", "Web server, reverse proxy and security headers."),
  terraform: skill("Terraform", "devops", siTerraform, "Infraestrutura como código.", "Infrastructure as code."),
  git: skill("Git", "devops", siGit, "Versionamento e colaboração.", "Version control and collaboration."),
  gitlab: skill("GitLab CI", "devops", siGitlab, "Pipelines de integração contínua.", "Continuous integration pipelines."),
  pytest: skill("pytest", "devops", siPytest, "Testes automatizados em Python.", "Automated testing in Python."),
  keycloak: skill("Keycloak", "identity", siKeycloak, "Provedor de identidade e login centralizado.", "Identity provider and single sign-on."),
  openid: skill("OpenID Connect", "identity", siOpenid, "Autenticação federada, registro de clientes e atributos.", "Federated authentication, client registration and claims."),
  jwt: skill("JWT", "identity", siJsonwebtokens, "Tokens para autenticação de APIs.", "Tokens for API authentication."),
} satisfies Record<string, Skill>;

export type SkillId = keyof typeof SKILLS;

/** Os quatro em destaque no "equip card". */
export const EQUIPPED: SkillId[] = ["typescript", "react", "python", "docker"];
