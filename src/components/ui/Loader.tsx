"use client";

import { useEffect, useState } from "react";
import Sprite from "@/components/ui/Sprite";
import { loadSheet } from "@/lib/engine";
import { useLang } from "@/lib/i18n";

const FLAG = "booted";
/** Nunca segura o visitante por mais que isso, mesmo em conexão lenta. */
const MAX_WAIT = 5000;
let bootedNow = false;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

function alreadyBooted() {
  if (bootedNow) return true;
  try {
    return sessionStorage.getItem(FLAG) === "1";
  } catch {
    return false;
  }
}

export default function Loader({ onReady }: { onReady: () => void }) {
  const { t } = useLang();
  const [state, setState] = useState<"loading" | "leaving" | "gone">("loading");

  useEffect(() => {
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout>;
    const skip = alreadyBooted();
    const assets = Promise.all([loadSheet("castle"), loadSheet("dragonIntro"), loadSheet("dragonIdle")]);
    const gate = skip ? Promise.resolve() : Promise.race([Promise.all([assets, wait(900)]), wait(MAX_WAIT)]);

    gate
      .catch(() => undefined)
      .then(() => {
        if (cancelled) return;
        bootedNow = true;
        try {
          sessionStorage.setItem(FLAG, "1");
        } catch {
          // sem storage: o carregamento só aparece de novo na próxima visita
        }
        onReady();
        setState(skip ? "gone" : "leaving");
        timer = setTimeout(() => setState("gone"), 700);
      });

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [onReady]);

  if (state === "gone") return null;

  return (
    <div className={`loader ${state === "leaving" ? "is-leaving" : ""}`} role="status">
      <Sprite name="runner" fps={20} className="w-28" />
      <p>{t({ pt: "CARREGANDO...", en: "LOADING..." })}</p>
    </div>
  );
}
