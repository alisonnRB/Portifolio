"use client";

import { useState } from "react";
import Parallax from "@/components/ui/Parallax";
import Sprite from "@/components/ui/Sprite";
import { releaseSheet } from "@/lib/engine";
import { useLang } from "@/lib/i18n";
import { perfil } from "../../../portfolio.config";

const UI = {
  welcome: { pt: "BEM-VINDO AO MEU", en: "WELCOME TO MY" },
  portfolio: { pt: "PORTFÓLIO!", en: "PORTFOLIO!" },
  works: { pt: "VER PROJETOS", en: "SEE MY WORK" },
  contact: { pt: "CONTATO", en: "CONTACT" },
  resume: { pt: "CURRÍCULO", en: "RESUME" },
  scroll: { pt: "Rolar para a história", en: "Scroll to the story" },
};

export default function Hero({ ready }: { ready: boolean }) {
  const { t } = useLang();
  const [dragon, setDragon] = useState<"dragonIntro" | "dragonIdle">("dragonIntro");

  return (
    <section id="home" className={`hero snap-start ${ready ? "is-ready" : ""}`}>
      <Parallax image="dragon-5" ratio={6.2} height="28svh" bottom="52svh" duration={150} z={1} />
      <Parallax image="dragon-5" ratio={6.2} height="22svh" bottom="30svh" duration={190} offset={70} z={1} />
      <Parallax image="dragon-4" ratio={7.26} height="26svh" bottom="3svh" duration={120} offset={30} z={2} />
      <Parallax image="dragon-3" ratio={8.54} height="24svh" bottom="2svh" duration={90} z={3} />

      <div className="hero-castle">
        <Sprite name="castle" fps={10} className="h-full" />
      </div>

      <div className="hero-dragon">
        <div className="float">
          <Sprite
            name={dragon}
            fps={dragon === "dragonIntro" ? 20 : 15}
            loop={dragon === "dragonIdle"}
            playing={ready}
            full
            onDone={() => {
              setDragon("dragonIdle");
              setTimeout(() => releaseSheet("dragonIntro"), 1000);
            }}
            className="w-full"
          />
        </div>
        <img src="/img/dragon-cover.webp" alt="" className="dragon-cloud dragon-cloud-back" />
        <img src="/img/dragon-cover.webp" alt="" className="dragon-cloud dragon-cloud-front" />
      </div>

      <Parallax image="dragon-2" ratio={9.07} height="17svh" bottom="-3svh" duration={55} reverse z={6} />
      <Parallax image="dragon-1" ratio={13.49} height="9svh" bottom="-1svh" duration={28} reverse z={7} />

      <div className="title-card" aria-hidden="true">
        <p className="title-card-small">{t(UI.welcome)}</p>
        <p className="title-card-big">{t(UI.portfolio)}</p>
      </div>

      <div className="hero-copy">
        <h1 className="hero-name">{perfil.nome}</h1>
        <p className="hero-role">{t(perfil.cargo)}</p>
        <p className="hero-tagline">{t(perfil.chamada)}</p>
        <div className="flex flex-wrap gap-3 mt-4 hero-actions">
          <a href="#works" className="btn btn-red">
            {t(UI.works)}
          </a>
          <a href="#contact" className="btn btn-green">
            {t(UI.contact)}
          </a>
          {perfil.curriculo && (
            <a href={t(perfil.curriculo)} download className="btn btn-dark">
              {t(UI.resume)}
            </a>
          )}
        </div>
      </div>

      <a href="#about" className="scroll-hint" aria-label={t(UI.scroll)}>
        <span aria-hidden="true">▼</span>
      </a>
    </section>
  );
}
