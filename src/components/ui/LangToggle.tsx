"use client";

import { setLang, useLang, type Lang } from "@/lib/i18n";

export default function LangToggle({ className = "" }: { className?: string }) {
  const { lang } = useLang();

  return (
    <div className={`lang-toggle ${className}`} role="group" aria-label="Idioma / Language">
      {(["pt", "en"] as Lang[]).map((option) => (
        <button key={option} type="button" aria-pressed={lang === option} onClick={() => setLang(option)}>
          {option.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
