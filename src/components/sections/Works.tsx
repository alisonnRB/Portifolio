"use client";

import Link from "next/link";
import { useState, type MouseEvent } from "react";
import Sprite from "@/components/ui/Sprite";
import { useIrisNavigate } from "@/components/ui/Transition";
import { PROJECTS, type Project } from "@/lib/data/projects";
import { SKILLS } from "@/lib/data/skills";
import { useReducedMotion } from "@/lib/hooks";
import { useLang } from "@/lib/i18n";

const UI = {
  title: { pt: "MEUS PROJETOS", en: "MY WORKS" },
  boss: { pt: "BOSS FIGHTS", en: "BOSS FIGHTS" },
  bossHint: { pt: "Projetos principais", en: "Main projects" },
  side: { pt: "RUN & GUN", en: "RUN & GUN" },
  sideHint: { pt: "Sites e experimentos", en: "Sites and experiments" },
  project: { pt: "PROJETO", en: "PROJECT" },
  description: { pt: "DESCRIÇÃO", en: "DESCRIPTION" },
};

function Card({ project, index }: { project: Project; index: number }) {
  const { t } = useLang();
  const go = useIrisNavigate();
  const reduced = useReducedMotion();
  const [selected, setSelected] = useState(false);
  const player = (index % 2) + 1;
  const href = `/projects/${project.slug}/`;

  const select = (event: MouseEvent) => {
    // Ctrl/Cmd+clique continua abrindo em nova aba.
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    if (reduced) go(href);
    else setSelected(true);
  };

  return (
    <li>
      <Link href={href} onClick={select} className={`card card-p${player} ${selected ? "is-selected" : ""}`}>
        <span className={`card-thumb ${project.cover ? "" : `card-poster poster-p${player}`}`}>
          {project.cover ? <img src={project.cover} alt="" loading="lazy" /> : <b>{project.name}</b>}
        </span>

        <span className="card-name">
          <small>{t(UI.project)}</small>
          <strong>{project.name}</strong>
        </span>

        <span className="card-desc">
          <small>{t(UI.description)}</small>
          <span>{t(project.tagline)}</span>
          <span className="card-chips">
            {project.skills.slice(0, 4).map((id) => (
              <i key={id}>{SKILLS[id].name}</i>
            ))}
          </span>
        </span>

        <span className="card-cup">
          {selected ? (
            <Sprite
              name={player === 1 ? "select1" : "select2"}
              fps={16}
              loop={false}
              onDone={() => {
                go(href);
                setSelected(false);
              }}
              className="w-full"
            />
          ) : (
            <>
              <img src={`/img/cup${player}-off.webp`} alt="" className="cup-off" />
              <img src={`/img/cup${player}-on.webp`} alt="" className="cup-on" />
            </>
          )}
        </span>
      </Link>
    </li>
  );
}

export default function Works() {
  const { t } = useLang();
  const groups = [
    { tier: "boss" as const, title: UI.boss, hint: UI.bossHint },
    { tier: "side" as const, title: UI.side, hint: UI.sideHint },
  ];

  return (
    <section id="works" className="works snap-start">
      <div className="container-wide">
        <h2 className="section-title reveal">{t(UI.title)}</h2>
        {groups.map((group) => (
          <div key={group.tier} className="mt-10">
            <h3 className="group-title">
              {t(group.title)} <span>{t(group.hint)}</span>
            </h3>
            <ul className="flex flex-col gap-4">
              {PROJECTS.filter((project) => project.tier === group.tier).map((project, index) => (
                <Card key={project.slug} project={project} index={index} />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
