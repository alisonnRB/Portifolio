"use client";

import { useRef, type CSSProperties } from "react";
import CountUp from "@/components/ui/CountUp";
import Ribbon from "@/components/ui/Ribbon";
import SkillIcon from "@/components/ui/SkillIcon";
import Sprite from "@/components/ui/Sprite";
import { PROJECTS } from "@/lib/data/projects";
import { EQUIPPED, SKILLS, VISIBLE_SKILLS } from "@/lib/data/skills";
import { useSeen, useVisible } from "@/lib/hooks";
import { useLang } from "@/lib/i18n";
import { jornada, perfil } from "../../../portfolio.config";
import "./ribbon.css";
import "./profile.css";

const UI = {
  title: { pt: "FICHA DO JOGADOR", en: "PLAYER FILE" },
  player: { pt: "JOGADOR 1", en: "PLAYER 1" },
  weapons: { pt: "Armas principais", en: "Main weapons" },
  journey: { pt: "MAPA DA JORNADA", en: "JOURNEY MAP" },
  here: { pt: "VOCÊ ESTÁ AQUI", en: "YOU ARE HERE" },
  works: { pt: "VER PROJETOS", en: "SEE MY WORK" },
  resume: { pt: "BAIXAR CURRÍCULO", en: "DOWNLOAD RESUME" },
  mail: { pt: "FALAR COMIGO", en: "GET IN TOUCH" },
  projects: { pt: "Projetos", en: "Projects" },
  skills: { pt: "Skills", en: "Skills" },
  demos: { pt: "Demos no ar", en: "Live demos" },
};

const delay = (index: number) => ({ "--i": index }) as CSSProperties;

export default function Profile() {
  const { t } = useLang();
  const ref = useRef<HTMLElement>(null);
  const seen = useSeen(ref);
  const live = useVisible(ref);

  // Só números que saem direto do portfolio.config.ts.
  const stats = [
    { label: UI.projects, value: PROJECTS.length },
    { label: UI.skills, value: VISIBLE_SKILLS.length },
    { label: UI.demos, value: PROJECTS.filter((project) => project.demo).length },
  ].filter((stat) => stat.value > 0);

  return (
    <section
      ref={ref}
      id="profile"
      className={`profile snap-start ${seen ? "is-seen" : ""} ${live ? "" : "is-paused"}`}
    >
      <div className="stage" aria-hidden="true">
        <div className="stage-rays" />
        <div className="spotlight spotlight-left" />
        <div className="spotlight spotlight-right" />
        <div className="curtain curtain-left" />
        <div className="curtain curtain-right" />
        <div className="valance" />
        <div className="stage-floor" />
        <div className="footlights">
          {Array.from({ length: 12 }, (_, i) => (
            <i key={i} style={delay(i)} />
          ))}
        </div>
      </div>

      <div className="profile-content">
        <Ribbon>{t(UI.title)}</Ribbon>

        <div className={`profile-layout ${jornada.length ? "" : "is-single"}`}>
          <div className="file">
            <div className="file-frame paper">
              <p className="file-tab">
                <span>{t(UI.player)}</span>
                <span aria-hidden="true">Nº 001</span>
              </p>

              <div className="file-head">
                <div className="medallion">
                  <div className="medallion-rays" aria-hidden="true" />
                  <Sprite name="dance1" fps={10} className="medallion-sprite" />
                </div>
                <div>
                  <h3>{perfil.nome}</h3>
                  <p className="file-role">{t(perfil.cargo)}</p>
                </div>
              </div>

              <dl className="file-rows">
                {perfil.ficha.map((row, index) => (
                  <div key={index} style={delay(index)}>
                    <dt>{t(row.rotulo)}</dt>
                    <dd>{t(row.valor)}</dd>
                  </div>
                ))}
              </dl>

              <ul className="stats">
                {stats.map((stat, index) => (
                  <li key={index} style={delay(index)}>
                    <b>
                      <CountUp value={stat.value} start={seen} />
                    </b>
                    <span>{t(stat.label)}</span>
                  </li>
                ))}
              </ul>

              <h4>{t(UI.weapons)}</h4>
              <ul className="hand">
                {EQUIPPED.map((id, index) => (
                  <li key={id} style={delay(index)}>
                    <SkillIcon id={id} />
                    <span>{SKILLS[id].nome}</span>
                  </li>
                ))}
              </ul>

              <div className="file-actions">
                {perfil.curriculo && (
                  <a className="btn btn-red btn-small" href={t(perfil.curriculo)} download>
                    {t(UI.resume)}
                  </a>
                )}
                <a className={`btn btn-small ${perfil.curriculo ? "btn-dark" : "btn-red"}`} href="#works">
                  {t(UI.works)}
                </a>
                <a className="btn btn-green btn-small" href={`mailto:${perfil.email}`}>
                  {t(UI.mail)}
                </a>
              </div>
            </div>
          </div>

          {jornada.length > 0 && (
            <div className="trail-map paper">
              <div className="compass" aria-hidden="true">
                <i />
              </div>
              <h3 className="trail-title">{t(UI.journey)}</h3>
              <ol className="trail">
                {jornada.map((step, index) => (
                  <li key={index} style={delay(index)}>
                    <span className="trail-node" aria-hidden="true">
                      {jornada.length - index}
                    </span>
                    <div className="trail-card">
                      {step.periodo && <small>{t(step.periodo)}</small>}
                      <h4>{t(step.titulo)}</h4>
                      {step.lugar && <b>{t(step.lugar)}</b>}
                      {step.descricao && <p>{t(step.descricao)}</p>}
                    </div>
                    {index === 0 && (
                      <div className="here">
                        <span>{t(UI.here)}</span>
                        <Sprite name="runner" fps={20} className="here-runner" />
                      </div>
                    )}
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
