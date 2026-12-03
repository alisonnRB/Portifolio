import { drawFrame, fitCanvas, loadSheet, type Sheet } from "./engine";
import { SPRITES, type SpriteName } from "./sprites.generated";

export type Form = "none" | "idle" | "gemini" | "moon" | "die";

type Clip =
  | "hildaIdle"
  | "hildaIntro"
  | "hildaClose"
  | "hildaGemini"
  | "hildaTransform"
  | "hildaUntransform"
  | "hildaMoon"
  | "hildaDie"
  | "hildaPuff";

/** Onde fica o "centro" da Hilda dentro do frame original de cada folha, e sua escala. */
const PLACEMENT: Record<Clip, { x: number; y: number; scale: number }> = {
  hildaIdle: { x: 180, y: 197, scale: 1 },
  hildaIntro: { x: 181, y: 224, scale: 1 },
  hildaClose: { x: 697, y: 236, scale: 1 },
  hildaGemini: { x: 360, y: 359, scale: 0.78 },
  hildaTransform: { x: 429, y: 437, scale: 1 },
  hildaUntransform: { x: 429, y: 437, scale: 1 },
  hildaMoon: { x: 429, y: 437, scale: 1 },
  hildaDie: { x: 429, y: 437, scale: 1 },
  hildaPuff: { x: 348, y: 320, scale: 1.15 },
};

/** Distância (em unidades do desenho) entre a Hilda pequena e o centro nas folhas de transformação. */
const MORPH_OFFSET = 201;
/** Lado do "mundo" que precisa caber na área reservada para a personagem. */
const WORLD = 880;

type Bounds = { offLeft: number; offRight: number };

type Step = {
  clip: Clip;
  fps: number;
  /** segundos; sem valor = fica em loop até a próxima ordem */
  duration?: number;
  /** toca uma vez e para no último frame */
  once?: boolean;
  puff?: boolean;
  x?: (progress: number, bounds: Bounds) => number;
};

const easeOut = (p: number) => 1 - (1 - p) ** 3;
const easeIn = (p: number) => p ** 3;
const easeInOut = (p: number) => (p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2);
const seconds = (clip: SpriteName, fps: number) => SPRITES[clip].count / fps;

const SETTLED: Record<Exclude<Form, "none">, Step> = {
  idle: { clip: "hildaIdle", fps: 20 },
  gemini: { clip: "hildaGemini", fps: 11 },
  moon: { clip: "hildaMoon", fps: 16 },
  die: { clip: "hildaDie", fps: 12 },
};

/** Entra voando pela direita, rindo. */
const enter: Step = {
  clip: "hildaIntro",
  fps: 22,
  duration: 0.9,
  x: (p, { offRight }) => offRight * (1 - easeOut(p)),
};

/** Vira uma bola e dispara para a esquerda. */
const dashOut: Step = {
  clip: "hildaClose",
  fps: 30,
  duration: seconds("hildaClose", 30),
  once: true,
  x: (p, { offLeft }) => (p < 0.6 ? 0 : offLeft * easeIn((p - 0.6) / 0.4)),
};

const transform: Step = {
  clip: "hildaTransform",
  fps: 22,
  duration: seconds("hildaTransform", 22),
  once: true,
  x: (p) => -MORPH_OFFSET * (1 - easeInOut(p)),
};

const untransform: Step = {
  clip: "hildaUntransform",
  fps: 28,
  duration: seconds("hildaUntransform", 28),
  once: true,
  x: (p) => -MORPH_OFFSET * easeInOut(p),
};

const isMoon = (form: Form) => form === "moon" || form === "die";

/** Monta a coreografia para sair da forma atual e chegar na desejada. */
function choreography(from: Form, to: Form): Step[] {
  if (to === "none") {
    return isMoon(from) ? [{ ...SETTLED.idle, duration: 0.05, puff: true }, dashOut] : [dashOut];
  }
  const settle: Step = { ...SETTLED[to], puff: true };

  if (from === "none") {
    return to === "idle" ? [enter, SETTLED.idle] : [enter, settle];
  }
  if (isMoon(from)) {
    return isMoon(to) ? [settle] : [untransform, settle];
  }
  if (to === "die") return [settle];

  const leave: Step[] = from === "gemini" ? [{ ...dashOut, puff: true }] : [dashOut];
  if (to === "moon") return [...leave, enter, { ...transform, puff: true }, SETTLED.moon];
  return [...leave, enter, settle];
}

