"use client";

import { useState } from "react";
import Sprite from "@/components/ui/Sprite";
import { PROFILE } from "@/lib/data/profile";
import { useLang } from "@/lib/i18n";

const UI = {
  title: { pt: "VAMOS JOGAR NO MESMO TIME?", en: "WANT ME ON YOUR TEAM?" },
  text: {
    pt: "Tem uma vaga, um projeto ou só quer trocar uma ideia tomando um café? Me chama.",
    en: "Got an opening, a project or just want to chat over coffee? Reach out.",
  },
  mail: { pt: "ENVIAR E-MAIL", en: "SEND E-MAIL" },
  copy: { pt: "Copiar e-mail", en: "Copy e-mail" },
  copied: { pt: "Copiado!", en: "Copied!" },
  place: { pt: "Rio Grande do Sul, Brasil", en: "Rio Grande do Sul, Brazil" },
  top: { pt: "Voltar ao topo", en: "Back to top" },
  credits: {
    pt: "Homenagem de fã. Cuphead e sua arte pertencem ao Studio MDHR; projeto sem fins comerciais.",
    en: "Fan tribute. Cuphead and its artwork belong to Studio MDHR; non-commercial project.",
  },
};

export default function Contact() {
  const { t } = useLang();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // sem permissão de área de transferência: o endereço continua visível para copiar à mão
    }
  };

  return (
    <section id="contact" className="contact snap-start">
      <div className="sunburst" aria-hidden="true" />

      <div className="contact-card paper reveal">
        <h2>{t(UI.title)}</h2>
        <p>{t(UI.text)}</p>

        <div className="flex flex-wrap justify-center gap-3">
          <a className="btn btn-red" href={`mailto:${PROFILE.email}`}>
            {t(UI.mail)}
          </a>
          <a className="btn btn-green" href={PROFILE.linkedin} target="_blank" rel="noreferrer">
            LINKEDIN
          </a>
          <a className="btn btn-dark" href={PROFILE.github} target="_blank" rel="noreferrer">
            GITHUB
          </a>
        </div>

        <p className="contact-mail">
          <span>{PROFILE.email}</span>
          <button type="button" onClick={copy}>
            {copied ? t(UI.copied) : t(UI.copy)}
          </button>
        </p>
        <p className="contact-place">{t(UI.place)}</p>
      </div>

      <footer className="footer">
        <div className="footer-track" aria-hidden="true">
          <div className="footer-runner">
            <Sprite name="runner" fps={24} className="w-full" />
          </div>
        </div>
        <p>
          © {PROFILE.name} · {t(UI.credits)}
        </p>
        <a href="#home">{t(UI.top)} ▲</a>
      </footer>
    </section>
  );
}
