import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const catalogPath = path.join(root, "component-research/reactbits/catalog.json");
const catalog = JSON.parse(await fs.readFile(catalogPath, "utf8"));
const audit = JSON.parse(await fs.readFile(path.join(root, ".component-lab-cache/react-bits-evidence/flavor-audit.json"), "utf8"));
if (audit.sourceCommit !== catalog.sourceCommit) throw new Error("Flavor audit and catalog source commits differ.");
const byId = new Map(audit.items.map((item) => [item.id, item]));
let mounted = 0;
for (const component of catalog.items.filter((item) => item.itemKind === "component")) {
  const row = byId.get(component.id);
  if (!row) continue;
  for (const result of row.flavors) {
    const variant = component.variants.find((candidate) => candidate.id === result.id);
    if (!variant) continue;
    variant.flavorAudit = {
      status: result.status,
      sourceFile: result.sourceFile,
      sourceSha256: result.sourceSha256,
      screenshot: `.component-lab-cache/react-bits-evidence/flavors/${result.screenshot}`,
      metrics: result.metrics,
      error: result.runtimeError ?? result.failure ?? null,
    };
    if (result.status === "compiled-and-mounted") {
      mounted++;
      variant.buildStatus = "passed";
      variant.previewStatus = "passed";
    } else if (result.status === "needs-investigation" || result.status === "failed-needs-investigation") {
      variant.buildStatus = "needs-investigation";
      variant.notes = [...new Set([...(variant.notes ?? []), `Flavor harness needs investigation: ${result.runtimeError ?? result.failure ?? "module did not load"}`])];
    }
  }
}
catalog.flavorSweep = {
  sourceCommit: audit.sourceCommit,
  updatedAt: audit.updatedAt,
  componentsWithFlavorRecords: byId.size,
  mountedFlavors: mounted,
  expectedFlavors: catalog.counts.publishedFlavors,
  note: "Default-argument import/mount checks compile the four real source flavors. They do not prove parity with the official configured example or verify component-specific motion.",
};
catalog.counts.flavorRecordsCaptured = [...byId.values()].reduce((sum, item) => sum + item.flavors.length, 0);
catalog.counts.flavorsCompiledAndMounted = mounted;
await fs.writeFile(catalogPath, `${JSON.stringify(catalog, null, 2)}\n`);
console.log(`Imported flavor evidence: ${catalog.counts.flavorRecordsCaptured}/${catalog.counts.publishedFlavors} checked; ${mounted} compiled and mounted.`);