export class HildaDirector {
  private ctx: CanvasRenderingContext2D | null;
  private sheets = new Map<Clip, Sheet>();
  private queue: Step[] = [];
  private step: Step | null = null;
  private stepTime = 0;
  private puffTime: number | null = null;
  private clock = 0;
  private last: number | null = null;
  private raf = 0;
  private form: Form = "none";
  private running = false;
  private reduced = false;
  private resize: ResizeObserver;

  constructor(private canvas: HTMLCanvasElement) {
    this.ctx = canvas.getContext("2d");
    this.resize = new ResizeObserver(() => this.draw());
    this.resize.observe(canvas);
  }

  private preload() {
    (Object.keys(PLACEMENT) as Clip[]).forEach((clip) => {
      if (this.sheets.has(clip)) return;
      loadSheet(clip).then((sheet) => {
        this.sheets.set(clip, sheet);
        this.draw();
      });
    });
  }

  setReducedMotion(reduced: boolean) {
    this.reduced = reduced;
  }

  goto(form: Form) {
    if (form === this.form) return;
    const from = this.form;
    this.form = form;

    if (this.reduced) {
      this.queue = [];
      this.step = form === "none" ? null : SETTLED[form];
      this.stepTime = 0;
      this.puffTime = null;
      this.draw();
      return;
    }

    // Uma ordem nova interrompe a anterior: nada fica travado nem empilhado.
    this.queue = choreography(from, form);
    this.next();
    this.draw();
  }

  start() {
    this.preload();
    if (this.running) return;
    this.running = true;
    this.last = null;
    this.raf = requestAnimationFrame(this.tick);
  }

  stop() {
    this.running = false;
    cancelAnimationFrame(this.raf);
  }

  destroy() {
    this.stop();
    this.resize.disconnect();
  }

  private next() {
    this.step = this.queue.shift() ?? null;
    this.stepTime = 0;
    if (this.step?.puff) this.puffTime = 0;
  }

  private tick = (now: number) => {
    if (!this.running) return;
    const delta = this.last === null ? 0 : Math.min((now - this.last) / 1000, 0.05);
    this.last = now;

    if (!this.reduced && this.step && this.sheets.has(this.step.clip)) {
      this.clock += delta;
      this.stepTime += delta;
      if (this.puffTime !== null) this.puffTime += delta;
      if (this.step.duration !== undefined && this.stepTime >= this.step.duration) this.next();
      this.draw();
    }

    this.raf = requestAnimationFrame(this.tick);
  };

  private draw() {
    const { ctx, canvas, step } = this;
    if (!ctx) return;
    fitCanvas(canvas, 1.5);
    const { width, height } = canvas;
    ctx.clearRect(0, 0, width, height);
    if (!step) return;

    const portrait = height > width;
    const unit = portrait
      ? Math.min(width / WORLD, (height * 0.48) / WORLD)
      : Math.min((height * 0.9) / WORLD, (width * 0.5) / WORLD);
    const anchorX = width * (portrait ? 0.52 : 0.73);
    const anchorY = height * (portrait ? 0.68 : 0.52);
    const bounds = { offLeft: -anchorX / unit - 700, offRight: (width - anchorX) / unit + 450 };

    const progress = step.duration ? Math.min(this.stepTime / step.duration, 1) : 0;
    const offsetX = step.x?.(progress, bounds) ?? 0;
    // Flutuação suave a 60fps, independente do ritmo dos frames desenhados.
    const bob = this.reduced ? 0 : Math.sin(this.clock * 2.1) * 18;

    this.drawClip(step.clip, this.frameFor(step), anchorX + offsetX * unit, anchorY + bob * unit, unit);

    if (this.puffTime !== null) {
      const frame = Math.floor(this.puffTime * 24);
      if (frame < SPRITES.hildaPuff.count) this.drawClip("hildaPuff", frame, anchorX, anchorY, unit);
      else this.puffTime = null;
    }
  }

  private frameFor(step: Step) {
    const { count } = SPRITES[step.clip];
    const frame = Math.floor(this.stepTime * step.fps);
    return step.once ? Math.min(frame, count - 1) : frame % count;
  }

  private drawClip(clip: Clip, frame: number, x: number, y: number, unit: number) {
    const sheet = this.sheets.get(clip);
    if (!sheet || !this.ctx) return;
    const { crop } = SPRITES[clip];
    const place = PLACEMENT[clip];
    const k = unit * place.scale;
    drawFrame(this.ctx, sheet, frame, x + (crop.x - place.x) * k, y + (crop.y - place.y) * k, crop.w * k, crop.h * k);
  }
}
