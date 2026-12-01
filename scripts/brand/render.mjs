// Renders brand assets from the SVG sources in this folder.
// Usage: node scripts/brand/render.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";

// sharp ships with Next.js, so resolve it through next instead of adding a dependency.
const require = createRequire(createRequire(import.meta.url).resolve("next/package.json"));
const sharp = require("sharp");
const dir = new URL(".", import.meta.url);
const app = new URL("../../src/app/", import.meta.url);

const logo = readFileSync(new URL("logo.svg", dir));
const og = readFileSync(new URL("og.svg", dir));

const png = (svg, size, density = 300) =>
  sharp(svg, { density }).resize(size, size).png().toBuffer();

// favicon.ico with embedded PNG frames
const sizes = [16, 32, 48];
const frames = await Promise.all(sizes.map((s) => png(logo, s)));
const header = Buffer.alloc(6 + 16 * sizes.length);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
sizes.forEach((s, i) => {
  const e = 6 + i * 16;
  header.writeUInt8(s, e);
  header.writeUInt8(s, e + 1);
  header.writeUInt16LE(1, e + 4);
  header.writeUInt16LE(32, e + 6);
  header.writeUInt32LE(frames[i].length, e + 8);
  header.writeUInt32LE(offset, e + 12);
  offset += frames[i].length;
});
writeFileSync(new URL("favicon.ico", app), Buffer.concat([header, ...frames]));

// apple-icon: opaque background, no transparent corners
await sharp(logo, { density: 600 })
  .resize(196, 196)
  .extract({ left: 8, top: 8, width: 180, height: 180 })
  .flatten({ background: "#6366F1" })
  .png()
  .toFile(new URL("apple-icon.png", app).pathname);

const ogPng = await sharp(og, { density: 72 }).resize(1200, 630).png({ compressionLevel: 9 }).toBuffer();
writeFileSync(new URL("opengraph-image.png", app), ogPng);
writeFileSync(new URL("twitter-image.png", app), ogPng);
console.log("brand assets rendered");
