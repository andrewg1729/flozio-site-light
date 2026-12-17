import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const catalogPath = path.join(root, "component-research/reactbits/catalog.json");
const catalog = JSON.parse(await fs.readFile(catalogPath, "utf8"));
const auditPaths = [
  path.join(root, ".component-lab-cache/react-bits-evidence/official-preview-audit.json"),
  path.join(root, ".component-lab-cache/react-bits-source/research/reactbits-preview-audit.json"),
];
let audit;
for (const file of auditPaths) {
  audit = await fs.readFile(file, "utf8").then((raw) => JSON.parse(raw)).catch(() => null);
  if (audit) break;
}
if (!audit) throw new Error("No ReactBits official-docs preview audit was found in the ignored evidence cache.");
if (audit.sourceCommit !== catalog.sourceCommit) throw new Error("ReactBits audit and catalog source commits differ.");

const byId = new Map(audit.items.map((row) => [row.id, row]));
let captured = 0;
for (const item of catalog.items.filter((entry) => entry.itemKind === "component")) {
  const row = byId.get(item.id);
  if (!row) continue;
  const completeRoute = row.docsStatus === 200 && row.heading?.toLowerCase().replace(/[^a-z0-9]/g, "") === item.title.toLowerCase().replace(/[^a-z0-9]/g, "") && row.errors.length === 0;
  if (!completeRoute) {
    item.reviewStatus = "needs-investigation";
    item.reviewNotes = [...new Set([...(item.reviewNotes ?? []), "Official docs preview sweep recorded a route, title, or runtime issue. See the exact failure in ignored preview-audit evidence."])];
    continue;
  }
  captured++;
  item.reviewStatus = item.reviewStatus === "partial" ? "partial" : "preview-captured";
  const jsCss = item.variants.find((variant) => variant.flavor === "JS-CSS");
  if (jsCss) {
    jsCss.previewStatus = "passed";
    jsCss.buildStatus = "passed";
    jsCss.evidence = { ...(jsCss.evidence ?? {}), officialPreviewRoute: row.route, auditStatus: row.auditStatus, heading: row.heading, desktop: `.component-lab-cache/react-bits-evidence/official-previews/${row.screenshots.desktop}` };
  }
  item.visualEvidence = {
    status: "screenshot-captured-needs-visual-review",
    desktop: `.component-lab-cache/react-bits-evidence/official-previews/${row.screenshots.desktop}`,
    viewport: row.desktop?.viewport ?? null,
    source: "ReactBits' own local documentation app; official example and source, not a Flozio product screen.",
  };
  item.mobileEvidence = {
    status: "screenshot-captured-needs-visual-review",
    screenshot: `.component-lab-cache/react-bits-evidence/official-previews/${row.screenshots.mobileReduced}`,
    viewport: row.mobileReduced?.viewport ?? null,
    documentWidth: row.mobileReduced?.documentWidth ?? null,
    reducedMotionPreference: row.mobileReduced?.reducedMotion ?? null,
  };
  item.reducedMotionEvidence = {
    status: "preference-applied-needs-effect-review",
    preference: row.mobileReduced?.reducedMotion ? "prefers-reduced-motion: reduce" : null,
    sourceSignals: jsCss?.sourceSignals ?? null,
  };
  item.interactionEvidence = {
    status: "discovery-only",
    attempted: row.interaction?.attempted ?? [],
    frameChanged: row.interaction?.frameChanged ?? null,
    runningAnimationsAfter: row.interaction?.runningAnimationsAfter ?? null,
    note: row.interaction?.note ?? "Automated generic input is not a component-specific motion review.",
  };
}
catalog.previewSweep = {
  sourceCommit: audit.sourceCommit,
  updatedAt: audit.updatedAt,
  captured: byId.size,
  completeRoutes: captured,
  failedOrUnmatched: [...byId.values()].filter((row) => row.auditStatus !== "preview-rendered-needs-manual-motion-review").map((row) => ({ id: row.id, status: row.auditStatus, docsStatus: row.docsStatus, heading: row.heading, failure: row.failure ?? null, errors: row.errors })),
  note: "All route screenshots, generic input results, and mobile/reduced-motion captures are discovery evidence only; component-specific motion and visual decisions remain pending.",
};
catalog.counts.previewCaptured = captured;
catalog.counts.flavorsCompiledInDocs = catalog.items.reduce((sum, item) => sum + (item.variants?.filter((variant) => variant.previewStatus === "passed" && variant.buildStatus === "passed").length ?? 0), 0);
await fs.writeFile(catalogPath, `${JSON.stringify(catalog, null, 2)}\n`);
console.log(`Imported official preview evidence: ${captured}/${catalog.counts.freeComponentRecords} route previews; generic motion probes remain unverified.`);
