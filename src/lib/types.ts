import type { IconName } from "./icons";
import type { Text } from "./i18n";

export type Categoria = "linguagem" | "frontend" | "backend" | "dados" | "devops" | "identidade";

export type Perfil = {
  nome: string;
  email: string;
  github: string;
  linkedin: string;
  /** PDF em public/, um por idioma (ex.: { pt: "/curriculo.pdf", en: "/resume.pdf" }). Vazio = sem botão. */
  curriculo: Text;
  cargo: Text;
  chamada: Text;
  local: Text;
  /** linhas do quadro "ficha do jogador" */
  ficha: { rotulo: Text; valor: Text }[];
};

export type Etapa = {
  titulo: Text;
  lugar?: Text;
  periodo?: Text;
  descricao?: Text;
};

export type Skill = {
  nome: string;
  categoria: Categoria;
  /** um nome da lista em src/lib/icons.ts; sem ícone aparecem as iniciais */
  icone?: IconName;
  descricao: Text;
  mostrar?: boolean;
};

export type Projeto<SkillId extends string = string> = {
  /** vira o endereço da página: /projects/<id>/ */
  id: string;
  nome: string;
  /** true = "Boss fights" (principais); false = "Run & gun" (menores) */
  destaque?: boolean;
  mostrar?: boolean;
  resumo: Text;
  descricao: Text[];
  pontos?: Text[];
  skills: SkillId[];
  github?: string;
  demo?: string;
  /** imagem em public/ (ex.: "/covers/meu-projeto.webp"). Sem imagem vira um cartaz. */
  capa?: string;
};
