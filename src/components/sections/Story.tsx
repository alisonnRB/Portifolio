"use client";

import { useEffect, useRef, useState, type TouchEvent } from "react";
import Parallax from "@/components/ui/Parallax";
import { HildaDirector, type Form } from "@/lib/hildaDirector";
import { useReducedMotion, useVisible } from "@/lib/hooks";
import { useLang, type Text } from "@/lib/i18n";

type Chapter = { form: Form; title: Text; text: Text };

const CHAPTERS: Chapter[] = [
  {
    form: "none",
    title: { pt: "QUEM SOU EU?", en: "WHO AM I?" },
    text: { pt: "Continue rolando para descobrir.", en: "Keep scrolling to find out." },
  },
  {
    form: "idle",
    title: { pt: "UM DEV BACKEND", en: "A BACKEND DEV" },
    text: {
      pt: "Sou o Álison, desenvolvedor backend Python, técnico em informática e estudante de Análise e Desenvolvimento de Sistemas no IFRS. Gosto de resolver problemas difíceis com código limpo e bem testado.",
      en: "I'm Álison, a Python backend developer, IT technician and Systems Analysis and Development student at IFRS. I like solving hard problems with clean, well-tested code.",
    },
  },
  {
    form: "gemini",
    title: { pt: "MOVIDO A CAFÉ", en: "FUELED BY COFFEE" },
    text: {
      pt: "Café e criatividade: experiências divertidas e bem acabadas. Como num bom jogo, cada pixel e cada linha de código têm um propósito, e um pouco de magia.",
      en: "Coffee and creativity: playful yet polished experiences. Just like in a good game, every pixel and line of code has a purpose, and a bit of magic.",
    },
  },
  {
    form: "moon",
    title: { pt: "O QUE ANDO FAZENDO?", en: "WHAT AM I UP TO?" },
    text: {
      pt: "No GT-BAITA, construo a CAFe 2.0 com OpenID Federation e contribuo com o SDK de identidade do governo italiano. Nas horas vagas, faço produtos completos com React, Next.js e Laravel.",
      en: "At GT-BAITA I build CAFe 2.0 with OpenID Federation and contribute to the Italian government's identity SDK. In my spare time I ship full products with React, Next.js and Laravel.",
    },
  },
  {
    form: "die",
    title: { pt: "K.O.! E AGORA?", en: "K.O.! WHAT NOW?" },
    text: {
      pt: "Precisa de alguém para construir um produto do banco de dados à animação? Veja as fases que já venci.",
      en: "Need someone to build a product from the database to the animation? Take a look at the levels I've already beaten.",
    },
  },
];

/** Deslocamento horizontal mínimo (px) para o dedo trocar de capítulo. */
const SWIPE_DISTANCE = 45;

const UI = {
  start: { pt: "COMEÇAR", en: "START" },
  skip: { pt: "Pular história", en: "Skip story" },
  profile: { pt: "VER MINHA FICHA", en: "SEE MY FILE" },
  chapter: { pt: "Capítulo", en: "Chapter" },
};

