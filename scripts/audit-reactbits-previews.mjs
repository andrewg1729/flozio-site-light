import fs from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const vendor = path.join(root, ".component-lab-cache/react-bits-source");
const playwrightBases = [
  path.join(vendor, "package.json"),
  path.join(root, ".component-lab-cache/kokonutui-source/package.json"),
];
const playwrightBase = playwrightBases.find((candidate) => existsSync(path.join(path.dirname(candidate), "node_modules/playwright-core")));
if (!playwrightBase) throw new Error("playwright-core is missing from the ReactBits and shared component-lab workspaces.");
const require = createRequire(playwrightBase);
const { chromium } = require("playwright-core");
const catalog = JSON.parse(await fs.readFile(path.join(root, "component-research/reactbits/catalog.json"), "utf8"));
const evidenceRoot = path.join(root, ".component-lab-cache/react-bits-evidence");
const evidence = path.join(evidenceRoot, "official-previews");
const auditFile = path.join(evidenceRoot, "official-preview-audit.json");
await fs.mkdir(evidence, { recursive: true });
const prior = await fs.readFile(auditFile, "utf8").then((raw) => JSON.parse(raw)).catch(() => ({ sourceCommit: catalog.sourceCommit, items: [] }));
if (prior.sourceCommit !== catalog.sourceCommit) throw new Error("Audit source commit differs from the pinned catalog; refresh and reconcile first.");
const byId = new Map(prior.items.map((item) => [item.id, item]));
const start = Math.max(0, Number(process.argv[2] ?? 0));
const limit = Math.max(1, Number(process.argv[3] ?? catalog.items.length));
const items = catalog.items.filter((item) => item.itemKind === "component").slice(start, start + limit);
const browser = await chromium.launch({ headless: true, executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe", args: ["--disable-gpu", "--no-sandbox"] });

function screenshotHash(bytes) {
  return crypto.createHash("sha256").update(bytes).digest("hex");
}

function normalizedTitle(value) {
  return String(value ?? "").toLowerCase().replace(/[^a-z0-9]/g, "");
}

try {
  for (const [offset, item] of items.entries()) {
    const ordinal = start + offset + 1;
    const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
    const errors = [];
    const failedRequests = [];
    page.on("pageerror", (error) => errors.push(String(error.message || error)));
    page.on("requestfailed", (request) => failedRequests.push(`${request.method()} ${request.url()} :: ${request.failure()?.errorText ?? "failed"}`));
    const route = new URL(item.docsUrl).pathname;
    const pathPart = route.replaceAll("/", "-").replace(/^-/, "");
    const prefix = `${String(ordinal).padStart(3, "0")}-${pathPart}`;
    const result = {
      id: item.id,
      route,
      title: item.title,
      docsStatus: null,
      heading: null,
      desktop: null,
      interaction: null,
      mobileReduced: null,
      errors,
      failedRequests,
      screenshots: {},
      auditStatus: "pending",
    };
    try {
      const response = await page.goto(`http://127.0.0.1:38475${route}`, { waitUntil: "domcontentloaded", timeout: 60000 });
      result.docsStatus = response?.status() ?? null;
      await page.locator("h1").first().waitFor({ timeout: 45000 });
      await page.waitForTimeout(800);
      result.heading = (await page.locator("h1").first().innerText()).trim();
      const metrics = async () => page.evaluate(() => {
        const rect = (element) => {
          const box = element?.getBoundingClientRect();
          return box ? { x: Math.round(box.x), y: Math.round(box.y), width: Math.round(box.width), height: Math.round(box.height) } : null;
        };
        const previews = [...document.querySelectorAll("main *")].filter((element) => {
          const box = element.getBoundingClientRect();
          const style = getComputedStyle(element);
          return box.width > 350 && box.height > 300 && box.top > 100 && box.top < innerHeight && style.overflow !== "visible";
        }).slice(0, 12).map((element) => ({ tag: element.tagName, className: typeof element.className === "string" ? element.className : "", rect: rect(element) }));
        return {
          viewport: { width: innerWidth, height: innerHeight },
          documentWidth: document.documentElement.scrollWidth,
          bodyWidth: document.body.scrollWidth,
          runningAnimations: document.getAnimations({ subtree: true }).filter((animation) => animation.playState === "running").length,
          canvasCount: document.querySelectorAll("canvas").length,
          videoCount: document.querySelectorAll("video").length,
          previewCandidates: previews,
          visibleTitle: document.querySelector("h1")?.innerText ?? null,
        };
      });
      result.desktop = await metrics();
      const initial = await page.screenshot({ path: path.join(evidence, `${prefix}-desktop.png`), animations: "allow" });
      result.screenshots.desktop = `${prefix}-desktop.png`;

      const startX = Math.min(850, Math.max(600, Math.round(result.desktop.viewport.width * 0.5)));
      const startY = Math.min(520, Math.max(360, Math.round(result.desktop.viewport.height * 0.5)));
      const attempts = [];
      await page.mouse.move(startX - 45, startY, { steps: 4 });
      await page.mouse.move(startX + 45, startY + 12, { steps: 8 });
      attempts.push("pointer sweep across central preview area");
      await page.mouse.click(startX, startY).catch(() => {});
      attempts.push("click central preview area");
      await page.mouse.wheel(0, 140).catch(() => {});
      attempts.push("scroll while pointer is over preview area");
      if (item.variants.some((variant) => variant.sourceSignals.canvasOrWebgl)) {
        await page.mouse.move(startX - 65, startY - 40, { steps: 4 });
        await page.mouse.down();
        await page.mouse.move(startX + 65, startY + 40, { steps: 8 });
        await page.mouse.up();
        attempts.push("pointer drag across central preview area");
      }
      const beforeKey = await page.locator("main").evaluate((element) => element.innerText.slice(0, 1000)).catch(() => "");
      await page.keyboard.press("ArrowDown").catch(() => {});
      await page.waitForTimeout(550);
      const afterKey = await page.locator("main").evaluate((element) => element.innerText.slice(0, 1000)).catch(() => "");
      attempts.push("ArrowDown key while page has focus");
      const after = await page.screenshot({ path: path.join(evidence, `${prefix}-after-input.png`), animations: "allow" });
      result.screenshots.afterInput = `${prefix}-after-input.png`;
      result.interaction = {
        attempted: attempts,
        beforeAfterTextChanged: beforeKey !== afterKey,
        frameChanged: screenshotHash(initial) !== screenshotHash(after),
        beforeFrameSha256: screenshotHash(initial),
        afterFrameSha256: screenshotHash(after),
        runningAnimationsAfter: await page.evaluate(() => document.getAnimations({ subtree: true }).filter((animation) => animation.playState === "running").length),
        note: "Generic probes are discovery evidence only; inspect source and use component-specific controls before calling the trigger reviewed.",
      };

      await page.setViewportSize({ width: 390, height: 844 });
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.waitForTimeout(350);
      result.mobileReduced = await metrics();
      result.mobileReduced.reducedMotion = await page.evaluate(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
      result.screenshots.mobileReduced = `${prefix}-mobile-reduced.png`;
      await page.screenshot({ path: path.join(evidence, `${prefix}-mobile-reduced.png`), animations: "allow" });
      result.auditStatus = result.docsStatus === 200 && normalizedTitle(result.heading) === normalizedTitle(item.title) && errors.length === 0 ? "preview-rendered-needs-manual-motion-review" : "needs-investigation";
    } catch (error) {
      result.auditStatus = "failed-needs-investigation";
      result.failure = String(error?.stack ?? error);
    } finally {
      await page.close();
      byId.set(item.id, result);
      prior.items = catalog.items.filter((entry) => byId.has(entry.id)).map((entry) => byId.get(entry.id));
      prior.updatedAt = new Date().toISOString();
      await fs.writeFile(auditFile, `${JSON.stringify(prior, null, 2)}\n`);
      console.log(`${ordinal}/${catalog.counts.freeComponentRecords} ${item.title}: ${result.auditStatus}`);
    }
  }
} finally {
  await browser.close();
}

console.log(`Saved ${prior.items.length}/${catalog.counts.freeComponentRecords} preview records to ${path.relative(root, auditFile)}.`);
