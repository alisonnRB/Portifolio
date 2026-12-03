"use client";

import Link from "next/link";
import { useState } from "react";
import SkillIcon from "@/components/ui/SkillIcon";
import { PROJECTS } from "@/lib/data/projects";
import { CATEGORIES, EQUIPPED, SKILLS, type Category, type SkillId } from "@/lib/data/skills";
import { useLang } from "@/lib/i18n";

const UI = {
  title: { pt: "MEU KIT DE SKILLS", en: "MY SKILLS KIT" },
  hint: { pt: "Escolha uma habilidade para ver os detalhes.", en: "Pick a skill to see the details." },
  equipped: { pt: "Equipadas", en: "Equipped" },
  usedIn: { pt: "Usada em", en: "Used in" },
};

/** Posição (%) das bolinhas desenhadas no equip card. */
const SLOTS = [12, 30.8, 49.6, 68.4];
const IDS = Object.keys(SKILLS) as SkillId[];

export default function Skills() {
  const { t } = useLang();
  const [selected, setSelected] = useState<SkillId>("typescript");
  // No celular o detalhe só passa a flutuar depois que a pessoa escolhe algo.
  const [picked, setPicked] = useState(false);
  const select = (id: SkillId) => {
    setSelected(id);
    setPicked(true);
  };
  const skill = SKILLS[selected];
  const usedIn = PROJECTS.filter((project) => project.skills.includes(selected));

  return (
    <section id="skills" className="skills snap-start">
      <div className="container-wide">
        <h2 className="section-title reveal">{t(UI.title)}</h2>
        <p className="section-sub">{t(UI.hint)}</p>

        <div className="skills-layout">
          <div className="skills-side">
            <div className="equip-card">
              <img src="/img/equip-card.webp" alt="" loading="lazy" />
              {EQUIPPED.map((id, index) => (
                <button
                  key={id}
                  type="button"
                  className="equip-slot"
                  style={{ left: `${SLOTS[index]}%` }}
                  onClick={() => select(id)}
                  aria-label={`${t(UI.equipped)}: ${SKILLS[id].name}`}
                >
                  <SkillIcon id={id} />
                </button>
              ))}
            </div>

            <div className={`skill-detail paper ${picked ? "is-floating" : ""}`} aria-live="polite">
              <SkillIcon id={selected} className="w-14" />
              <div>
                <h3>{skill.name}</h3>
                <p className="skill-kind">{t(CATEGORIES[skill.category])}</p>
              </div>
              <p className="skill-desc">{t(skill.description)}</p>
              {usedIn.length > 0 && (
                <p className="skill-used">
                  <b>{t(UI.usedIn)}:</b>{" "}
                  {usedIn.map((project) => (
                    <Link key={project.slug} href={`/projects/${project.slug}/`}>
                      {project.name}
                    </Link>
                  ))}
                </p>
              )}
            </div>
          </div>

          <div className="skills-groups">
            {(Object.keys(CATEGORIES) as Category[]).map((category) => (
              <div key={category} className="reveal">
                <h3 className="group-title">{t(CATEGORIES[category])}</h3>
                <ul className="skill-grid">
                  {IDS.filter((id) => SKILLS[id].category === category).map((id) => (
                    <li key={id}>
                      <button type="button" onClick={() => select(id)} aria-pressed={selected === id}>
                        <SkillIcon id={id} />
                        <span>{SKILLS[id].name}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
