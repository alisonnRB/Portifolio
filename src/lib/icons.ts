// Ícones disponíveis para as skills (campo `icone` em portfolio.config.ts).
// Para incluir outro: procure em https://simpleicons.org, importe aqui e adicione à lista.
import {
  siAngular, siApachekafka, siCss, siCypress, siDart, siDjango, siDocker, siDotnet, siExpress, siFastapi,
  siFigma, siFlask, siFlutter, siGit, siGithub, siGithubactions, siGitlab, siGo, siGraphql, siHtml5,
  siJavascript, siJest, siJsonwebtokens, siKeycloak, siKotlin, siKubernetes, siLaravel, siLinux, siMongodb,
  siMysql, siNestjs, siNextdotjs, siNginx, siNodedotjs, siOpenid, siOpenjdk, siPhp, siPostgresql, siPytest,
  siPython, siRabbitmq, siReact, siRedis, siRedux, siRust, siSass, siSharp, siSpring, siSqlite, siSwift,
  siTailwindcss, siTerraform, siTypescript, siVite, siVitest, siVuedotjs,
} from "simple-icons";

export const ICONS = {
  angular: siAngular, kafka: siApachekafka, css: siCss, cypress: siCypress, dart: siDart, django: siDjango,
  docker: siDocker, dotnet: siDotnet, express: siExpress, fastapi: siFastapi, figma: siFigma, flask: siFlask,
  flutter: siFlutter, git: siGit, github: siGithub, githubactions: siGithubactions, gitlab: siGitlab, go: siGo,
  graphql: siGraphql, html: siHtml5, javascript: siJavascript, jest: siJest, jwt: siJsonwebtokens,
  keycloak: siKeycloak, kotlin: siKotlin, kubernetes: siKubernetes, laravel: siLaravel, linux: siLinux,
  mongodb: siMongodb, mysql: siMysql, nestjs: siNestjs, next: siNextdotjs, nginx: siNginx, node: siNodedotjs,
  openid: siOpenid, java: siOpenjdk, php: siPhp, postgresql: siPostgresql, pytest: siPytest, python: siPython,
  rabbitmq: siRabbitmq, react: siReact, redis: siRedis, redux: siRedux, rust: siRust, sass: siSass,
  csharp: siSharp, spring: siSpring, sqlite: siSqlite, swift: siSwift, tailwind: siTailwindcss,
  terraform: siTerraform, typescript: siTypescript, vite: siVite, vitest: siVitest, vue: siVuedotjs,
};

export type IconName = keyof typeof ICONS;