export default function Story() {
  const { t } = useLang();
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const director = useRef<HildaDirector | null>(null);
  const markers = useRef<(HTMLDivElement | null)[]>([]);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const [state, setState] = useState<{ current: number; previous: number | null }>({ current: 0, previous: null });
  // Margem negativa: os sprites da Hilda só são baixados quando a pessoa rola até a história.
  const near = useVisible(sectionRef, "-10% 0px");
  const visible = useVisible(sectionRef, "-25% 0px");
  // só vale a pena liberar a memória quando a história ficou bem para trás
  const around = useVisible(sectionRef, "180% 0px");
  const reduced = useReducedMotion();
  const { current, previous } = state;
  const chapter = CHAPTERS[current];

  useEffect(() => {
    if (!canvasRef.current) return;
    const instance = new HildaDirector(canvasRef.current);
    director.current = instance;
    return () => instance.destroy();
  }, []);

  useEffect(() => {
    director.current?.setReducedMotion(reduced);
    if (near) director.current?.start();
    else director.current?.stop();
  }, [near, reduced]);

  useEffect(() => {
    if (!around) director.current?.release();
  }, [around]);

  useEffect(() => {
    // A coreografia só começa quando a seção está de fato na tela.
    // A pequena espera ignora capítulos que só passaram pela tela.
    if (!visible) return;
    const timer = setTimeout(() => director.current?.goto(chapter.form), 220);
    return () => clearTimeout(timer);
  }, [visible, chapter.form]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const index = Number((entry.target as HTMLElement).dataset.chapter);
          setState((old) => (old.current === index ? old : { current: index, previous: old.current }));
        }
      },
      // Vale o capítulo que cruza o meio da tela.
      { rootMargin: "-50% 0px -50% 0px" },
    );
    markers.current.forEach((marker) => marker && observer.observe(marker));
    return () => observer.disconnect();
  }, []);

  const goTo = (index: number) => markers.current[index]?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });

  // No toque, arrastar para os lados também passa a história: esquerda avança, direita volta.
  const onTouchStart = ({ touches }: TouchEvent) => {
    // dois dedos é zoom, não swipe
    swipe.current = touches.length === 1 ? { x: touches[0].clientX, y: touches[0].clientY } : null;
  };

  const onTouchEnd = ({ changedTouches }: TouchEvent) => {
    const from = swipe.current;
    swipe.current = null;
    if (!from) return;
    const dx = changedTouches[0].clientX - from.x;
    const dy = changedTouches[0].clientY - from.y;
    if (Math.abs(dx) < SWIPE_DISTANCE || Math.abs(dx) < Math.abs(dy) * 1.3) return;
    const next = current - Math.sign(dx);
    if (next >= 0 && next < CHAPTERS.length) goTo(next);
  };

  const panel = (index: number, leaving: boolean) => {
    const item = CHAPTERS[index];
    return (
      <div
        key={`${index}-${leaving}`}
        className={`story-panel ${leaving ? "story-out" : "story-in"}`}
        aria-hidden={leaving || undefined}
        inert={leaving}
        onAnimationEnd={(event) => {
          if (leaving && event.target === event.currentTarget) setState((old) => ({ ...old, previous: null }));
        }}
      >
        <h2 className="story-title">{t(item.title)}</h2>
        <p className="story-text">{t(item.text)}</p>
        {index === 0 && (
          <button type="button" className="btn btn-green" onClick={() => goTo(1)}>
            {t(UI.start)}
          </button>
        )}
        {index === CHAPTERS.length - 1 && (
          <a className="btn btn-red" href="#profile">
            {t(UI.profile)}
          </a>
        )}
      </div>
    );
  };

  return (
    <section ref={sectionRef} id="about" className="relative" style={{ height: `${CHAPTERS.length * 100}svh` }}>
      {CHAPTERS.map((_, index) => (
        <div
          key={index}
          ref={(element) => {
            markers.current[index] = element;
          }}
          data-chapter={index}
          className="absolute inset-x-0 h-[100svh] snap-start pointer-events-none"
          style={{ top: `${index * 100}svh` }}
        />
      ))}

      <div
        className="sticky top-0 h-[100svh] overflow-hidden story-sky"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        onTouchCancel={() => (swipe.current = null)}
      >
        <Parallax image="hilda-1" ratio={2.054} height="100svh" bottom="-6svh" duration={150} offset={25} z={1} />
        <Parallax image="hilda-2" ratio={9.83} height="30svh" duration={90} z={2} />
        <Parallax image="hilda-3" ratio={24.12} height="17svh" duration={70} z={3} />
        <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 z-10 h-full w-full" />
        <Parallax image="hilda-4" ratio={10.89} height="30svh" bottom="-8svh" duration={28} z={11} />

        <div className="absolute inset-0 z-20" aria-live="polite">
          {previous !== null && panel(previous, true)}
          {panel(current, false)}
        </div>

        <div className="story-controls">
          <div className="story-dots">
            {CHAPTERS.map((item, index) => (
              <button
                key={index}
                type="button"
                onClick={() => goTo(index)}
                className={`story-dot ${index === current ? "is-active" : ""}`}
                aria-label={`${t(UI.chapter)} ${index + 1}: ${t(item.title)}`}
                aria-current={index === current ? "step" : undefined}
              />
            ))}
          </div>
          <a className="story-skip" href="#profile">
            {t(UI.skip)}
          </a>
        </div>
      </div>
    </section>
  );
}
