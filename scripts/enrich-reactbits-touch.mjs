import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const catalogPath = path.join(root, "component-research/reactbits/catalog.json");
const auditPath = path.join(root, ".component-lab-cache/react-bits-evidence/touch-discovery.json");
const catalog = JSON.parse(await fs.readFile(catalogPath, "utf8"));
const audit = JSON.parse(await fs.readFile(auditPath, "utf8"));
if (audit.sourceCommit !== catalog.sourceCommit) throw new Error("Touch discovery and catalog source commits differ.");
const byId = new Map(audit.items.map((item) => [item.id, item]));
for (const item of catalog.items.filter((entry) => entry.itemKind === "component")) {
  const row = byId.get(item.id);
  if (!row) continue;
  item.touchEvidence = {
    status: row.status,
    route: row.route,
    expectedTouchOrPointerFromSourceSignals: row.expectedTouchOrPointer,
    viewport: row.viewport ?? { width: 390, height: 844 },
    documentWidth: row.documentWidth ?? null,
    target: row.target ?? null,
    tap: row.tap ?? null,
    runtimeError: row.runtimeError ?? null,
    failure: row.failure ?? null,
    note: row.note ?? "Generic touch discovery only; use the component's documented gesture for a motion review.",
  };
}
const issues = audit.items.filter((item) => item.status !== "touch-probed-discovery-only");
catalog.touchSweep = {
  sourceCommit: audit.sourceCommit,
  captured: audit.items.length,
  expected: catalog.counts.freeComponentRecords,
  touchProbedDiscoveryOnly: audit.items.filter((item) => item.status === "touch-probed-discovery-only").length,
  issues: issues.map((item) => ({ id: item.id, status: item.status, runtimeError: item.runtimeError ?? null, failure: item.failure ?? null })),
  updatedAt: audit.updatedAt,
  note: "Coordinate taps are broad discovery evidence, not component-specific gestures or motion verification.",
};
await fs.writeFile(catalogPath, `${JSON.stringify(catalog, null, 2)}\n`);
console.log(`Imported touch discovery evidence: ${catalog.touchSweep.touchProbedDiscoveryOnly}/${catalog.touchSweep.expected} clean probes; ${issues.length} rows need investigation.`);
