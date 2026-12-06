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
  linkedin: "https://www.linkedin.com/in/alisonrbatista/",
  // PDFs em public/. Um por idioma; "" = sem botão de currículo.
  curriculo: { pt: "/curriculo-alison-batista.pdf", en: "/resume-alison-batista.pdf" },
  cargo: { pt: "Desenvolvedor Backend Python · IAM", en: "Python Backend Developer · IAM" },
  chamada: {
    pt: "Construo a CAFe 2.0 no GT-BAITA (IFRS + RNP) com OpenID Federation e contribuo com projetos open source de identidade digital.",
    en: "I build CAFe 2.0 at GT-BAITA (IFRS + RNP) with OpenID Federation and contribute to open source digital identity projects.",
  },
  local: { pt: "Rio Grande do Sul, Brasil", en: "Rio Grande do Sul, Brazil" },
  ficha: [
    { rotulo: { pt: "Atualmente", en: "Currently" }, valor: "GT-BAITA (IFRS + RNP)" },
    {
      rotulo: { pt: "Foco", en: "Focus" },
      valor: {
        pt: "Backend Python e identidade digital (OpenID Federation, OIDC, SAML)",
        en: "Python backend and digital identity (OpenID Federation, OIDC, SAML)",
      },
    },
    {
      rotulo: { pt: "Também", en: "Also" },
      valor: { pt: "Full stack com React, Next.js e Laravel", en: "Full stack with React, Next.js and Laravel" },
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
    titulo: { pt: "Desenvolvedor Backend Python, Identidade Digital", en: "Python Backend Developer, Digital Identity" },
    lugar: "GT-BAITA (IFRS + RNP)",
    periodo: { pt: "jun/2025 - hoje", en: "Jun 2025 - present" },
    descricao: {
      pt: "CAFe 2.0: plugins de OpenID Federation para o proxy SATOSA, IdP as a Service com Keycloak, entrada de instituições em produção e piloto com a eduGAIN.",
      en: "CAFe 2.0: OpenID Federation plugins for the SATOSA proxy, an IdP as a Service on Keycloak, onboarding institutions to production and the eduGAIN pilot.",
    },
  },
  {
    titulo: { pt: "Desenvolvedor Full Stack", en: "Full Stack Developer" },
    lugar: "Freelancer",
    periodo: { pt: "2024 - hoje", en: "2024 - present" },
    descricao: {
      pt: "Sites e aplicações web sob demanda, do levantamento de requisitos à publicação, com React, Next.js e Laravel.",
      en: "Websites and web apps on demand, from requirements to deployment, with React, Next.js and Laravel.",
    },
  },
  {
    titulo: { pt: "Desenvolvedor Full Stack (bolsista de extensão)", en: "Full Stack Developer (extension fellowship)" },
    lugar: "IFRS",
    periodo: { pt: "mai/2023 - dez/2023", en: "May 2023 - Dec 2023" },
    descricao: {
      pt: "Liderei o desenvolvimento do Palabraria, um dicionário on-line ilustrado de espanhol, com uma especialista em linguagem.",
      en: "Led the development of Palabraria, an illustrated online Spanish dictionary, together with a language specialist.",
    },
  },
  {
    titulo: { pt: "Análise e Desenvolvimento de Sistemas", en: "Systems Analysis and Development" },
    lugar: "IFRS",
    periodo: { pt: "2023 - 2027 (cursando)", en: "2023 - 2027 (in progress)" },
  },
  {
    titulo: { pt: "Técnico em Informática", en: "IT Technician" },
    lugar: "IFRS",
    periodo: "2019 - 2023",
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
  python: {
    nome: "Python",
    categoria: "linguagem",
    icone: "python",
    descricao: {
      pt: "Minha linguagem principal: APIs, proxies de identidade e testes automatizados.",
      en: "My main language: APIs, identity proxies and automated tests.",
    },
  },
  typescript: {
    nome: "TypeScript",
    categoria: "linguagem",
    icone: "typescript",
    descricao: { pt: "Tipagem estática para código mais seguro e fácil de manter.", en: "Static typing for safer, more maintainable code." },
  },
  javascript: {
    nome: "JavaScript",
    categoria: "linguagem",
    icone: "javascript",
    descricao: { pt: "A base das interfaces e APIs web que construo.", en: "The base of the web interfaces and APIs I build." },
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
    mostrar: false,
    descricao: { pt: "Orientação a objetos e sistemas acadêmicos.", en: "Object-oriented programming and academic systems." },
  },
  csharp: {
    nome: "C#",
    categoria: "linguagem",
    icone: "csharp",
    mostrar: false,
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
    descricao: { pt: "Componentes standalone e estado com signals.", en: "Standalone components and signal-based state." },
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
  webgl: {
    nome: "WebGL2",
    categoria: "frontend",
    descricao: { pt: "Shaders para iluminação em tempo real no navegador.", en: "Shaders for real-time lighting in the browser." },
  },
  reactnative: {
    nome: "React Native",
    categoria: "frontend",
    icone: "react",
    mostrar: false,
    descricao: { pt: "Aplicativos mobile com o ecossistema React.", en: "Mobile apps with the React ecosystem." },
  },
  flask: {
    nome: "Flask",
    categoria: "backend",
    icone: "flask",
    descricao: { pt: "APIs e microsserviços em Python no CAFe 2.0.", en: "Python APIs and microservices at CAFe 2.0." },
  },
  sqlalchemy: {
    nome: "SQLAlchemy",
    categoria: "backend",
    descricao: { pt: "ORM e migrações de banco com Alembic.", en: "ORM and database migrations with Alembic." },
  },
  fastapi: {
    nome: "FastAPI",
    categoria: "backend",
    icone: "fastapi",
    descricao: { pt: "APIs Python com validação via Pydantic e SQLAlchemy.", en: "Python APIs with Pydantic validation and SQLAlchemy." },
  },
  laravel: {
    nome: "Laravel",
    categoria: "backend",
    icone: "laravel",
    descricao: { pt: "APIs e aplicações PHP com testes automatizados.", en: "PHP APIs and apps with automated tests." },
  },
  node: {
    nome: "Node.js",
    categoria: "backend",
    icone: "node",
    descricao: { pt: "JavaScript e TypeScript no servidor.", en: "Server-side JavaScript and TypeScript." },
  },
  express: {
    nome: "Express",
    categoria: "backend",
    icone: "express",
    descricao: { pt: "APIs Node com validação (Zod), helmet e rate limiting.", en: "Node APIs with validation (Zod), helmet and rate limiting." },
  },
  websocket: {
    nome: "WebSocket",
    categoria: "backend",
    descricao: { pt: "Chat e atualizações em tempo real.", en: "Real-time chat and updates." },
  },
  gemini: {
    nome: "Gemini API",
    categoria: "backend",
    descricao: { pt: "IA generativa com saída estruturada e validada.", en: "Generative AI with structured, validated output." },
  },
  dotnet: {
    nome: ".NET",
    categoria: "backend",
    icone: "dotnet",
    mostrar: false,
    descricao: { pt: "APIs e desafios de programação em C#.", en: "APIs and coding challenges in C#." },
  },
  postgresql: {
    nome: "PostgreSQL",
    categoria: "dados",
    icone: "postgresql",
    descricao: { pt: "Banco relacional para serviços e identidade.", en: "Relational database for services and identity." },
  },
  mysql: {
    nome: "MySQL",
    categoria: "dados",
    icone: "mysql",
    descricao: { pt: "Modelagem relacional e consultas SQL.", en: "Relational modelling and SQL queries." },
  },
  mariadb: {
    nome: "MariaDB",
    categoria: "dados",
    descricao: { pt: "Banco das aplicações Laravel, com transações e travas.", en: "Database for Laravel apps, with transactions and locks." },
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
    descricao: { pt: "Infraestrutura como código, incluindo realms do Keycloak.", en: "Infrastructure as code, including Keycloak realms." },
  },
  linux: {
    nome: "Linux",
    categoria: "devops",
    icone: "linux",
    descricao: { pt: "Servidores, terminal e automação.", en: "Servers, the terminal and automation." },
  },
  git: {
    nome: "Git",
    categoria: "devops",
    icone: "git",
    descricao: { pt: "Versionamento e colaboração, inclusive em open source.", en: "Version control and collaboration, including open source." },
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
  vitest: {
    nome: "Vitest",
    categoria: "devops",
    icone: "vitest",
    descricao: { pt: "Testes de front-end e regras de jogo.", en: "Front-end and game-rule tests." },
  },
  openidfed: {
    nome: "OpenID Federation",
    categoria: "identidade",
    icone: "openid",
    descricao: {
      pt: "Cadeias de confiança, Trust Anchors e Entity Configurations: o centro do CAFe 2.0.",
      en: "Trust chains, Trust Anchors and Entity Configurations: the core of CAFe 2.0.",
    },
  },
  openid: {
    nome: "OpenID Connect",
    categoria: "identidade",
    icone: "openid",
    descricao: { pt: "Login federado, Authorization Code com PKCE e validação de tokens.", en: "Federated login, Authorization Code with PKCE and token validation." },
  },
  saml: {
    nome: "SAML 2.0",
    categoria: "identidade",
    descricao: { pt: "Interoperabilidade com o legado das federações acadêmicas.", en: "Interoperability with legacy academic federations." },
  },
  satosa: {
    nome: "SATOSA",
    categoria: "identidade",
    descricao: { pt: "Proxy que traduz entre OpenID Federation, OIDC e SAML.", en: "Proxy that translates between OpenID Federation, OIDC and SAML." },
  },
  keycloak: {
    nome: "Keycloak",
    categoria: "identidade",
    icone: "keycloak",
    descricao: { pt: "Provedor de identidade, IdP as a Service e login centralizado.", en: "Identity provider, IdP as a Service and single sign-on." },
  },
  jwt: {
    nome: "JWT",
    categoria: "identidade",
    icone: "jwt",
    descricao: { pt: "Tokens assinados para autenticação de APIs.", en: "Signed tokens for API authentication." },
  },
} satisfies Record<string, Skill>;

export type SkillId = keyof typeof skills;

/** As quatro que aparecem "equipadas" no cartão do Cuphead. */
export const equipadas: SkillId[] = ["python", "openidfed", "keycloak", "docker"];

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
    id: "cafe-2",
    nome: "CAFe 2.0",
    destaque: true,
    mostrar: true,
    resumo: {
      pt: "Federação acadêmica de identidade do Brasil, modernizada com OpenID Federation.",
      en: "Brazil's academic identity federation, modernised with OpenID Federation.",
    },
    descricao: [
      {
        pt: "A CAFe permite que estudantes e pesquisadores usem o login da própria instituição para acessar serviços de outras. No GT-BAITA (IFRS), em parceria com a RNP, estamos modernizando a federação com OpenID Federation, sem perder a compatibilidade com o legado SAML.",
        en: "CAFe lets students and researchers use their own institution's login to reach services run by others. At GT-BAITA (IFRS), in partnership with RNP, we are modernising the federation with OpenID Federation while keeping compatibility with legacy SAML.",
      },
      {
        pt: "Trabalho no barramento que faz essa tradução e no IdP as a Service, que dá login federado a instituições sem servidor próprio. É trabalho de produção: o código é usado por instituições reais.",
        en: "I work on the hub that does this translation and on the IdP as a Service, which gives federated login to institutions without their own server. This is production work: the code is used by real institutions.",
      },
    ],
    pontos: [
      { pt: "Plugins de backend e frontend de OpenID Federation para o proxy SATOSA", en: "OpenID Federation backend and frontend plugins for the SATOSA proxy" },
      { pt: "Arquitetura multitenant (padrão Factory): qualquer serviço cadastrado loga com qualquer provedor, sem reconfigurar o proxy", en: "Multitenant architecture (Factory pattern): any registered service logs in with any provider, without reconfiguring the proxy" },
      { pt: "Microsserviço que publica Entity Configurations a partir da API do sistema de gestão", en: "Microservice that publishes Entity Configurations from the management system API" },
      { pt: "IdP as a Service com Keycloak: NameID persistente, ForceAuthn e dados pessoais fora dos logs", en: "IdP as a Service on Keycloak: persistent NameID, ForceAuthn and personal data kept out of logs" },
      { pt: "Entrada de instituições com Terraform, LDAPS, nginx e CI, e o piloto com a eduGAIN", en: "Institution onboarding with Terraform, LDAPS, nginx and CI, plus the eduGAIN pilot" },
    ],
    skills: ["python", "flask", "sqlalchemy", "postgresql", "openidfed", "openid", "saml", "satosa", "keycloak", "terraform", "docker", "gitlab"],
    demo: "https://gt-baita.ifrs.edu.br",
  },
  {
    id: "open-source",
    nome: "Open source: OpenID Federation",
    destaque: true,
    mostrar: true,
    resumo: {
      pt: "PR aceito no SDK do governo italiano e código incorporado ao iam-proxy-italia.",
      en: "Merged PR in the Italian government's SDK and code adopted into iam-proxy-italia.",
    },
    descricao: [
      {
        pt: "Contribuo com os projetos open source em que o CAFe 2.0 se apoia. O spid-cie-oidc-django é o SDK oficial de OpenID Federation do governo italiano; o iam-proxy-italia é o proxy de identidade mantido pelo mesmo time.",
        en: "I contribute to the open source projects CAFe 2.0 relies on. spid-cie-oidc-django is the Italian government's official OpenID Federation SDK; iam-proxy-italia is the identity proxy maintained by the same team.",
      },
      {
        pt: "Todo o código foi revisado e aceito por mantenedores de fora do meu time.",
        en: "All of it was reviewed and accepted by maintainers outside my team.",
      },
    ],
    pontos: [
      { pt: "spid-cie-oidc-django: refatoração do TrustChainBuilder (busca recursiva em profundidade) e correção na validação das requisições de autorização", en: "spid-cie-oidc-django: refactored the TrustChainBuilder (recursive depth-first search) and fixed authorization request validation" },
      { pt: "6 issues de conformidade com a especificação abertas e resolvidas pelos mantenedores", en: "6 specification-conformance issues opened and resolved by the maintainers" },
      { pt: "iam-proxy-italia: suporte a múltiplas Trust Anchors no backend OIDC", en: "iam-proxy-italia: support for multiple Trust Anchors in the OIDC backend" },
      { pt: "satosa-federation: compatibilidade de metadados com SPID/CIE; pyop: correção de regressão no modo stateless", en: "satosa-federation: SPID/CIE metadata compatibility; pyop: fixed a stateless-mode regression" },
    ],
    skills: ["python", "openidfed", "openid", "satosa", "pytest", "git"],
    github: "https://github.com/italia/spid-cie-oidc-django/pull/333",
  },
  {
    id: "ihm",
    nome: "IHM",
    destaque: true,
    mostrar: true,
    resumo: {
      pt: "Rede social para escrever e ler livros por capítulos, com chat em tempo real.",
      en: "A social network for writing and reading books chapter by chapter, with real-time chat.",
    },
    descricao: [
      {
        pt: "O IHM junta num só lugar o que escritores iniciantes espalham entre blogs e documentos: livros publicados capítulo a capítulo, feed com enquetes, comentários, seguidores, notificações e chat.",
        en: "IHM brings together what new writers scatter across blogs and documents: books published chapter by chapter, a feed with polls, comments, followers, notifications and chat.",
      },
      {
        pt: "Nasceu como projeto de conclusão do curso técnico e virou uma aplicação completa: interface, API, tempo real, autenticação federada, banco versionado e infraestrutura que sobe com um comando.",
        en: "It started as my technical-course final project and became a complete application: interface, API, real time, federated authentication, versioned database and infrastructure that starts with one command.",
      },
    ],
    pontos: [
      { pt: "Login OpenID Connect com Keycloak (Authorization Code + PKCE) e API que valida cada token via JWKS", en: "OpenID Connect login with Keycloak (Authorization Code + PKCE) and an API that validates every token via JWKS" },
      { pt: "Back-end PHP sem framework: roteador, injeção de dependências e camadas Controller → Service → Repository", en: "Framework-free PHP back-end: router, dependency injection and Controller → Service → Repository layers" },
      { pt: "Chat em tempo real com WebSocket que reutiliza os serviços da API", en: "Real-time WebSocket chat that reuses the API services" },
      { pt: "Migrations versionadas, CSP no nginx e cinco serviços em Docker Compose", en: "Versioned migrations, CSP in nginx and five services in Docker Compose" },
    ],
    skills: ["react", "vite", "javascript", "php", "websocket", "mysql", "postgresql", "keycloak", "openid", "docker", "nginx"],
    github: "https://github.com/alisonnRB/IHM",
    demo: "https://ihm-teal.vercel.app",
  },
  {
    id: "lookjean",
    nome: "LookJeans",
    destaque: true,
    mostrar: true,
    resumo: {
      pt: "E-commerce de moda plus size com loja e painel administrativo.",
      en: "A plus-size fashion e-commerce with a store and an admin dashboard.",
    },
    descricao: [
      {
        pt: "Loja pensada desde o início para quem veste do GG ao XLG, com um painel para a dona cuidar de estoque, pedidos, vitrine e vendas sem depender de um programador.",
        en: "A store built from day one for plus sizes (GG to XLG), with a dashboard where the owner manages stock, orders, the storefront and sales without needing a developer.",
      },
    ],
    pontos: [
      { pt: "Checkout em transação com lockForUpdate: dois clientes não compram a última peça", en: "Transactional checkout with lockForUpdate: two customers can't buy the last item" },
      { pt: "Monólito moderno com Laravel e Inertia, telas em React", en: "Modern monolith with Laravel and Inertia, React screens" },
      { pt: "Uploads seguros, rate limiting e cabeçalhos de segurança no nginx", en: "Safe uploads, rate limiting and security headers in nginx" },
      { pt: "Relatório de vendas com agregações SQL e testes com PHPUnit", en: "Sales report with SQL aggregations and PHPUnit tests" },
    ],
    skills: ["laravel", "php", "react", "tailwind", "mariadb", "nginx", "docker"],
    github: "https://github.com/alisonnRB/LookJean",
    demo: "https://lookjean.onrender.com",
  },
  {
    id: "palabraria",
    nome: "Palabraria",
    destaque: true,
    mostrar: true,
    resumo: {
      pt: "Dicionário ilustrado de espanhol feito por turmas e revisado por professores.",
      en: "An illustrated Spanish dictionary built by classes and reviewed by teachers.",
    },
    descricao: [
      {
        pt: "Alunos cadastram palavras com imagem, tradução e exemplos; professores revisam antes de publicar. Comecei o projeto como bolsista de extensão no IFRS e depois reescrevi o sistema legado inteiro.",
        en: "Students add words with images, translations and examples; teachers review them before publishing. I started it as an extension fellow at IFRS and later rewrote the whole legacy system.",
      },
    ],
    pontos: [
      { pt: "Reescrita do legado para API Laravel + React, com migração das contas e senhas existentes", en: "Legacy rewrite into a Laravel API + React, migrating existing accounts and passwords" },
      { pt: "Fluxo de moderação e quatro perfis de acesso com Policies", en: "Moderation workflow and four access roles with Policies" },
      { pt: "Segurança: Argon2id, sessão HttpOnly, CSRF, CSP e limite de tentativas de login", en: "Security: Argon2id, HttpOnly sessions, CSRF, CSP and login rate limiting" },
      { pt: "HTTPS automático com Caddy e testes de ponta a ponta", en: "Automatic HTTPS with Caddy and end-to-end tests" },
    ],
    skills: ["laravel", "php", "react", "sass", "mariadb", "docker"],
    github: "https://github.com/alisonnRB/palabraria",
    demo: "https://palabraria.vercel.app",
  },
  {
    id: "color-analist",
    nome: "Color Analist",
    destaque: true,
    mostrar: true,
    resumo: {
      pt: "Extrai a paleta de cores de qualquer imagem, com contraste WCAG.",
      en: "Extracts the colour palette of any image, with WCAG contrast checks.",
    },
    descricao: [
      {
        pt: "Ferramenta para designers: envie uma imagem e receba a paleta pronta, com harmonias, simulação de daltonismo e exportação para CSS, SCSS e Tailwind.",
        en: "A tool for designers: upload an image and get a ready palette, with harmonies, colour-blindness simulation and export to CSS, SCSS and Tailwind.",
      },
    ],
    pontos: [
      { pt: "Algoritmo próprio: k-means no espaço perceptual OKLab, em PHP", en: "Custom algorithm: k-means in the perceptual OKLab space, in PHP" },
      { pt: "Resultado determinístico: a mesma imagem sempre gera a mesma paleta", en: "Deterministic output: the same image always gives the same palette" },
      { pt: "API Laravel com rate limiting e SPA em Vue 3 com Pinia", en: "Laravel API with rate limiting and a Vue 3 SPA with Pinia" },
      { pt: "Testes nos dois lados e Docker Compose", en: "Tests on both sides and Docker Compose" },
    ],
    skills: ["laravel", "php", "vue", "sass", "vite", "docker", "nginx"],
    github: "https://github.com/alisonnRB/Color-Analist",
    demo: "https://color-analist.vercel.app",
  },
  {
    id: "my-quest",
    nome: "myQuest",
    destaque: true,
    mostrar: true,
    resumo: {
      pt: "Gera quizzes de estudo com IA sobre qualquer assunto.",
      en: "Generates AI study quizzes on any subject.",
    },
    descricao: [
      {
        pt: "O estudante escolhe um tema e a dificuldade e recebe questões de múltipla escolha com a explicação de cada resposta.",
        en: "Students pick a topic and a difficulty and get multiple-choice questions with an explanation for each answer.",
      },
    ],
    pontos: [
      { pt: "Saída estruturada do Gemini com schema, validada no servidor com Zod", en: "Structured Gemini output with a schema, validated on the server with Zod" },
      { pt: "Fallback automático entre modelos quando um falha ou estoura a cota", en: "Automatic fallback between models when one fails or hits its quota" },
      { pt: "Express 5 com helmet e rate limiting; chave da API só no servidor", en: "Express 5 with helmet and rate limiting; the API key stays on the server" },
      { pt: "Angular 22 com signals e tipos compartilhados entre front e back", en: "Angular 22 with signals and types shared between front and back end" },
    ],
    skills: ["angular", "typescript", "node", "express", "gemini", "tailwind", "vitest", "docker"],
    github: "https://github.com/alisonnRB/myQuest",
    demo: "https://my-quest-iota.vercel.app",
  },
  {
    id: "lights",
    nome: "Lights",
    destaque: false,
    mostrar: true,
    resumo: { pt: "Jogo de memória com iluminação em tempo real.", en: "A memory game with real-time lighting." },
    descricao: [
      {
        pt: "Jogo de memória feito de luz, sombra e cliques de interruptor: as lâmpadas refletem as vizinhas e tingem a parede quando acendem.",
        en: "A memory game made of light, shadow and switch clicks: the bulbs reflect their neighbours and tint the wall when they light up.",
      },
    ],
    pontos: [
      { pt: "Iluminação em shader WebGL2, com fallback em CSS", en: "WebGL2 shader lighting, with a CSS fallback" },
      { pt: "Sons sintetizados com a Web Audio API", en: "Sounds synthesised with the Web Audio API" },
      { pt: "Regras como funções puras, testadas com Vitest", en: "Rules as pure functions, tested with Vitest" },
    ],
    skills: ["react", "javascript", "webgl", "vite", "vitest", "docker"],
    github: "https://github.com/alisonnRB/Lights",
    demo: "https://lights-five-smoky.vercel.app",
  },
  {
    id: "catche-beer",
    nome: "Catche Beer",
    destaque: false,
    mostrar: true,
    resumo: { pt: "Delivery de bebidas mobile first.", en: "Mobile-first beverage delivery." },
    descricao: [
      {
        pt: "Delivery de bebidas com catálogo de 12 categorias, busca, carrinho com regras de frete, status da loja em tempo real e acompanhamento do pedido.",
        en: "Beverage delivery with a 12-category catalogue, search, a cart with delivery rules, live store status and order tracking.",
      },
    ],
    pontos: [
      { pt: "Rota de API no Next.js para o horário ser calculado a cada requisição", en: "Next.js API route so opening hours are computed on every request" },
      { pt: "Regras de negócio isoladas dos componentes", en: "Business rules kept apart from the components" },
    ],
    skills: ["next", "react", "javascript", "tailwind", "docker"],
    github: "https://github.com/alisonnRB/catche-beer",
    demo: "https://catche-beer.vercel.app",
    capa: "/covers/catche-beer.webp",
  },
  {
    id: "modern-space",
    nome: "Modern Space",
    destaque: false,
    mostrar: true,
    resumo: { pt: "Loja virtual de móveis planejados.", en: "Online store for custom furniture." },
    descricao: [
      {
        pt: "Loja de móveis planejados e modulados com catálogo, busca, filtros por ambiente e carrinho que persiste entre visitas.",
        en: "Store for custom and modular furniture with a catalogue, search, room filters and a cart that persists between visits.",
      },
    ],
    pontos: [
      { pt: "Carrinho com useSyncExternalStore, sincronizado entre abas", en: "Cart built on useSyncExternalStore, synced across tabs" },
      { pt: "Busca e filtros guiados pela URL", en: "URL-driven search and filters" },
    ],
    skills: ["next", "react", "javascript", "tailwind", "docker"],
    github: "https://github.com/alisonnRB/Modern-Space",
    demo: "https://modern-space-zeta.vercel.app",
    capa: "/covers/modern-space.webp",
  },
  {
    id: "work-coffee",
    nome: "Work Coffee",
    destaque: false,
    mostrar: true,
    resumo: { pt: "Cafeteria-coworking que cobra por hora.", en: "A coffee shop coworking that charges by the hour." },
    descricao: [
      {
        pt: "Site de uma cafeteria-coworking em que o cliente paga pelo tempo no espaço, com cardápio filtrável, planos e contato.",
        en: "Site for a coffee shop coworking where customers pay for time in the space, with a filterable menu, plans and contact.",
      },
    ],
    pontos: [
      { pt: "Páginas do cardápio geradas estaticamente (SSG)", en: "Statically generated menu pages (SSG)" },
      { pt: "Conteúdo separado da interface", en: "Content kept apart from the interface" },
    ],
    skills: ["next", "react", "javascript", "tailwind", "docker"],
    github: "https://github.com/alisonnRB/Work-Coffee",
    demo: "https://work-coffee.vercel.app",
    capa: "/covers/work-coffee.webp",
  },
  {
    id: "lumen",
    nome: "Lumen",
    destaque: false,
    mostrar: true,
    resumo: { pt: "Site-portfólio de um estúdio de fotografia.", en: "Portfolio site for a photography studio." },
    descricao: [
      {
        pt: "Site-portfólio de um estúdio de fotografia, com galeria por categorias e vídeo carregado só quando aparece na tela.",
        en: "Portfolio site for a photography studio, with a gallery by category and a video that only loads when it scrolls into view.",
      },
    ],
    pontos: [
      { pt: "Vídeo sob demanda com IntersectionObserver e respeito a prefers-reduced-motion", en: "On-demand video with IntersectionObserver, honouring prefers-reduced-motion" },
      { pt: "Imagens otimizadas com next/image", en: "Images optimised with next/image" },
    ],
    skills: ["next", "react", "javascript", "tailwind", "docker"],
    github: "https://github.com/alisonnRB/Lumen",
    demo: "https://lumen-rho.vercel.app",
    capa: "/covers/lumen.webp",
  },
  {
    id: "oidc",
    nome: "Ecossistema OIDC",
    destaque: false,
    mostrar: true,
    resumo: { pt: "Provedor de identidade, serviço cliente e infraestrutura como código.", en: "Identity provider, relying service and infrastructure as code." },
    descricao: [
      {
        pt: "Desafio técnico do processo seletivo do GT-BAITA: um Keycloak como provedor de identidade e uma aplicação Laravel como serviço cliente, orquestrados com Docker e Terraform.",
        en: "Technical challenge from the GT-BAITA selection process: Keycloak as the identity provider and a Laravel app as the relying service, orchestrated with Docker and Terraform.",
      },
    ],
    pontos: [
      { pt: "Registro dinâmico de clientes e controle de acesso por atributos do token", en: "Dynamic client registration and access control based on token claims" },
      { pt: "Testes do fluxo de login e pipeline no GitLab CI", en: "Login flow tests and a GitLab CI pipeline" },
    ],
    skills: ["openid", "keycloak", "php", "laravel", "mysql", "docker", "terraform", "gitlab"],
    github: "https://github.com/alisonnRB/Desafio-Projeto-de-Pesquisa",
  },
  {
    id: "homologador",
    nome: "Homologador",
    destaque: false,
    mostrar: false,
    resumo: { pt: "Cadastro e homologação de atributos.", en: "Attribute registration and approval." },
    descricao: [
      {
        pt: "Aplicação web em que usuários submetem atributos e homologadores aprovam ou rejeitam cada solicitação com parecer e histórico.",
        en: "A web app where users submit attributes and reviewers approve or reject each request with notes and history.",
      },
    ],
    skills: ["python", "fastapi", "typescript", "postgresql", "jwt", "docker", "pytest"],
    github: "https://github.com/alisonnRB/homologador",
  },
];
