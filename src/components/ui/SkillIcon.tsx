import { SKILLS, type Skill, type SkillId } from "@/lib/data/skills";

/** Ícone em "moeda" no mesmo traço retrô para todas as tecnologias. */
export default function SkillIcon({ id, className = "" }: { id: SkillId; className?: string }) {
  const skill: Skill = SKILLS[id];

  return (
    <span className={`coin coin-${skill.category} ${className}`} aria-hidden="true">
      <svg viewBox="0 0 24 24">
        {skill.icon ? (
          <path d={skill.icon} />
        ) : (
          <text x="12" y="17" textAnchor="middle" fontSize="13">
            {skill.short}
          </text>
        )}
      </svg>
    </span>
  );
}
