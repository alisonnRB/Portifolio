"use client";

import { useEffect, useRef, useState } from "react";
import LangToggle from "./LangToggle";
import { useLang } from "@/lib/i18n";

const LINKS = [
  { id: "home", label: { pt: "INÍCIO", en: "HOME" } },
  { id: "about", label: { pt: "HISTÓRIA", en: "STORY" } },
  { id: "profile", label: { pt: "FICHA", en: "PROFILE" } },
  { id: "works", label: { pt: "PROJETOS", en: "WORKS" } },
  { id: "skills", label: { pt: "SKILLS", en: "SKILLS" } },
  { id: "contact", label: { pt: "CONTATO", en: "CONTACT" } },
];

export default function Nav() {
  const { t } = useLang();
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const current = LINKS.find((link) => link.id === active) ?? LINKS[0];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: "-50% 0px -50% 0px" },
    );
    LINKS.forEach((link) => {
      const section = document.getElementById(link.id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  // menu do celular: fecha com Esc ou tocando fora
  useEffect(() => {
    if (!open) return;
    const close = (event: Event) => {
      const outside = event.type === "pointerdown" && !ref.current?.contains(event.target as Node);
      if (outside || (event as KeyboardEvent).key === "Escape") setOpen(false);
    };
    window.addEventListener("pointerdown", close);
    window.addEventListener("keydown", close);
    return () => {
      window.removeEventListener("pointerdown", close);
      window.removeEventListener("keydown", close);
    };
  }, [open]);

  return (
    <header ref={ref} className="nav">
      <a href="#home" className="nav-logo" aria-label={t({ pt: "Voltar ao topo", en: "Back to top" })}>
        ÁB
      </a>
      <button
        type="button"
        className="nav-menu"
        aria-expanded={open}
        aria-controls="nav-links"
        onClick={() => setOpen((value) => !value)}
      >
        <span aria-hidden="true">{open ? "✕" : "☰"}</span>
        {t(current.label)}
      </button>
      <nav id="nav-links" className={`nav-links ${open ? "is-open" : ""}`}>
        {LINKS.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            aria-current={active === link.id ? "true" : undefined}
            onClick={() => setOpen(false)}
          >
            {t(link.label)}
          </a>
        ))}
      </nav>
      <LangToggle />
    </header>
  );
}
