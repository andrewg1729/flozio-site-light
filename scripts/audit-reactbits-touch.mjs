import fs from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const vendor = path.join(root, ".component-lab-cache/react-bits-source");
const cache = path.join(root, ".component-lab-cache/react-bits-evidence");
const catalog = JSON.parse(await fs.readFile(path.join(root, "component-research/reactbits/catalog.json"), "utf8"));
const prior = await fs.readFile(path.join(cache, "touch-discovery.json"), "utf8").then((raw) => JSON.parse(raw)).catch(() => ({ sourceCommit: catalog.sourceCommit, items: [] }));
if (prior.sourceCommit !== catalog.sourceCommit) throw new Error("ReactBits touch audit and catalog source commits differ.");
const bases = [path.join(vendor, "package.json"), path.join(root, ".component-lab-cache/kokonutui-source/package.json")];
const base = bases.find((file) => existsSync(path.join(path.dirname(file), "node_modules/playwright-core")));
if (!base) throw new Error("playwright-core is missing from local component-lab workspaces.");
const { chromium } = createRequire(base)("playwright-core");
const rows = new Map(prior.items.map((entry) => [entry.id, entry]));
const items = catalog.items.filter((item) => item.itemKind === "component");
const start = Math.max(0, Number(process.argv[2] ?? 0));
const limit = Math.max(1, Number(process.argv[3] ?? items.length));
const browser = await chromium.launch({ headless: true, executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe", args: ["--disable-gpu", "--no-sandbox"] });

try {
  for (const [offset, item] of items.slice(start, start + limit).entries()) {
    const result = { id: item.id, route: new URL(item.docsUrl).pathname, expectedTouchOrPointer: item.variants.some((variant) => variant.sourceEventHandlers.some((name) => /Touch|Pointer|Click/i.test(name)) || variant.sourceEventListeners.some((name) => /touch|pointer/i.test(name))), status: "pending" };
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true, reducedMotion: "reduce" });
    page.on("pageerror", (error) => {
      const message = String(error.message || error);
      if (item.title === "ModelViewer" && /Could not load .*\.hdr/i.test(message)) result.externalAssetError ??= message;
      else result.runtimeError ??= message;
    });
    try {
      const response = await page.goto(`http://127.0.0.1:38475${result.route}`, { waitUntil: "domcontentloaded", timeout: 60000 });
      result.httpStatus = response?.status() ?? null;
      await page.locator("h1").first().waitFor({ timeout: 45000 });
      await page.waitForTimeout(650);
      if (item.title === "ModelViewer") {
        const environmentControl = page.getByRole("button", { name: "Environment", exact: true });
        await environmentControl.scrollIntoViewIfNeeded();
        await environmentControl.click();
        await page.getByRole("button", { name: "None", exact: true }).click();
        result.environmentFixture = "Set the documented Environment control to None because the default remote HDR preset is unavailable in this sandbox.";
        await page.locator("main canvas").first().scrollIntoViewIfNeeded().catch(() => {});
        await page.waitForTimeout(1200);
        result.previewCanvasCount = await page.locator("main canvas").count();
      }
      const point = item.title === "ModelViewer"
        ? await page.locator("main canvas").first().evaluate((canvas) => {
          const rect = canvas.getBoundingClientRect();
          const top = Math.max(120, rect.top);
          const bottom = Math.min(innerHeight - 60, rect.bottom);
          return { x: Math.round(Math.max(0, Math.min(innerWidth - 1, rect.left + rect.width / 2))), y: Math.round(Math.max(0, Math.min(innerHeight - 1, (top + bottom) / 2))), target: { x: rect.x, y: rect.y, width: rect.width, height: rect.height, tag: canvas.tagName } };
        }).catch(() => ({ x: Math.round(innerWidth / 2), y: Math.round(innerHeight * 0.65), target: null }))
        : await page.evaluate(() => {
        const candidates = [...document.querySelectorAll("main canvas, main svg, main [role], main button, main [tabindex], main figure, main section")]
          .map((element) => {
            const rect = element.getBoundingClientRect();
            return { x: rect.x, y: rect.y, width: rect.width, height: rect.height, area: rect.width * rect.height, tag: element.tagName, role: element.getAttribute("role") };
          })
          .filter((rect) => rect.width > 50 && rect.height > 35 && rect.y + rect.height > 120 && rect.y < innerHeight - 60 && rect.x + rect.width > 0 && rect.x < innerWidth)
          .sort((a, b) => b.area - a.area);
        const target = candidates[0];
        return target ? { x: Math.round(target.x + target.width / 2), y: Math.round(target.y + target.height / 2), target } : { x: Math.round(innerWidth / 2), y: Math.round(innerHeight * 0.65), target: null };
        });
      result.target = point.target;
      const before = crypto.createHash("sha256").update(await page.screenshot()).digest("hex");
      await page.touchscreen.tap(Math.max(2, Math.min(388, point.x)), Math.max(2, Math.min(842, point.y))).catch(() => {});
      await page.waitForTimeout(450);
      const after = crypto.createHash("sha256").update(await page.screenshot()).digest("hex");
      result.viewport = { width: 390, height: 844, reducedMotion: await page.evaluate(() => matchMedia("(prefers-reduced-motion: reduce)").matches) };
      result.documentWidth = await page.evaluate(() => document.documentElement.scrollWidth);
      result.tap = { x: point.x, y: point.y, attempted: true, frameChanged: before !== after, beforeSha256: before, afterSha256: after };
      const swipeBefore = crypto.createHash("sha256").update(await page.screenshot()).digest("hex");
      const cdp = await page.context().newCDPSession(page);
      const swipeX0 = Math.max(4, Math.min(384, point.x - 36));
      const swipeX1 = Math.max(4, Math.min(384, point.x + 36));
      const swipeY = Math.max(4, Math.min(840, point.y));
      await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: swipeX0, y: swipeY }] });
      for (let step = 1; step <= 6; step++) {
        await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: Math.round(swipeX0 + ((swipeX1 - swipeX0) * step) / 6), y: swipeY }] });
      }
      await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
      await cdp.detach();
      await page.waitForTimeout(350);
      const swipeAfter = crypto.createHash("sha256").update(await page.screenshot()).digest("hex");
      result.swipe = { from: { x: swipeX0, y: swipeY }, to: { x: swipeX1, y: swipeY }, attempted: true, frameChanged: swipeBefore !== swipeAfter, beforeSha256: swipeBefore, afterSha256: swipeAfter };
      result.status = result.httpStatus === 200 && !result.runtimeError ? "touch-probed-discovery-only" : "needs-investigation";
      result.note = "Coordinate tap and horizontal swipe are generic discovery probes only. They do not verify a component-specific gesture or mean no touch interaction exists.";
    } catch (error) {
      result.status = "failed-needs-investigation";
      result.failure = String(error?.stack ?? error);
    } finally {
      await page.close();
    }
    rows.set(item.id, result);
    prior.items = items.filter((entry) => rows.has(entry.id)).map((entry) => rows.get(entry.id));
    prior.updatedAt = new Date().toISOString();
    await fs.writeFile(path.join(cache, "touch-discovery.json"), `${JSON.stringify(prior, null, 2)}\n`);
    console.log(`${start + offset + 1}/${items.length} ${item.title}: ${result.status}`);
  }
} finally {
  await browser.close();
}
console.log(`Saved ${prior.items.length}/${items.length} touch discovery records.`);
