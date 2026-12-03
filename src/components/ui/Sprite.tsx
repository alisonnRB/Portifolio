"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { drawFrame, fitCanvas, frameAt, loadSheet, type Sheet } from "@/lib/engine";
import { useReducedMotion, useVisible } from "@/lib/hooks";
import { SPRITES, type SpriteName } from "@/lib/sprites.generated";

type Props = {
  name: SpriteName;
  fps: number;
  loop?: boolean;
  playing?: boolean;
  /** Mantém o enquadramento original (útil para trocar de clipe sem a figura pular). */
  full?: boolean;
  onDone?: () => void;
  className?: string;
  style?: CSSProperties;
};

/**
 * Animação frame a frame num canvas. Usa requestAnimationFrame com relógio próprio
 * (sem o desvio do setInterval) e para de desenhar quando sai da tela.
 * Defina só a largura OU a altura via CSS: a proporção vem da folha.
 */
export default function Sprite({ name, fps, loop = true, playing = true, full = false, onDone, className, style }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const doneRef = useRef(onDone);
  const visible = useVisible(canvasRef, "100px");
  const reduced = useReducedMotion();
  const meta = SPRITES[name];

  useEffect(() => {
    doneRef.current = onDone;
  }, [onDone]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !visible) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let cancelled = false;
    let sheet: Sheet | null = null;
    let frame = 0;
    let start: number | null = null;

    const draw = () => {
      if (!sheet) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (full) {
        const kx = canvas.width / meta.frameW;
        const ky = canvas.height / meta.frameH;
        drawFrame(ctx, sheet, frame, meta.crop.x * kx, meta.crop.y * ky, meta.crop.w * kx, meta.crop.h * ky);
      } else {
        drawFrame(ctx, sheet, frame, 0, 0, canvas.width, canvas.height);
      }
    };

    const tick = (now: number) => {
      start ??= now;
      const elapsed = frameAt((now - start) / 1000, fps);
      if (!loop && elapsed >= meta.count) {
        frame = meta.count - 1;
        draw();
        doneRef.current?.();
        return;
      }
      const next = elapsed % meta.count;
      if (next !== frame) {
        frame = next;
        draw();
      }
      raf = requestAnimationFrame(tick);
    };

    const resize = new ResizeObserver(() => {
      if (fitCanvas(canvas)) draw();
    });
    resize.observe(canvas);

    loadSheet(name).then((loaded) => {
      if (cancelled) return;
      sheet = loaded;
      fitCanvas(canvas);
      if (reduced && !loop) frame = meta.count - 1;
      draw();
      if (!playing) return;
      if (reduced) {
        if (!loop) doneRef.current?.();
        return;
      }
      raf = requestAnimationFrame(tick);
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      resize.disconnect();
    };
  }, [name, fps, loop, playing, full, visible, reduced, meta]);

  const ratio = full ? `${meta.frameW} / ${meta.frameH}` : `${meta.crop.w} / ${meta.crop.h}`;

  return <canvas ref={canvasRef} aria-hidden="true" className={className} style={{ aspectRatio: ratio, ...style }} />;
}
