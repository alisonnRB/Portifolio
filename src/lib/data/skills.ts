import { equipadas, skills, type SkillId } from "../../../portfolio.config";
import { ICONS } from "../icons";
import type { Text } from "../i18n";
import type { Categoria, Skill as SkillConfig } from "../types";

export type { SkillId };

export const CATEGORIES: Record<Categoria, Text> = {
  linguagem: { pt: "Linguagens", en: "Languages" },
  frontend: "Front-end",
  backend: "Back-end",
  dados: { pt: "Banco de dados", en: "Databases" },
  devops: { pt: "DevOps & Ferramentas", en: "DevOps & Tooling" },
  identidade: { pt: "Identidade & Auth", en: "Identity & Auth" },
};

export type Skill = SkillConfig & { path?: string; short: string };

/** Todas as skills (inclusive ocultas, que ainda podem ser citadas por um projeto). */
export const SKILLS = Object.fromEntries(
  Object.entries(skills as Record<string, SkillConfig>).map(([id, skill]) => [
    id,
    {
      ...skill,
      path: skill.icone ? ICONS[skill.icone].path : undefined,
      short: skill.nome.slice(0, 2).toUpperCase(),
    },
  ]),
) as Record<SkillId, Skill>;

export const VISIBLE_SKILLS = (Object.keys(SKILLS) as SkillId[]).filter((id) => SKILLS[id].mostrar !== false);

/** O cartão tem quatro encaixes. */
export const EQUIPPED = equipadas.filter((id) => SKILLS[id].mostrar !== false).slice(0, 4);
