"use client";

import { useEffect, useState } from "react";
import LangToggle from "./LangToggle";
import { useLang } from "@/lib/i18n";

const LINKS = [
  { id: "about", label: { pt: "SOBRE", en: "ABOUT" } },
  { id: "works", label: { pt: "PROJETOS", en: "WORKS" } },
  { id: "skills", label: { pt: "SKILLS", en: "SKILLS" } },
  { id: "contact", label: { pt: "CONTATO", en: "CONTACT" } },
];

export default function Nav() {
  const { t } = useLang();
  const [active, setActive] = useState("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: "-50% 0px -50% 0px" },
    );
    ["home", ...LINKS.map((link) => link.id)].forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header className="nav">
      <a href="#home" className="nav-logo" aria-label="Início / Home">
        ÁB
      </a>
      <nav className="nav-links">
        {LINKS.map((link) => (
          <a key={link.id} href={`#${link.id}`} aria-current={active === link.id ? "true" : undefined}>
            {t(link.label)}
          </a>
        ))}
      </nav>
      <LangToggle />
    </header>
  );
}
