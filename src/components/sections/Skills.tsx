"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import Ribbon from "@/components/ui/Ribbon";
import SkillIcon from "@/components/ui/SkillIcon";
import Sprite from "@/components/ui/Sprite";
import { PROJECTS } from "@/lib/data/projects";
import { CATEGORIES, EQUIPPED, SKILLS, VISIBLE_SKILLS, type SkillId } from "@/lib/data/skills";
import { loadSheet } from "@/lib/engine";
import { useReducedMotion, useSeen, useVisible } from "@/lib/hooks";
import { useLang } from "@/lib/i18n";
import type { Categoria } from "@/lib/types";
import "./ribbon.css";
import "./skills.css";

const UI = {
  title: { pt: "MEU KIT DE SKILLS", en: "MY SKILLS KIT" },
  hint: { pt: "Bem-vindo à loja! Escolha um item da prateleira.", en: "Welcome to the shop! Pick an item off the shelf." },
  equipped: { pt: "Equipadas", en: "Equipped" },
  stamp: { pt: "EQUIPADA!", en: "EQUIPPED!" },
  usedIn: { pt: "Usada em", en: "Used in" },
};

/** Posição (%) das bolinhas desenhadas no equip card. */
const SLOTS = [12, 30.8, 49.6, 68.4];

const delay = (index: number) => ({ "--i": index }) as CSSProperties;

export default function Skills() {
  const { t } = useLang();
  const ref = useRef<HTMLElement>(null);
  const seen = useSeen(ref, 0.05);
  const live = useVisible(ref);
  const reduced = useReducedMotion();
  const [selected, setSelected] = useState<SkillId>(EQUIPPED[0] ?? VISIBLE_SKILLS[0]);
  // `picks` conta as escolhas: reinicia a fumaça e a virada do cartão a cada clique.
  const [picks, setPicks] = useState(0);
  const [puffing, setPuffing] = useState(false);

  useEffect(() => {
    if (seen) loadSheet("hildaPuff").catch(() => undefined);
  }, [seen]);

  const select = (id: SkillId) => {
    setSelected(id);
    setPicks((n) => n + 1);
    setPuffing(!reduced);
  };

  const skill = SKILLS[selected];
  const usedIn = PROJECTS.filter((project) => project.skills.includes(selected));
  const categories = (Object.keys(CATEGORIES) as Categoria[]).filter((category) =>
    VISIBLE_SKILLS.some((id) => SKILLS[id].categoria === category),
  );

  return (
    <section ref={ref} id="skills" className={`shop snap-start ${seen ? "is-seen" : ""} ${live ? "" : "is-paused"}`}>
      <div className="awning" aria-hidden="true" />
      <div className="lamp lamp-left" aria-hidden="true">
        <i />
      </div>
      <div className="lamp lamp-right" aria-hidden="true">
        <i />
      </div>

      <div className="shop-content">
        <Ribbon>{t(UI.title)}</Ribbon>
        <p className="shop-sign">{t(UI.hint)}</p>

        <div className="shop-layout">
          <div className="shop-side">
            <div className="equip">
              <div className="equip-rays" aria-hidden="true" />
              <div className="equip-card">
                <img src="/img/equip-card.webp" alt="" loading="lazy" />
                {EQUIPPED.map((id, index) => (
                  <button
                    key={id}
                    type="button"
                    className="equip-slot"
                    style={{ left: `${SLOTS[index]}%`, ...delay(index) }}
                    onClick={() => select(id)}
                    aria-label={`${t(UI.equipped)}: ${SKILLS[id].nome}`}
                    aria-pressed={selected === id}
                  >
                    <SkillIcon id={id} />
                  </button>
                ))}
              </div>
            </div>

            <div className={`item-card ${picks ? "is-floating" : ""}`} aria-live="polite">
              <div key={`${selected}-${picks}`} className="item-card-face paper">
                <div className="item-card-icon">
                  <SkillIcon id={selected} />
                </div>
                <div>
                  <h3>{skill.nome}</h3>
                  <p className="item-kind">{t(CATEGORIES[skill.categoria])}</p>
                </div>
                <p className="item-desc">{t(skill.descricao)}</p>
                {usedIn.length > 0 && (
                  <p className="item-used">
                    <b>{t(UI.usedIn)}:</b>
                    {usedIn.map((project) => (
                      <Link key={project.id} href={`/projects/${project.id}/`}>
                        {project.nome}
                      </Link>
                    ))}
                  </p>
                )}
                {EQUIPPED.includes(selected) && <span className="stamp">{t(UI.stamp)}</span>}
              </div>
            </div>
          </div>

          <div className="shelves">
            {categories.map((category) => (
              <div key={category} className="shelf">
                <h3 className="plate">{t(CATEGORIES[category])}</h3>
                <ul>
                  {VISIBLE_SKILLS.filter((id) => SKILLS[id].categoria === category).map((id, index) => (
                    <li key={id} style={delay(index)}>
                      <button type="button" className="item" onClick={() => select(id)} aria-pressed={selected === id}>
                        <span className="item-coin">
                          <SkillIcon id={id} />
                          {selected === id && puffing && (
                            <Sprite
                              key={picks}
                              name="hildaPuff"
                              fps={20}
                              loop={false}
                              onDone={() => setPuffing(false)}
                              className="item-puff"
                            />
                          )}
                        </span>
                        <span className="item-tag">{SKILLS[id].nome}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="shopkeeper" aria-hidden="true">
              <Sprite name="dance2" fps={15} className="shopkeeper-sprite" />
              <div className="counter" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
