import fs from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const vendor = path.join(root, ".component-lab-cache/react-bits-source");
const requireBases = [path.join(vendor, "package.json"), path.join(root, ".component-lab-cache/kokonutui-source/package.json")];
const requireBase = requireBases.find((candidate) => existsSync(path.join(path.dirname(candidate), "node_modules/playwright-core")));
if (!requireBase) throw new Error("playwright-core is missing from the local component-lab workspaces.");
const { chromium } = createRequire(requireBase)("playwright-core");
const catalog = JSON.parse(await fs.readFile(path.join(root, "component-research/reactbits/catalog.json"), "utf8"));
const cache = path.join(root, ".component-lab-cache/react-bits-evidence");
const evidence = path.join(cache, "flavors");
const auditFile = path.join(cache, "flavor-audit.json");
await fs.mkdir(evidence, { recursive: true });
const prior = await fs.readFile(auditFile, "utf8").then((raw) => JSON.parse(raw)).catch(() => ({ sourceCommit: catalog.sourceCommit, items: [] }));
if (prior.sourceCommit !== catalog.sourceCommit) throw new Error("Audit commit differs from the tracked catalog.");
const byId = new Map(prior.items.map((item) => [item.id, item]));
const components = catalog.items.filter((item) => item.itemKind === "component");
const start = Math.max(0, Number(process.argv[2] ?? 0));
const limit = Math.max(1, Number(process.argv[3] ?? components.length));
const browser = await chromium.launch({ headless: true, executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe", args: ["--disable-gpu", "--no-sandbox"] });

try {
  for (const [offset, component] of components.slice(start, start + limit).entries()) {
    const ordinal = start + offset + 1;
    const componentResult = { id: component.id, title: component.title, route: component.localPreviewRoute, flavors: [] };
    for (const [flavorIndex, variant] of component.variants.entries()) {
      const sourceFile = variant.sourceFiles.find((file) => path.parse(file).name === component.title && /\.[jt]sx?$/.test(file))
        ?? variant.sourceFiles.find((file) => /\.[jt]sx?$/.test(file));
      const result = {
        id: variant.id,
        flavor: variant.flavor,
        sourceSha256: variant.sourceSha256,
        sourceFile,
        routeStatus: null,
        sourceModuleLoaded: false,
        runtimeError: null,
        metrics: null,
        screenshot: null,
        status: "pending",
      };
      const page = await browser.newPage({ viewport: { width: 1200, height: 850 }, deviceScaleFactor: 1 });
      page.on("pageerror", (error) => { result.runtimeError ??= String(error.message || error); });
      try {
        const params = new URLSearchParams({ source: sourceFile, id: component.title, flavor: variant.flavor });
        const response = await page.goto(`http://127.0.0.1:38475/research/flavor-harness.html?${params}`, { waitUntil: "domcontentloaded", timeout: 60000 });
        result.routeStatus = response?.status() ?? null;
        await page.waitForFunction(() => document.querySelector(".flavor-header") || document.querySelector(".flavor-error"), { timeout: 45000 });
        await page.waitForTimeout(900);
        result.metrics = await page.evaluate(() => {
          const stage = document.querySelector(".flavor-stage");
          const rect = stage?.firstElementChild?.getBoundingClientRect();
          return {
            viewport: { width: innerWidth, height: innerHeight },
            documentWidth: document.documentElement.scrollWidth,
            stageChildCount: stage?.childElementCount ?? 0,
            componentBounds: rect ? { x: Math.round(rect.x), y: Math.round(rect.y), width: Math.round(rect.width), height: Math.round(rect.height) } : null,
            text: stage?.innerText?.trim().slice(0, 180) ?? "",
            canvasCount: stage?.querySelectorAll("canvas").length ?? 0,
            videos: stage?.querySelectorAll("video").length ?? 0,
            runningAnimations: stage ? stage.getAnimations({ subtree: true }).filter((animation) => animation.playState === "running").length : 0,
            overlay: Boolean(document.querySelector("vite-error-overlay, .vite-error-overlay, .flavor-error")),
          };
        });
        result.sourceModuleLoaded = result.routeStatus === 200 && !result.metrics.overlay && Boolean(await page.locator(".flavor-header").count());
        result.metrics.visiblePayload = result.metrics.stageChildCount > 0 || Boolean(result.metrics.text) || result.metrics.canvasCount > 0 || result.metrics.videos > 0;
        const safe = `${String(ordinal).padStart(3, "0")}-${component.title.replace(/[^a-z0-9-]/gi, "-")}-${variant.flavor.toLowerCase()}`;
        result.screenshot = `${safe}.png`;
        await page.screenshot({ path: path.join(evidence, result.screenshot), animations: "allow", timeout: 30000 });
        result.status = result.sourceModuleLoaded && !result.runtimeError
          ? result.metrics.visiblePayload ? "compiled-and-mounted" : "module-loaded-needs-visual-review"
          : "needs-investigation";
      } catch (error) {
        result.status = "failed-needs-investigation";
        result.failure = String(error?.stack ?? error);
      } finally {
        await page.close();
        componentResult.flavors.push(result);
      }
    }
    byId.set(component.id, componentResult);
    prior.items = components.filter((item) => byId.has(item.id)).map((item) => byId.get(item.id));
    prior.updatedAt = new Date().toISOString();
    await fs.writeFile(auditFile, `${JSON.stringify(prior, null, 2)}\n`);
    console.log(`${ordinal}/${components.length} ${component.title}: ${componentResult.flavors.map((item) => `${item.flavor}=${item.status}`).join("; ")}`);
  }
} finally {
  await browser.close();
}
console.log(`Saved ${prior.items.length}/${components.length} component flavor records; ${prior.items.reduce((sum, item) => sum + item.flavors.filter((flavor) => flavor.status === "compiled-and-mounted").length, 0)} flavors compiled and mounted.`);
