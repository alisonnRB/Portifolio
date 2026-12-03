"use client";

import { useEffect, useSyncExternalStore } from "react";

export type Lang = "pt" | "en";
/** Uma string vale para os dois idiomas. */
export type Text = string | { pt: string; en: string };

const KEY = "lang";
const listeners = new Set<() => void>();
let chosen: Lang | null = null;

const isLang = (value: unknown): value is Lang => value === "pt" || value === "en";

function readStored() {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

/** Ordem: escolha nesta visita, ?lang= no link, escolha salva, idioma do navegador. */
function getLang(): Lang {
  if (chosen) return chosen;
  const fromUrl = new URLSearchParams(window.location.search).get("lang");
  if (isLang(fromUrl)) return (chosen = fromUrl);
  const stored = readStored();
  if (isLang(stored)) return stored;
  return navigator.language.toLowerCase().startsWith("pt") ? "pt" : "en";
}

export function setLang(lang: Lang) {
  chosen = lang;
  try {
    localStorage.setItem(KEY, lang);
  } catch {
    // navegação privada: vale só para esta visita
  }
  listeners.forEach((notify) => notify());
}

const subscribe = (notify: () => void) => {
  listeners.add(notify);
  return () => {
    listeners.delete(notify);
  };
};

export function useLang() {
  const lang = useSyncExternalStore(subscribe, getLang, () => "pt" as Lang);

  useEffect(() => {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  }, [lang]);

  return { lang, t: (text: Text) => (typeof text === "string" ? text : text[lang]) };
}
