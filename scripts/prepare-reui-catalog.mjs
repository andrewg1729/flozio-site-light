import { createHash } from "node:crypto";
import { readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourceRoot = path.join(projectRoot, ".component-lab-cache", "reui-source");
const registryRoot = path.join(sourceRoot, "registry-reui");
const metadata = JSON.parse(
  await readFile(path.join(registryRoot, "_meta", "components", "registry.json"), "utf8"),
);
const outputDir = path.join(projectRoot, "component-research", "reui");
let previousItems = new Map();
let previousCatalog = {};
try {
  previousCatalog = JSON.parse(await readFile(path.join(outputDir, "catalog.json"), "utf8"));
  previousItems = new Map((previousCatalog.examples ?? []).map((item) => [item.id, item]));
} catch {
  // First inventory run.
}

async function filesUnder(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map((entry) => {
      const target = path.join(dir, entry.name);
      return entry.isDirectory() ? filesUnder(target) : [target];
    }),
  );
  return nested.flat();
}

async function sha256(file) {
  return createHash("sha256").update(await readFile(file)).digest("hex");
}

const examplesByBase = new Map();
for (const base of ["base", "radix"]) {
  const dir = path.join(registryRoot, "bases", base, "components");
  for (const file of await filesUnder(dir)) {
    if (!file.endsWith(".tsx")) continue;
    const relative = path.relative(path.join(registryRoot, "bases", base, "components"), file);
    const key = relative.replaceAll("\\", "/");
    examplesByBase.set(key, { ...(examplesByBase.get(key) ?? {}), [base]: file });
  }
}

const categories = new Map(metadata.categories.map((category) => [category.name, category]));
const examples = await Promise.all(
  [...examplesByBase.entries()]
    .sort(([a], [b]) => {
      const [aCategory, aName] = a.split("/");
      const [bCategory, bName] = b.split("/");
      const categoryOrder = metadata.categories.findIndex((item) => item.name === aCategory)
        - metadata.categories.findIndex((item) => item.name === bCategory);
      return categoryOrder || aName.localeCompare(bName, undefined, { numeric: true });
    })
    .map(async ([relativePath, pair]) => {
      const parts = relativePath.split("/");
      const categoryKey = parts[0];
      const id = relativePath.replace(/\.tsx$/, "");
      const previous = previousItems.get(id) ?? {};
      return {
        ...previous,
        id,
        category: categoryKey,
        categoryLabel: categories.get(categoryKey)?.label ?? categoryKey,
        officialUrl: `https://reui.io/components/${categoryKey}`,
        sourcePaths: Object.fromEntries(
          await Promise.all(
            ["base", "radix"].map(async (base) => [
              base,
              pair[base] ? path.relative(projectRoot, pair[base]).replaceAll("\\", "/") : null,
            ]),
          ),
        ),
        sourceSha256: Object.fromEntries(
          await Promise.all(
            ["base", "radix"].map(async (base) => [base, pair[base] ? await sha256(pair[base]) : null]),
          ),
        ),
        flavorComparison: previous.flavorComparison ?? "pending",
        sourceReview: previous.sourceReview ?? "pending",
        liveVerification: previous.liveVerification ?? "not-performed",
        summary: previous.summary ?? null,
        appearance: previous.appearance ?? null,
        interactionAndMotion: previous.interactionAndMotion ?? null,
        propsAndDefaults: previous.propsAndDefaults ?? null,
        dependenciesAndAssets: previous.dependenciesAndAssets ?? null,
        limitations: previous.limitations ?? null,
        flozioFit: previous.flozioFit ?? null,
        tags: previous.tags ?? [],
      };
    }),
);

const catalog = {
  library: "ReUI",
  officialHomepage: "https://reui.io/components",
  officialRepository: "https://github.com/keenthemes/reui",
  retrievedAt: new Date().toISOString().slice(0, 10),
  sourceRevision: "067aa0dc7f8bbfec1cd76fc5ad31f842be5f569a",
  repositoryLicense: "MIT",
  sourceRoot: ".component-lab-cache/reui-source/",
  counts: {
    publishedRegistryExamples: metadata.totalComponents,
    inventoriedExamples: examples.length,
    categoryCount: metadata.categories.length,
    pairedBaseAndRadixSources: examples.filter((item) => item.sourcePaths.base && item.sourcePaths.radix).length,
    sourceReviewedItems: examples.filter((item) => item.sourceReview === "complete").length,
    flavorComparisonsComplete: examples.filter((item) => item.flavorComparison === "complete").length,
    liveVerifiedItems: 0,
    sharedImplementationAuditsComplete: (previousCatalog.sharedImplementationAudits ?? []).filter((item) => item.status === "complete").length,
    sharedImplementationAuditsPending: Math.max(0, 9 - (previousCatalog.sharedImplementationAudits ?? []).filter((item) => item.status === "complete").length),
  },
  reviewCursor: {
    phase: examples.every((item) => item.sourceReview === "complete") ? "source-complete" : "source-review-in-progress",
    nextItem: examples.find((item) => item.sourceReview !== "complete")?.id ?? null,
    note: "Read and compare every paired source; source snapshot only, not a completion claim.",
  },
  sharedImplementationAudits: previousCatalog.sharedImplementationAudits ?? [],
  sharedAuditCursor: previousCatalog.sharedAuditCursor ?? "data-grid",
  categories: metadata.categories,
  examples,
};

await import("node:fs/promises").then(({ mkdir }) => mkdir(outputDir, { recursive: true }));
await writeFile(path.join(outputDir, "catalog.json"), `${JSON.stringify(catalog, null, 2)}\n`);
console.log(`Wrote ${examples.length} paired examples across ${metadata.categories.length} categories.`);
