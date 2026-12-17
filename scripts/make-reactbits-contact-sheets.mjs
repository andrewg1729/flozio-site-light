import fs from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const vendor = path.join(root, ".component-lab-cache/react-bits-source");
const cache = path.join(root, ".component-lab-cache/react-bits-evidence");
const require = createRequire(path.join(vendor, "package.json"));
const sharp = require("sharp");
const auditOptions = [
  { file: path.join(cache, "official-preview-audit.json"), screenshots: path.join(cache, "official-previews") },
  { file: path.join(vendor, "research/reactbits-preview-audit.json"), screenshots: path.join(vendor, "research/evidence") },
];
let audit;
let screenshotRoot;
for (const option of auditOptions) {
  audit = await fs.readFile(option.file, "utf8").then((raw) => JSON.parse(raw)).catch(() => null);
  if (audit) { screenshotRoot = option.screenshots; break; }
}
if (!audit) throw new Error("No ReactBits preview audit was found.");
const out = path.join(cache, "contact-sheets");
await fs.mkdir(out, { recursive: true });
const pageSize = 24;
const columns = 4;
const thumbWidth = 360;
const thumbHeight = 225;
const labelHeight = 32;
const labelSvg = (text) => Buffer.from(`<svg width="${thumbWidth}" height="${labelHeight}" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="#17151c"/><text x="10" y="21" font-family="Arial,sans-serif" font-size="13" fill="#f4f4f5">${text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")}</text></svg>`);

for (const mode of ["desktop", "mobileReduced"]) {
  const valid = audit.items.filter((item) => item.screenshots?.[mode] && existsSync(path.join(screenshotRoot, item.screenshots[mode])));
  for (let start = 0; start < valid.length; start += pageSize) {
    const batch = valid.slice(start, start + pageSize);
    const tiles = await Promise.all(batch.map(async (item) => {
      const file = path.join(screenshotRoot, item.screenshots[mode]);
      const thumb = await sharp(file).resize(thumbWidth, thumbHeight, { fit: "cover", position: "top" }).png().toBuffer();
      return sharp({ create: { width: thumbWidth, height: thumbHeight + labelHeight, channels: 4, background: "#17151c" } })
        .composite([{ input: labelSvg(item.title), top: 0, left: 0 }, { input: thumb, top: labelHeight, left: 0 }])
        .png().toBuffer();
    }));
    const rows = Math.ceil(tiles.length / columns);
    const sheet = sharp({ create: { width: columns * thumbWidth, height: rows * (thumbHeight + labelHeight), channels: 4, background: "#27242f" } })
      .composite(tiles.map((input, index) => ({ input, left: (index % columns) * thumbWidth, top: Math.floor(index / columns) * (thumbHeight + labelHeight) })))
      .png();
    const file = path.join(out, `${mode}-${String(Math.floor(start / pageSize) + 1).padStart(2, "0")}.png`);
    await sheet.toFile(file);
    console.log(`${path.basename(file)}: ${batch.length} ${mode} preview captures`);
  }
}

// Compare all four real source flavors for each component side by side.
const catalog = JSON.parse(await fs.readFile(path.join(root, "component-research/reactbits/catalog.json"), "utf8"));
const flavorDir = path.join(cache, "flavors");
const flavorPageSize = 16;
const flavorWidth = 180;
const flavorHeight = 112;
const flavorLabelHeight = 22;
const flavorNames = ["JS-CSS", "JS-TW", "TS-CSS", "TS-TW"];
const flavorLabel = (text) => Buffer.from(`<svg width="${flavorWidth}" height="${flavorLabelHeight}" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="#17151c"/><text x="6" y="15" font-family="Arial,sans-serif" font-size="10" fill="#f4f4f5">${text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")}</text></svg>`);
for (let start = 0; start < catalog.items.length; start += flavorPageSize) {
  const batch = catalog.items.slice(start, start + flavorPageSize);
  const tiles = await Promise.all(batch.flatMap((item, itemIndex) => item.variants.map(async (variant, flavorIndex) => {
    const match = variant.flavorAudit?.screenshot?.match(/\.component-lab-cache\/react-bits-evidence\/flavors\/(.+)$/);
    const file = match && path.join(root, ".component-lab-cache/react-bits-evidence/flavors", match[1]);
    const label = `${String(start + itemIndex + 1).padStart(3, "0")} ${item.title} · ${flavorNames[flavorIndex] ?? variant.flavor}`;
    const labelSvg = flavorLabel(label);
    const thumb = file && existsSync(file)
      ? await sharp(file).resize(flavorWidth, flavorHeight, { fit: "cover", position: "top" }).png().toBuffer()
      : await sharp({ create: { width: flavorWidth, height: flavorHeight, channels: 4, background: "#4a1720" } }).png().toBuffer();
    return sharp({ create: { width: flavorWidth, height: flavorHeight + flavorLabelHeight, channels: 4, background: "#17151c" } })
      .composite([{ input: labelSvg, top: 0, left: 0 }, { input: thumb, top: flavorLabelHeight, left: 0 }]).png().toBuffer();
  })));
  const columns = 4;
  const cellHeight = flavorHeight + flavorLabelHeight;
  const rows = Math.ceil(tiles.length / columns);
  const file = path.join(out, `flavors-${String(Math.floor(start / flavorPageSize) + 1).padStart(2, "0")}.png`);
  await sharp({ create: { width: columns * flavorWidth, height: rows * cellHeight, channels: 4, background: "#27242f" } })
    .composite(tiles.map((input, index) => ({ input, left: (index % columns) * flavorWidth, top: Math.floor(index / columns) * cellHeight })))
    .png().toFile(file);
  console.log(`${path.basename(file)}: ${batch.length} components × four flavors`);
}
console.log(`Contact sheets saved in ${path.relative(root, out)}; they support visual scanning and do not replace motion review.`);
