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
  const index = PROJECTS.findIndex((project) => project.id === slug);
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
            <h1 className="section-title">{project.nome}</h1>
            <p className="project-tagline">{t(project.resumo)}</p>
            <div className="flex flex-wrap gap-3 mt-5">
              {project.demo && (
                <a className="btn btn-red" href={project.demo} target="_blank" rel="noreferrer">
                  {t(UI.demo)}
                </a>
              )}
              {project.github && (
                <a className="btn btn-dark" href={project.github} target="_blank" rel="noreferrer">
                  {t(UI.code)}
                </a>
              )}
            </div>
          </div>
          <div className="project-dancer">
            <Sprite name={index % 2 === 0 ? "dance1" : "dance2"} fps={index % 2 === 0 ? 10 : 15} className="h-full" />
          </div>
        </div>

        {project.capa && (
          <div className="project-cover paper">
            <img src={project.capa} alt={project.nome} />
          </div>
        )}

        <section className="project-sheet paper">
          <h2>{t(UI.about)}</h2>
          {project.descricao.map((paragraph, i) => (
            <p key={i}>{t(paragraph)}</p>
          ))}

          {project.pontos && project.pontos.length > 0 && (
            <>
              <h2>{t(UI.highlights)}</h2>
              <ul className="highlights">
                {project.pontos.map((item, i) => (
                  <li key={i}>{t(item)}</li>
                ))}
              </ul>
            </>
          )}

          <h2>{t(UI.skills)}</h2>
          <ul className="skill-grid">
            {project.skills.map((id) => (
              <li key={id}>
                <span className="skill-static">
                  <SkillIcon id={id} />
                  <span>{SKILLS[id].nome}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>

        <nav className="project-pager">
          <Link href={`/projects/${previous.id}/`} onClick={iris(`/projects/${previous.id}/`)}>
            <small>◀ {t(UI.previous)}</small>
            {previous.nome}
          </Link>
          <Link href={`/projects/${next.id}/`} onClick={iris(`/projects/${next.id}/`)}>
            <small>{t(UI.next)} ▶</small>
            {next.nome}
          </Link>
        </nav>
      </article>
    </main>
  );
}
