// Regenera public/sprites, public/img, public/covers e o manifesto de sprites
// a partir dos originais em assets-source/. Uso: npm run assets
import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = fileURLToPath(new URL("..", import.meta.url));
const src = (p) => `${root}assets-source/${p}`;
const out = (p) => `${root}public/${p}`;

// Número de frames de cada folha horizontal original.
const SHEETS = {
  castle: ["castle", 179],
  runner: ["cuphead", 16],
  dragonIdle: ["dragon_idle", 16],
  dragonIntro: ["dragon_intro", 48],
  hildaClose: ["hilda_close", 27],
  hildaDie: ["hilda_die", 16],
  hildaPuff: ["hilda_explosion", 15],
  hildaGemini: ["hilda_gemini", 13],
  hildaIdle: ["hilda_idle", 21],
  hildaIntro: ["hilda_intro", 16],
  hildaMoon: ["hilda_lua_idle", 16],
  hildaTransform: ["hilda_transform", 33],
  hildaUntransform: ["hilda_Untransform", 33],
  dance1: ["player1_dancing", 14],
  dance2: ["player2_dancing", 28],
  select1: ["player1", 8],
  select2: ["player2", 8],
};

// Limite de área do atlas: acima disso celulares podem falhar ao decodificar.
const MAX_AREA = 16_000_000;
const MAX_WIDTH = 4096;
// Margem transparente entre células: evita que o frame vizinho "vaze" ao redimensionar.
const PAD = 2;
const SMALL = 0.55;

async function buildSheet(name, [file, count]) {
  const { data, info } = await sharp(src(`sprites/${file}_spriteSheet.png`), { limitInputPixels: false })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const step = info.width / count;
  const frameW = Math.floor(step);
  const frameH = info.height;

  // Caixa que envolve o desenho em todos os frames (recorta o vazio).
  let x0 = frameW, y0 = frameH, x1 = 0, y1 = 0;
  for (let i = 0; i < count; i++) {
    const left = Math.round(i * step);
    for (let y = 0; y < frameH; y++) {
      for (let x = 0; x < frameW; x++) {
        if (data[(y * info.width + left + x) * 4 + 3] > 12) {
          if (x < x0) x0 = x;
          if (x > x1) x1 = x;
          if (y < y0) y0 = y;
          if (y > y1) y1 = y;
        }
      }
    }
  }
  const crop = { x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1 };

  const variants = {};
  const fit = Math.min(1, Math.sqrt(MAX_AREA / (crop.w * crop.h * count * 1.08)));
  for (const [key, scale] of [["lg", fit], ["sm", fit * SMALL]]) {
    const w = Math.max(1, Math.round(crop.w * scale));
    const h = Math.max(1, Math.round(crop.h * scale));
    const cols = Math.min(count, Math.max(1, Math.floor(MAX_WIDTH / (w + PAD * 2))));
    const rows = Math.ceil(count / cols);
    const frames = [];
    for (let i = 0; i < count; i++) {
      const input = await sharp(data, { raw: info, limitInputPixels: false })
        .extract({ left: Math.round(i * step) + crop.x, top: crop.y, width: crop.w, height: crop.h })
        .resize(w, h, { fit: "fill" })
        .raw()
        .toBuffer();
      frames.push({ input, raw: { width: w, height: h, channels: 4 }, left: (i % cols) * (w + PAD * 2) + PAD, top: Math.floor(i / cols) * (h + PAD * 2) + PAD });
    }
    const url = `sprites/${name}-${key}.webp`;
    await sharp({
      create: { width: cols * (w + PAD * 2), height: rows * (h + PAD * 2), channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } },
      limitInputPixels: false,
    })
      .composite(frames)
      .webp({ quality: 82, alphaQuality: 90, effort: 5 })
      .toFile(out(url));
    variants[key] = { src: `/${url}`, w, h, cols, pad: PAD };
  }

  console.log(name, `${count} frames`, `${frameW}x${frameH}`, "→", `${crop.w}x${crop.h}`);
  return { count, frameW, frameH, crop, ...variants };
}

const IMAGES = [
  ["dragon-sky", 1698], ["dragon-1"], ["dragon-2"], ["dragon-3"], ["dragon-4"], ["dragon-5"],
  ["hilda-sky", 1533], ["hilda-1"], ["hilda-2"], ["hilda-3"], ["hilda-4"],
  ["equip-card"], ["cup1-on"], ["cup1-off"], ["cup2-on"], ["cup2-off"],
  ["paper"], ["texture-red"], ["texture-green"],
];

await mkdir(out("sprites"), { recursive: true });
await mkdir(out("img"), { recursive: true });
await mkdir(out("covers"), { recursive: true });

const manifest = {};
for (const [name, def] of Object.entries(SHEETS)) manifest[name] = await buildSheet(name, def);

for (const [name, width] of IMAGES) {
  await sharp(src(`backgrounds/${name}.png`))
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 84, alphaQuality: 90 })
    .toFile(out(`img/${name}.webp`));
}

// Mapas já desfocados: evita backdrop-filter, que é caro em celulares.
for (const name of ["map-works", "map-project"]) {
  await sharp(src(`backgrounds/${name}.png`)).blur(3).webp({ quality: 80 }).toFile(out(`img/${name}.webp`));
}

// Nuvem mais densa que a do cenário: esconde de fato a base cortada da cauda do dragão.
{
  const { data, info } = await sharp(src("backgrounds/dragon-4.png")).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let i = 3; i < data.length; i += 4) data[i] = Math.min(255, data[i] * 3);
  await sharp(data, { raw: info }).webp({ quality: 86, alphaQuality: 95 }).toFile(out("img/dragon-cover.webp"));
}

for (const name of ["modern-space", "catche-beer", "lumen", "work-coffee"]) {
  await sharp(src(`backgrounds/cover-${name}.png`)).resize(960, 540).webp({ quality: 80 }).toFile(out(`covers/${name}.webp`));
}

// Imagem de prévia usada ao compartilhar o link (LinkedIn, WhatsApp...).
const fontfile = `${root}src/app/fonts/LuckiestGuy-Regular.ttf`;
const label = (text, size, color) =>
  sharp({ text: { text: `<span foreground="${color}">${text}</span>`, fontfile, font: `Luckiest Guy ${size}`, rgba: true, dpi: 72 } })
    .png()
    .toBuffer();
const dragon = await sharp(out("sprites/dragonIdle-lg.webp"))
  .extract({ left: manifest.dragonIdle.lg.pad, top: manifest.dragonIdle.lg.pad, width: manifest.dragonIdle.lg.w, height: manifest.dragonIdle.lg.h })
  .resize({ height: 520 })
  .png()
  .toBuffer();
await sharp(src("backgrounds/dragon-sky.png"))
  .resize(1200, 630, { position: "top" })
  .composite([
    { input: dragon, left: 640, top: 90 },
    { input: await label("ÁLISON BATISTA", 78, "#262626"), left: 66, top: 236 },
    { input: await label("ÁLISON BATISTA", 78, "#ffffff"), left: 60, top: 230 },
    { input: await label("FULL STACK DEVELOPER", 38, "#262626"), left: 62, top: 340 },
  ])
  .jpeg({ quality: 86 })
  .toFile(out("og.jpg"));

await writeFile(
  `${root}src/lib/sprites.generated.ts`,
  `// Gerado por scripts/optimize-assets.mjs. Não editar à mão.\nexport const SPRITES = ${JSON.stringify(manifest, null, 2)} as const;\n\nexport type SpriteName = keyof typeof SPRITES;\n`,
);
console.log("ok");
