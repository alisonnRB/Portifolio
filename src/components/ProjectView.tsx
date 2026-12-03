"use client";

import Link from "next/link";
import { useEffect, type MouseEvent } from "react";
import LangToggle from "./ui/LangToggle";
import SkillIcon from "./ui/SkillIcon";
import Sprite from "./ui/Sprite";
import { useIrisNavigate } from "./ui/Transition";
import { PROJECTS } from "@/lib/data/projects";
import { SKILLS } from "@/lib/data/skills";
import { useLang } from "@/lib/i18n";

const UI = {
  back: { pt: "VOLTAR", en: "BACK" },
  about: { pt: "SOBRE O PROJETO", en: "ABOUT THE PROJECT" },
  highlights: { pt: "DESTAQUES", en: "HIGHLIGHTS" },
  skills: { pt: "SKILLS USADAS", en: "SKILLS USED" },
  code: { pt: "VER CÓDIGO", en: "VIEW CODE" },
  demo: { pt: "VER AO VIVO", en: "LIVE DEMO" },
  previous: { pt: "ANTERIOR", en: "PREVIOUS" },
  next: { pt: "PRÓXIMO", en: "NEXT" },
};

export default function ProjectView({ slug }: { slug: string }) {
  const { t } = useLang();
  const go = useIrisNavigate();
  const index = PROJECTS.findIndex((project) => project.slug === slug);
  const project = PROJECTS[index];
  const previous = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(index + 1) % PROJECTS.length];

  const iris = (href: string) => (event: MouseEvent) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    go(href);
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && go("/#works");
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  return (
    <main className="project-page">
      <header className="project-bar">
        <Link href="/#works" onClick={iris("/#works")} className="btn btn-green btn-small">
          ◀ {t(UI.back)}
        </Link>
        <LangToggle />
      </header>

      <article className="project-body">
        <div className="project-hero">
          <div>
            <h1 className="section-title">{project.name}</h1>
            <p className="project-tagline">{t(project.tagline)}</p>
            <div className="flex flex-wrap gap-3 mt-5">
              {project.demo && (
                <a className="btn btn-red" href={project.demo} target="_blank" rel="noreferrer">
                  {t(UI.demo)}
                </a>
              )}
              <a className="btn btn-dark" href={project.github} target="_blank" rel="noreferrer">
                {t(UI.code)}
              </a>
            </div>
          </div>
          <div className="project-dancer">
            <Sprite name={index % 2 === 0 ? "dance1" : "dance2"} fps={index % 2 === 0 ? 12 : 22} className="h-full" />
          </div>
        </div>

        {project.cover && (
          <div className="project-cover paper">
            <img src={project.cover} alt={project.name} />
          </div>
        )}

        <section className="project-sheet paper">
          <h2>{t(UI.about)}</h2>
          {project.description.map((paragraph) => (
            <p key={paragraph.pt}>{t(paragraph)}</p>
          ))}

          <h2>{t(UI.highlights)}</h2>
          <ul className="highlights">
            {project.highlights.map((item) => (
              <li key={item.pt}>{t(item)}</li>
            ))}
          </ul>

          <h2>{t(UI.skills)}</h2>
          <ul className="skill-grid">
            {project.skills.map((id) => (
              <li key={id}>
                <span className="skill-static">
                  <SkillIcon id={id} />
                  <span>{SKILLS[id].name}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>

        <nav className="project-pager">
          <Link href={`/projects/${previous.slug}/`} onClick={iris(`/projects/${previous.slug}/`)}>
            <small>◀ {t(UI.previous)}</small>
            {previous.name}
          </Link>
          <Link href={`/projects/${next.slug}/`} onClick={iris(`/projects/${next.slug}/`)}>
            <small>{t(UI.next)} ▶</small>
            {next.name}
          </Link>
        </nav>
      </article>
    </main>
  );
}
