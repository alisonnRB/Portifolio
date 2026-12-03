"use client";

import { useEffect } from "react";
import { prefersReducedMotion } from "./hooks";

/** Duração do deslize entre duas cenas. */
const SLIDE_TIME = 420;
/** Intervalo mínimo entre duas cenas. */
const STEP_TIME = 450;
/** Roda girando sem parar: avança num ritmo um pouco mais calmo. */
const ROLLING_TIME = 650;
/** Silêncio na roda que já caracteriza um novo gesto. */
const GESTURE_GAP = 120;

/**
 * Rolagem "uma cena por gesto" do topo até o fim da história (mouse e teclado).
 * Distingue um gesto novo da inércia do trackpad, que só vai perdendo força.
 * Depois de `endSelector` a rolagem volta a ser a normal do navegador.
 */
export function usePager(sceneSelector: string, endSelector: string) {
  useEffect(() => {
    let lastWheel = 0;
    let lastSize = 0;
    let lastDirection = 0;
    let lastStep = -STEP_TIME;
    let frame = 0;
    let queued: ReturnType<typeof setTimeout> | undefined;

    const tops = () =>
      [...document.querySelectorAll<HTMLElement>(`${sceneSelector}, ${endSelector}`)].map((element) =>
        Math.round(element.getBoundingClientRect().top + window.scrollY),
      );

    const slideTo = (top: number) => {
      lastStep = performance.now();
      cancelAnimationFrame(frame);
      const from = window.scrollY;
      const duration = prefersReducedMotion() ? 1 : SLIDE_TIME;
      const start = lastStep;
      const move = (now: number) => {
        const p = Math.min(Math.max((now - start) / duration, 0), 1);
        // começa rápido e assenta suave: a resposta é imediata
        window.scrollTo({ top: from + (top - from) * (1 - (1 - p) ** 3), behavior: "instant" });
        if (p < 1) frame = requestAnimationFrame(move);
      };
      frame = requestAnimationFrame(move);
    };

    const step = (direction: number) => {
      const y = window.scrollY;
      const list = tops();
      const next = direction > 0 ? list.find((top) => top > y + 4) : list.findLast((top) => top < y - 4);
      if (next !== undefined) slideTo(next);
    };

    const zone = (direction: number) => {
      const end = Math.max(...tops());
      const y = window.scrollY;
      return { end, inside: y < end - 4 || (direction < 0 && y <= end + 4) };
    };

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
      const delta = event.deltaY * (event.deltaMode === 1 ? 40 : 1);
      const size = Math.abs(delta);
      const direction = Math.sign(delta);
      const now = performance.now();

      const paused = now - lastWheel > GESTURE_GAP || direction !== lastDirection;
      const pushedAgain = size > 20 && size > lastSize * 1.5;
      const wheelNotch = size >= 50 && size === lastSize; // roda de mouse girando sem parar
      lastWheel = now;
      lastSize = size;
      lastDirection = direction;

      const { end, inside } = zone(delta);
      if (!inside) {
        // vindo de baixo: para na fronteira em vez de atravessar a história inteira
        if (delta < 0 && window.scrollY + delta < end) {
          event.preventDefault();
          slideTo(end);
        }
        return;
      }

      event.preventDefault();
      if (size < 4 || !(paused || pushedAgain || wheelNotch)) return;

      const wait = lastStep + (paused || pushedAgain ? STEP_TIME : ROLLING_TIME) - now;
      if (wait <= 0) {
        clearTimeout(queued);
        step(direction);
      } else if (paused) {
        // um clique separado feito durante o deslize não se perde
        clearTimeout(queued);
        queued = setTimeout(() => step(direction), wait);
      }
    };

    const onKey = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      const space = event.key === " ";
      if (space && (event.target as HTMLElement).closest("button, a, input, textarea")) return;

      let direction: number;
      if (event.key === "ArrowDown" || event.key === "PageDown" || (space && !event.shiftKey)) direction = 1;
      else if (event.key === "ArrowUp" || event.key === "PageUp" || (space && event.shiftKey)) direction = -1;
      else return;

      if (!zone(direction).inside) return;
      event.preventDefault();
      if (performance.now() - lastStep >= STEP_TIME) step(direction);
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(queued);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
    };
  }, [sceneSelector, endSelector]);
}
