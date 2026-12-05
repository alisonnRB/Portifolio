<div align="center">

# 🎮 Portifolio

**Meu portfólio pessoal em forma de jogo, inspirado em Cuphead: habilidades e projetos apresentados com animações frame a frame, transições e uma "batalha de chefe".**

![Next.js](https://img.shields.io/badge/Next.js_16-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_19-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Canvas](https://img.shields.io/badge/Canvas_+_Web_Workers-E34F26?style=flat-square&logo=html5&logoColor=white)
![Docker](https://img.shields.io/badge/Docker_+_nginx-2496ED?style=flat-square&logo=docker&logoColor=white)

</div>

---

## 🎯 Propósito

Um portfólio precisa mostrar quem a pessoa é, não só listar tecnologias. Este é o meu: em vez de um currículo em formato de página, ele é uma pequena aventura no estilo de **Cuphead**, meu jogo favorito, com personagens animados à mão quadro a quadro, transições em íris e uma chefe (a Hilda) que reage enquanto o visitante navega.

Por trás da brincadeira há um desafio técnico real: rodar centenas de frames de animação de forma fluida, inclusive em celulares, sem travar a rolagem nem pesar no carregamento.

## ✨ O que tem no portfólio

- **Hero** animado e **perfil** com ficha (atuação, foco, formação e localização).
- **História / jornada** profissional.
- **Skills** com ícones das tecnologias e contadores animados.
- **Projetos** divididos em "Boss Fights" (principais) e "Run & Gun" (sites e experimentos), cada um com página própria.
- **Contato**, com espaço para currículo em PDF.
- **Português e inglês**, com troca no topo da página.

## 💡 Destaques técnicos

- **Motor de animação próprio** (`src/lib/engine.ts`): os sprites ficam em **atlas WebP**; cada atlas é recortado em `ImageBitmap`s já decodificados e desenhados em `<canvas>`.
- **Processamento fora da thread principal**: o recorte das centenas de frames roda num **Web Worker** criado em tempo de execução, com fallback para a thread principal se o worker não estiver disponível. Isso eliminou travadas na rolagem.
- **Assets adaptados ao dispositivo**: celulares recebem um atlas menor, com menos download e menos memória.
- **Pipeline de imagens automatizado** (`npm run assets`): um script Node com `sharp` remove o espaço vazio dos frames, monta os atlas (versões grande e pequena) e **gera um manifesto TypeScript tipado** com os sprites.
- **"Diretor" de cena** (`hildaDirector.ts`): uma máquina de estados coordena os clipes da personagem (entrada, transformação, idle, derrota) com posicionamento e escala por clipe.
- **Internacionalização sem biblioteca**: idioma escolhido por `?lang=`, preferência salva ou idioma do navegador, com estado global via `useSyncExternalStore`.
- **Conteúdo separado do código**: perfil, jornada, skills e projetos ficam em um único arquivo tipado (`portfolio.config.ts`); um nome de skill errado quebra o build em vez de quebrar o site.
- **Acessibilidade**: respeita `prefers-reduced-motion` e mantém Ctrl/Cmd+clique para abrir projetos em nova aba.
- **Export estático** do Next.js servido por **nginx** em Docker, com metadados de prévia de link (LinkedIn, WhatsApp) configuráveis por `SITE_URL`.

## 🛠️ Stack

| Camada | Tecnologias |
|---|---|
| Front-end | Next.js 16 (export estático), React 19, TypeScript |
| Estilo | Tailwind CSS 4 e CSS próprio para as animações |
| Animação | Canvas 2D, `ImageBitmap`, Web Workers |
| Assets | `sharp` (atlas WebP), `simple-icons` |
| Qualidade | ESLint 9, `tsc --noEmit` |
| Infra | Docker, Docker Compose, nginx |

## 🚀 Como executar

### Com Docker

```bash
docker compose up -d --build              # produção em http://localhost:8080
docker compose --profile dev up dev       # desenvolvimento com hot reload em http://localhost:3000
```

Portas ocupadas? Use `PORT=9000` ou `DEV_PORT=3005` antes do comando.

Ao publicar, informe o endereço final para a prévia do link apontar para o lugar certo:

```bash
SITE_URL=https://seu-dominio.com docker compose up -d --build
```

### Sem Docker (Node 22+)

```bash
npm install
npm run dev          # desenvolvimento
npm run build        # gera a pasta out/
npm start            # serve a pasta out/
npm run lint && npm run typecheck
```

## ✏️ Onde editar o conteúdo

Quase tudo está em **[portfolio.config.ts](portfolio.config.ts)**: perfil, contatos, currículo, jornada, skills e projetos.

- Esconder um projeto ou skill: `mostrar: false`
- Mudar a ordem: mova o bloco
- Currículo: coloque o PDF em `public/curriculo.pdf` e preencha `curriculo: "/curriculo.pdf"`
- Imagem de um projeto: coloque em `public/covers/` e preencha `capa`

Fora dele: textos da história em `src/components/sections/Story.tsx` e coreografia da Hilda em `src/lib/hildaDirector.ts`.

Todo texto aceita `{ pt, en }` ou uma string única. O idioma segue o navegador, pode ser trocado no topo e forçado no link com `?lang=en`.

### Sprites e imagens

Os originais ficam em `assets-source/`. Depois de alterar algum, rode `npm run assets`.

## 🙏 Créditos

Homenagem de fã, sem fins comerciais. Cuphead e sua arte pertencem ao Studio MDHR.

## 👤 Autor

Desenvolvido por **Álison De Rozado Batista**.

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/alisonrbatista/)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/alisonnRB)
