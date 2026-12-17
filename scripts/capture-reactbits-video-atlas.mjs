import fs from "node:fs/promises";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const catalogPath = path.join(root, "component-research/reactbits/catalog.json");
const catalog = JSON.parse(await fs.readFile(catalogPath, "utf8"));
const vendor = path.join(root, ".component-lab-cache/react-bits-source");
const evidence = path.join(root, ".component-lab-cache/react-bits-evidence/video-atlas");
await fs.mkdir(evidence, { recursive: true });
const requireBases = [path.join(vendor, "package.json"), path.join(root, ".component-lab-cache/kokonutui-source/package.json")];
const requireBase = requireBases.find((candidate) => {
  try { return Boolean(createRequire(candidate).resolve("playwright-core")) && Boolean(createRequire(candidate).resolve("sharp")); }
  catch { return false; }
});
if (!requireBase) throw new Error("playwright-core and sharp must exist in a local Component Lab workspace.");
const require = createRequire(requireBase);
const { chromium } = require("playwright-core");
const sharp = require("sharp");
const items = catalog.items.filter((item) => item.itemKind === "component");
const manifestPath = path.join(evidence, "video-frame-manifest.json");
const prior = await fs.readFile(manifestPath, "utf8").then((raw) => JSON.parse(raw)).catch(() => ({ sourceCommit: catalog.sourceCommit, items: [] }));
if (prior.sourceCommit !== catalog.sourceCommit) throw new Error("Video atlas source commit differs from the tracked catalog.");
const rows = new Map(prior.items.map((item) => [item.id, item]));
const start = Math.max(0, Number(process.argv[2] ?? 0));
const limit = Math.max(1, Number(process.argv[3] ?? items.length));
const browser = await chromium.launch({ headless: true, executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe", args: ["--disable-gpu", "--no-sandbox"] });

try {
  const page = await browser.newPage({ viewport: { width: 900, height: 520 }, deviceScaleFactor: 1 });
  await page.setContent(`<html><body style="margin:0;background:#15131b;color:#f5f3f7;font:14px system-ui"><video id="clip" muted playsinline preload="auto" style="width:900px;height:480px;object-fit:contain;background:#0d0b11"></video><div id="label" style="padding:8px 12px"></div></body></html>`);
  for (const [offset, item] of items.slice(start, start + limit).entries()) {
    const ordinal = start + offset + 1;
    const result = { id: item.id, title: item.title, videoUrl: item.videoUrl, sourceCommit: catalog.sourceCommit, frames: [], status: "pending" };
    try {
      const url = `http://127.0.0.1:38475${new URL(item.videoUrl).pathname}`;
      const video = page.locator("#clip");
      await video.evaluate((element, source) => {
        element.pause();
        element.removeAttribute("src");
        element.load();
        element.src = source;
        element.load();
      }, url);
      await video.evaluate((element) => element.readyState >= 1 ? true : new Promise((resolve, reject) => {
        const timeout = setTimeout(() => reject(new Error("Video metadata timed out")), 15000);
        element.addEventListener("loadedmetadata", () => { clearTimeout(timeout); resolve(true); }, { once: true });
        element.addEventListener("error", () => { clearTimeout(timeout); reject(new Error(`Video error ${element.error?.code ?? "unknown"}`)); }, { once: true });
      }));
      const duration = await video.evaluate((element) => element.duration);
      result.durationSeconds = Number.isFinite(duration) ? Number(duration.toFixed(3)) : null;
      result.framePaths = [];
      for (const [frameIndex, fraction] of [0.12, 0.5, 0.88].entries()) {
        const timestamp = Number.isFinite(duration) && duration > 0 ? Math.min(duration - 0.04, Math.max(0, duration * fraction)) : 0;
        await video.evaluate((element, seconds) => new Promise((resolve, reject) => {
          if (Math.abs(element.currentTime - seconds) < 0.03 && element.readyState >= 2) return resolve(true);
          const timeout = setTimeout(() => reject(new Error(`Seeking to ${seconds.toFixed(2)}s timed out`)), 10000);
          element.addEventListener("seeked", () => { clearTimeout(timeout); resolve(true); }, { once: true });
          element.currentTime = seconds;
        }), timestamp);
        const screenshot = await page.locator("#clip").screenshot({ animations: "allow", timeout: 15000 });
        result.framePaths.push(path.join(evidence, `${String(ordinal).padStart(3, "0")}-${item.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-frame-${frameIndex + 1}.png`));
        await fs.writeFile(result.framePaths.at(-1), screenshot);
        result.frames.push({ index: frameIndex + 1, fraction, timestampSeconds: Number(timestamp.toFixed(3)), sha256: await import("node:crypto").then(({ createHash }) => createHash("sha256").update(screenshot).digest("hex")) });
      }
      await page.locator("#label").evaluate((element, text) => { element.textContent = text; }, `${String(ordinal).padStart(3, "0")}  ${item.title}  ·  ${result.durationSeconds ?? "unknown"}s  ·  ${item.description ?? ""}`);
      result.status = "vendor-motion-clip-captured-needs-visual-review";
    } catch (error) {
      result.status = "failed-needs-investigation";
      result.failure = String(error?.stack ?? error);
    }
    rows.set(item.id, result);
    prior.items = items.filter((candidate) => rows.has(candidate.id)).map((candidate) => rows.get(candidate.id));
    prior.updatedAt = new Date().toISOString();
    await fs.writeFile(manifestPath, `${JSON.stringify(prior, null, 2)}\n`);
    console.log(`${ordinal}/${items.length} ${item.title}: ${result.status}`);
  }
} finally {
  await browser.close();
}

for (let pageIndex = 0; pageIndex < Math.ceil(items.length / 20); pageIndex++) {
  const cards = prior.items.slice(pageIndex * 20, (pageIndex + 1) * 20).filter((item) => item.frames?.length === 3);
  if (!cards.length) continue;
  const tileWidth = 360;
  const tileHeight = 228;
  const cols = 4;
  const rowsCount = Math.ceil(cards.length / cols);
  const tiles = [];
  for (const [index, item] of cards.entries()) {
    const x = (index % cols) * tileWidth;
    const y = Math.floor(index / cols) * tileHeight;
    const buffers = await Promise.all(item.framePaths.map((file) => sharp(file).resize(118, 176, { fit: "contain", background: "#0d0b11" }).png().toBuffer()));
    const labelSvg = Buffer.from(`<svg width="${tileWidth}" height="34"><rect width="100%" height="100%" fill="#211d29"/><text x="10" y="22" fill="#f5f3f7" font-family="Arial" font-size="15">${item.title.replaceAll("&", "&amp;").replaceAll("<", "&lt;")}</text></svg>`);
    tiles.push({ input: labelSvg, left: x, top: y });
    buffers.forEach((input, frame) => tiles.push({ input, left: x + 2 + frame * 119, top: y + 36 }));
  }
  const outfile = path.join(evidence, `video-contact-${String(pageIndex + 1).padStart(2, "0")}.png`);
  await sharp({ create: { width: cols * tileWidth, height: rowsCount * tileHeight, channels: 4, background: "#15131b" } }).composite(tiles).png().toFile(outfile);
  console.log(`Wrote ${path.basename(outfile)} with ${cards.length} components.`);
}
