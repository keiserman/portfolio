// Generates the touch icon, PNG favicon fallback, and Open Graph image.
// Text is drawn as vector paths from the site's own fonts.
// Run with: npm run generate:images
import sharp from "sharp";
import * as fontkit from "fontkit";
import { readFile } from "fs/promises";
import { join, resolve, dirname } from "path";
import { fileURLToPath } from "url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const pub = (f) => join(root, "public", f);

const sans = fontkit.openSync(pub("fonts/GoogleSansFlex-Variable.woff2"));
const mono = fontkit.openSync(pub("fonts/GoogleSansCode-Variable.woff2"));

// Returns SVG markup for a line of text, drawn as paths.
function text(str, { font, weight = 400, size, x, y, fill, tracking = 0, anchor = "start" }) {
  const f = font.getVariation({ wght: weight });
  const scale = size / f.unitsPerEm;
  const run = f.layout(str);
  const trackUnits = tracking / scale;
  let width = 0;
  for (const p of run.positions) width += p.xAdvance + trackUnits;
  width -= trackUnits;
  let cx = anchor === "end" ? x - width * scale : x;
  let pen = 0;
  const paths = run.glyphs.map((g, i) => {
    const pos = run.positions[i];
    const d = g.path.toSVG();
    const gx = pen + pos.xOffset;
    pen += pos.xAdvance + trackUnits;
    return d ? `<path transform="translate(${gx} 0)" d="${d}"/>` : "";
  });
  // Font units are y-up, so flip vertically around the baseline.
  return `<g fill="${fill}" transform="translate(${cx} ${y}) scale(${scale} ${-scale})">${paths.join("")}</g>`;
}

const favicon = await readFile(pub("favicon.svg"));
await sharp(favicon).resize(180, 180).png().toFile(pub("apple-touch-icon.png"));
await sharp(favicon).resize(32, 32).png().toFile(pub("favicon-32.png"));

const mark =
  "M215.1 128c8.5-9.2 16.1-19 22.3-29.4 8.8-14.8 15.2-30.4 18.6-47.1h-48.8c-5 16.7-14.6 32.3-27.5 46.1l-1 1c-10.6 11.3-23.3 21.1-38.1 29.4-26.3 15-58.4 25.2-93.4 28.4V51.5H0v153h23.6c7.9 0 15.8-.4 23.6-1 50.7-4 96.7-20.2 132.6-45 12.9 13.8 22.5 29.4 27.5 46.1h48.6c-3.3-16.7-9.8-32.3-18.6-47.1-6.3-10.2-13.6-20.2-22.1-29.4Z";

const headline = { font: sans, weight: 500, size: 64, fill: "#fff", tracking: -1.92 };
const label = { font: mono, weight: 400, size: 20, fill: "rgba(255,255,255,0.7)", tracking: 0.6 };

// Faint dot grid like the hero background, fading out toward the bottom-left.
let dotGrid = "";
for (let y = 14; y < 630; y += 28) {
  for (let x = 14; x < 1200; x += 28) {
    const fade = Math.min(1, Math.max(0, (x / 1200) * 0.9 + (1 - y / 630) * 0.6 - 0.35));
    if (fade > 0) dotGrid += `<circle cx="${x}" cy="${y}" r="2" fill="#fff" fill-opacity="${(0.2 * fade).toFixed(3)}"/>`;
  }
}

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#0d0d0d"/>
  ${dotGrid}
  <rect x="80" y="80" width="64" height="64" rx="10" fill="#1a1a1a"/>
  <path transform="translate(96 96) scale(0.125)" fill="#fff" d="${mark}"/>
  ${text("Kevin Eiserman", { font: sans, weight: 500, size: 28, x: 164, y: 122, fill: "#fff" })}
  ${text("Pixel-perfect Webflow development", { ...headline, x: 80, y: 300 })}
  ${text("for agencies and brands.", { ...headline, x: 80, y: 376 })}
  <circle cx="86" cy="535" r="6" fill="#4ade80"/>
  ${text("AVAILABLE FOR NEW PROJECTS", { ...label, x: 104, y: 542 })}
  ${text("keiserman.com", { ...label, x: 1120, y: 542, anchor: "end", tracking: 0 })}
</svg>`;
await sharp(Buffer.from(og)).png().toFile(pub("og-image.png"));

console.log("Generated apple-touch-icon.png, favicon-32.png, og-image.png");
