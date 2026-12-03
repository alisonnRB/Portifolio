import { SPRITES, type SpriteName } from "./sprites.generated";

export type Sheet = { frames: ImageBitmap[] };

const cache = new Map<SpriteName, Promise<Sheet>>();

/** Celulares usam o atlas menor: menos download e menos memória. */
const pickVariant = () => (Math.min(window.innerWidth, window.innerHeight) < 600 ? "sm" : "lg");

type SliceJob = { url: string; count: number; w: number; h: number; cols: number; pad: number };

/**
 * Baixa o atlas e separa cada frame num ImageBitmap já decodificado.
 * Precisa ser autossuficiente: o mesmo código roda dentro do worker.
 */
async function sliceAtlas({ url, count, w, h, cols, pad }: SliceJob) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(response.status + " " + url);
  const atlas = await createImageBitmap(await response.blob());
  const frames = [];
  for (let i = 0; i < count; i++) {
    const x = (i % cols) * (w + pad * 2) + pad;
    const y = Math.floor(i / cols) * (h + pad * 2) + pad;
    frames.push(await createImageBitmap(atlas, x, y, w, h));
  }
  atlas.close();
  return frames;
}

type Reply = { id: number; frames?: ImageBitmap[]; error?: string };

const jobs = new Map<number, { resolve: (frames: ImageBitmap[]) => void; reject: (error: Error) => void }>();
let worker: Worker | null | undefined;
let nextJob = 0;

/** Recortar centenas de frames na thread principal travava a rolagem; o worker faz isso à parte. */
function getWorker() {
  if (worker !== undefined) return worker;
  try {
    const code = `const slice = ${sliceAtlas.toString()};
      onmessage = async ({ data }) => {
        try {
          const frames = await slice(data.job);
          postMessage({ id: data.id, frames }, frames);
        } catch (error) {
          postMessage({ id: data.id, error: String(error) });
        }
      };`;
    worker = new Worker(URL.createObjectURL(new Blob([code], { type: "text/javascript" })));
    worker.onmessage = ({ data }: MessageEvent<Reply>) => {
      const job = jobs.get(data.id);
      jobs.delete(data.id);
      if (data.frames) job?.resolve(data.frames);
      else job?.reject(new Error(data.error));
    };
  } catch {
    worker = null;
  }
  return worker;
}

async function slice(name: SpriteName): Promise<Sheet> {
  const meta = SPRITES[name];
  const { src, w, h, cols, pad } = meta[pickVariant()];
  const job: SliceJob = { url: new URL(src, window.location.href).href, count: meta.count, w, h, cols, pad };
  const background = getWorker();
  if (background) {
    try {
      const frames = await new Promise<ImageBitmap[]>((resolve, reject) => {
        const id = nextJob++;
        jobs.set(id, { resolve, reject });
        background.postMessage({ id, job });
      });
      return { frames };
    } catch {
      // cai para a thread principal abaixo
    }
  }
  return { frames: await sliceAtlas(job) };
}

export function loadSheet(name: SpriteName): Promise<Sheet> {
  let pending = cache.get(name);
  if (!pending) {
    pending = slice(name);
    pending.catch(() => cache.delete(name));
    cache.set(name, pending);
  }
  return pending;
}

/** Libera a memória de uma animação que não vai tocar tão cedo. */
export function releaseSheet(name: SpriteName) {
  const pending = cache.get(name);
  cache.delete(name);
  pending?.then((sheet) => sheet.frames.forEach((frame) => frame.close())).catch(() => undefined);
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
  const bitmap = sheet.frames[frame];
  // largura 0 = bitmap já liberado
  if (bitmap?.width) ctx.drawImage(bitmap, x, y, width, height);
}

/** Índice do frame no instante dado; a folga evita que o ritmo oscile na borda entre dois refreshes. */
export const frameAt = (seconds: number, fps: number) => Math.floor((seconds + 0.004) * fps);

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
