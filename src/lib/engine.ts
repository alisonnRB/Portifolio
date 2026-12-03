import { SPRITES, type SpriteName } from "./sprites.generated";

export type Sheet = {
  image: HTMLImageElement;
  w: number;
  h: number;
  cols: number;
  pad: number;
};

const cache = new Map<string, Promise<Sheet>>();

/** Celulares usam o atlas menor: menos download e menos memória. */
const pickVariant = () => (Math.min(window.innerWidth, window.innerHeight) < 600 ? "sm" : "lg");

export function loadSheet(name: SpriteName): Promise<Sheet> {
  const variant = SPRITES[name][pickVariant()];
  let pending = cache.get(variant.src);
  if (!pending) {
    const image = new Image();
    image.src = variant.src;
    pending = image
      .decode()
      .then(() => ({ image, w: variant.w, h: variant.h, cols: variant.cols, pad: variant.pad }));
    pending.catch(() => cache.delete(variant.src));
    cache.set(variant.src, pending);
  }
  return pending;
}

export function drawFrame(
  ctx: CanvasRenderingContext2D,
  sheet: Sheet,
  frame: number,
  x: number,
  y: number,
  width: number,
  height: number,
) {
  const cellW = sheet.w + sheet.pad * 2;
  const cellH = sheet.h + sheet.pad * 2;
  ctx.drawImage(
    sheet.image,
    (frame % sheet.cols) * cellW + sheet.pad,
    Math.floor(frame / sheet.cols) * cellH + sheet.pad,
    sheet.w,
    sheet.h,
    x,
    y,
    width,
    height,
  );
}

/** Ajusta a resolução interna do canvas ao tamanho na tela (nítido em telas retina). */
export function fitCanvas(canvas: HTMLCanvasElement, maxDpr = 2) {
  const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
  const width = Math.round(canvas.clientWidth * dpr);
  const height = Math.round(canvas.clientHeight * dpr);
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
    return true;
  }
  return false;
}
