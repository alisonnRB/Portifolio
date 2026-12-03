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

| O quê | Arquivo |
|---|---|
| Projetos | `src/lib/data/projects.ts` |
| Habilidades | `src/lib/data/skills.ts` |
| Contatos | `src/lib/data/profile.ts` |
| Textos da história | `src/components/sections/Story.tsx` |
| Coreografia da Hilda | `src/lib/hildaDirector.ts` |

Todo texto tem versão `pt` e `en`. O idioma segue o navegador, pode ser trocado no topo e forçado no link com `?lang=en`.

## Sprites e imagens

Os originais ficam em `assets-source/`. Depois de alterar algum, rode:

```bash
npm run assets
```

O script recorta o espaço vazio dos frames, monta atlas WebP (com versão menor para celulares) e atualiza `src/lib/sprites.generated.ts`.

## Créditos

Homenagem de fã, sem fins comerciais. Cuphead e sua arte pertencem ao Studio MDHR.
