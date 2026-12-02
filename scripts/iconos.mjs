/**
 * Genera src/app/apple-icon.png (180×180) y src/app/favicon.ico (16, 32 y 48 px) a partir de
 * src/app/icon.svg, para que los tres iconos sean siempre el mismo dibujo.
 *
 *   node scripts/iconos.mjs
 */
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import sharp from "sharp";

const app = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../src/app");
const svg = await readFile(path.join(app, "icon.svg"));
const png = (size) => sharp(svg, { density: 72 * (size / 64) * 4 }).resize(size, size).png().toBuffer();

// El icono de Apple no admite transparencia útil: el fondo redondeado lo pone iOS, así que va a sangre.
const appleSvg = Buffer.from(svg.toString().replace(/rx="16"/, 'rx="0"'));
await writeFile(
  path.join(app, "apple-icon.png"),
  await sharp(appleSvg, { density: 72 * (180 / 64) * 4 }).resize(180, 180).png().toBuffer(),
);

// ICO con PNG embebidos: cabecera de 6 bytes + 16 bytes por imagen + los PNG seguidos.
const sizes = [16, 32, 48];
const images = await Promise.all(sizes.map(png));
const header = Buffer.alloc(6 + 16 * sizes.length);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
sizes.forEach((size, i) => {
  const o = 6 + 16 * i;
  header.writeUInt8(size, o);
  header.writeUInt8(size, o + 1);
  header.writeUInt16LE(1, o + 4);
  header.writeUInt16LE(32, o + 6);
  header.writeUInt32LE(images[i].length, o + 8);
  header.writeUInt32LE(offset, o + 12);
  offset += images[i].length;
});
await writeFile(path.join(app, "favicon.ico"), Buffer.concat([header, ...images]));
console.log("apple-icon.png y favicon.ico regenerados");
