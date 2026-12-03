# Portifolio

Meu portfólio pessoal inspirado em Cuphead, meu jogo favorito: habilidades e trabalhos apresentados de forma divertida e dinâmica, com animações frame a frame.

Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · export estático servido por nginx.

## Rodar com Docker

```bash
docker compose up -d --build              # produção em http://localhost:8080
docker compose --profile dev up dev       # desenvolvimento com hot reload em http://localhost:3000
```

Portas ocupadas? Use `PORT=9000` ou `DEV_PORT=3005` antes do comando.

Ao publicar, informe o endereço final para a prévia do link (LinkedIn, WhatsApp) apontar para o lugar certo:

```bash
SITE_URL=https://seu-dominio.com docker compose up -d --build
```

## Rodar sem Docker (Node 22+)

```bash
npm install
npm run dev          # desenvolvimento
npm run build        # gera a pasta out/
npm start            # serve a pasta out/
npm run lint && npm run typecheck
```

## Onde editar o conteúdo

Quase tudo está em **[portfolio.config.ts](portfolio.config.ts)**: perfil, contatos, currículo, jornada, skills e projetos.

- Esconder um projeto ou skill: `mostrar: false`
- Mudar a ordem: mova o bloco
- Currículo: coloque o PDF em `public/curriculo.pdf` e preencha `curriculo: "/curriculo.pdf"`
- Imagem de um projeto: coloque em `public/covers/` e preencha `capa`

Fora dele: textos da história em `src/components/sections/Story.tsx` e coreografia da Hilda em `src/lib/hildaDirector.ts`.

Todo texto aceita `{ pt, en }` ou uma string única. O idioma segue o navegador, pode ser trocado no topo e forçado no link com `?lang=en`.

## Sprites e imagens

Os originais ficam em `assets-source/`. Depois de alterar algum, rode:

```bash
npm run assets
```

O script recorta o espaço vazio dos frames, monta atlas WebP (com versão menor para celulares) e atualiza `src/lib/sprites.generated.ts`.

## Créditos

Homenagem de fã, sem fins comerciais. Cuphead e sua arte pertencem ao Studio MDHR.
