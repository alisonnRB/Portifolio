import { SKILLS, type SkillId } from "@/lib/data/skills";

/** Ícone em "moeda" no mesmo traço retrô para todas as tecnologias. */
export default function SkillIcon({ id, className = "" }: { id: SkillId; className?: string }) {
  const skill = SKILLS[id];

  return (
    <span className={`coin coin-${skill.categoria} ${className}`} aria-hidden="true">
      <svg viewBox="0 0 24 24">
        {skill.path ? (
          <path d={skill.path} />
        ) : (
          <text x="12" y="17" textAnchor="middle" fontSize="13">
            {skill.short}
          </text>
        )}
      </svg>
    </span>
  );
}
