"use strict";

/**
 * Removes near-white / low-saturation background from the logo JPG and writes a transparent PNG.
 * Run: node scripts/remove-logo-bg.cjs
 */
const fs = require("fs");
const path = require("path");

let sharp;
try {
  sharp = require("sharp");
} catch {
  console.error("[remove-logo-bg] Install sharp: npm install sharp --save-dev");
  process.exit(1);
}

const root = path.resolve(__dirname, "..");
const output = path.join(root, "public", "finalLogo.png");

async function main() {
  const candidates = [
    path.join(root, "public", "finalLogo.jpg"),
    path.join(root, "finalLogo.jpg"),
  ];
  const input = candidates.find((p) => fs.existsSync(p));
  if (!input) {
    console.error("[remove-logo-bg] Put finalLogo.jpg in public/ or repo root.");
    process.exit(1);
  }

  const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;
  if (channels !== 4) {
    console.error("[remove-logo-bg] Expected RGBA");
    process.exit(1);
  }

  const px = Buffer.from(data);
  const len = width * height * 4;

  for (let i = 0; i < len; i += 4) {
    const r = px[i];
    const g = px[i + 1];
    const b = px[i + 2];
    const min = Math.min(r, g, b);
    const max = Math.max(r, g, b);
    const delta = max - min;
    const lum = (r + g + b) / 3;

    // Background: bright + low saturation (white / light gray). Keeps orange brand pixels.
    let a = 255;
    if (lum >= 252 && delta < 12) {
      a = 0;
    } else if (lum >= 235 && delta < 18 && min >= 210) {
      a = 0;
    } else if (lum >= 200 && delta < 22 && min >= 185) {
      // Anti-aliased edge of white: fade out
      const t = (lum - 185) / 75;
      a = Math.max(0, Math.min(255, Math.round(255 * (1 - Math.min(1, t * 1.2)))));
    } else if (lum >= 175 && delta < 28 && min >= 165) {
      const t = (lum - 165) / 95;
      a = Math.max(0, Math.min(255, Math.round(255 * (1 - Math.min(1, t * 0.85)))));
    }

    px[i + 3] = a;
  }

  await sharp(px, { raw: { width, height, channels: 4 } })
    .png({ compressionLevel: 9, adaptiveFiltering: true })
    .toFile(output);

  console.log("[remove-logo-bg] Source:", path.relative(root, input));
  console.log("[remove-logo-bg] Wrote", path.relative(root, output));
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
