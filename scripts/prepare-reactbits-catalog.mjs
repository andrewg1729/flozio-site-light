import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const vendor = path.join(root, ".component-lab-cache/react-bits-source");
const outDir = path.join(root, "component-research/reactbits");
const outFile = path.join(outDir, "catalog.json");
const old = await fs.readFile(outFile, "utf8").then((x) => JSON.parse(x)).catch(() => null);
const requireVendor = createRequire(path.join(vendor, "package.json"));
const ts = requireVendor("typescript");
const [{ CATEGORIES }, { componentMetadata }] = await Promise.all([
  import(pathToFileURL(path.join(vendor, "src/constants/Categories.js"))),
  import(pathToFileURL(path.join(vendor, "src/constants/Information.js"))),
]);

const variants = ["JS-CSS", "JS-TW", "TS-CSS", "TS-TW"];
const variantDirs = {
  "JS-CSS": "src/content",
  "JS-TW": "src/tailwind",
  "TS-CSS": "src/ts-default",
  "TS-TW": "src/ts-tailwind",
};
const pkg = JSON.parse(await fs.readFile(path.join(vendor, "package.json"), "utf8"));
const git = (args) => execFileSync("git", ["-c", `safe.directory=${vendor.replaceAll("\\", "/")}`, "-C", vendor, ...args], { encoding: "utf8" }).trim();
const sourceCommit = git(["rev-parse", "HEAD"]);
const commitDate = git(["log", "-1", "--format=%cI"]);
const oldById = new Map((old?.items ?? []).map((entry) => [entry.id, entry]));
const metadataByRoute = new Map(Object.entries(componentMetadata).map(([key, value]) => [new URL(value.docsUrl).pathname, { key, value }]));
const categoryItems = CATEGORIES.filter((entry) => entry.name !== "Get Started").flatMap((category) =>
  category.subcategories.map((name) => {
    const pathName = `/${category.name.toLowerCase().replaceAll(" ", "-")}/${name.toLowerCase().replaceAll(" ", "-")}`;
    return { title: name, categoryTitle: category.name, pathName, source: metadataByRoute.get(pathName) ?? null };
  }),
);

async function walk(dir, base = dir) {
  const out = [];
  for (const entry of await fs.readdir(dir, { withFileTypes: true }).catch(() => [])) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(full, base)));
    else out.push({ full, rel: path.relative(vendor, full).replaceAll("\\", "/"), name: entry.name });
  }
  return out.sort((a, b) => a.rel.localeCompare(b.rel));
}

function staticJsxValue(node) {
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) return node.text;
  if (ts.isNumericLiteral(node)) return Number(node.text);
  if (node.kind === ts.SyntaxKind.TrueKeyword) return true;
  if (node.kind === ts.SyntaxKind.FalseKeyword) return false;
  if (node.kind === ts.SyntaxKind.NullKeyword) return null;
  if (ts.isPrefixUnaryExpression(node) && ts.isNumericLiteral(node.operand)) return node.operator === ts.SyntaxKind.MinusToken ? -Number(node.operand.text) : Number(node.operand.text);
  if (ts.isArrayLiteralExpression(node)) {
    const values = node.elements.map(staticJsxValue);
    return values.some((value) => value === undefined) ? undefined : values;
  }
  if (ts.isObjectLiteralExpression(node)) {
    const value = {};
    for (const property of node.properties) {
      if (!ts.isPropertyAssignment(property)) continue;
      const key = ts.isIdentifier(property.name) || ts.isStringLiteral(property.name) ? property.name.text : null;
      const nested = staticJsxValue(property.initializer);
      if (key && nested !== undefined) value[key] = nested;
    }
    return value;
  }
  return undefined;
}

function extractOfficialExampleProps(title, source) {
  if (!source) return {};
  const sourceFile = ts.createSourceFile("official-code-example.js", source.toString("utf8"), ts.ScriptTarget.Latest, true, ts.ScriptKind.JS);
  let usage = null;
  const findUsage = (node) => {
    if (ts.isPropertyAssignment(node) && ts.isIdentifier(node.name) && node.name.text === "usage") {
      if (ts.isNoSubstitutionTemplateLiteral(node.initializer)) usage = node.initializer.text;
    }
    ts.forEachChild(node, findUsage);
  };
  findUsage(sourceFile);
  if (!usage) return {};
  const jsxFile = ts.createSourceFile("official-usage.tsx", usage, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  let props = {};
  const findComponent = (node) => {
    if (ts.isJsxSelfClosingElement(node) || ts.isJsxOpeningElement(node)) {
      const tagName = node.tagName;
      if (ts.isIdentifier(tagName) && tagName.text === title) {
        for (const attribute of node.attributes.properties) {
          if (!ts.isJsxAttribute(attribute) || !ts.isIdentifier(attribute.name)) continue;
          if (!attribute.initializer) { props[attribute.name.text] = true; continue; }
          let valueNode = attribute.initializer;
          if (ts.isJsxExpression(valueNode)) valueNode = valueNode.expression;
          const value = valueNode ? staticJsxValue(valueNode) : undefined;
          if (value !== undefined) props[attribute.name.text] = value;
        }
      }
    }
    ts.forEachChild(node, findComponent);
  };
  findComponent(jsxFile);
  return props;
}

async function variantRecord(meta, variant, oldVariant) {
  const category = meta.category;
  const title = meta.name;
  const folder = path.join(vendor, variantDirs[variant], category, title);
  const files = await walk(folder);
  const hash = crypto.createHash("sha256");
  const imported = new Set();
  const externalDependencies = new Set();
  const eventHandlers = new Set();
  const eventListeners = new Set();
  const componentProps = new Set();
  const componentDefaults = {};
  let propsType = null;
  let sourceText = "";
  for (const file of files) {
    const bytes = await fs.readFile(file.full);
    hash.update(file.rel).update("\0").update(bytes).update("\0");
    if (!/\.[jt]sx?$/.test(file.name)) continue;
    const text = bytes.toString("utf8");
    sourceText += `\n${text}`;
    const importSource = ts.createSourceFile(file.rel, text, ts.ScriptTarget.Latest, true, file.name.endsWith("x") ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
    const addImport = (specifier) => {
      if (!specifier) return;
      imported.add(specifier);
      if (!specifier.startsWith(".") && !specifier.startsWith("/")) {
        externalDependencies.add(specifier.split("/").slice(0, specifier.startsWith("@") ? 2 : 1).join("/"));
      }
    };
    const collectImports = (node) => {
      if ((ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) && node.moduleSpecifier && ts.isStringLiteral(node.moduleSpecifier)) {
        addImport(node.moduleSpecifier.text);
      }
      if (ts.isCallExpression(node)) {
        const argument = node.arguments[0];
        if (argument && ts.isStringLiteral(argument) && (node.expression.kind === ts.SyntaxKind.ImportKeyword || (ts.isIdentifier(node.expression) && node.expression.text === "require"))) {
          addImport(argument.text);
        }
      }
      ts.forEachChild(node, collectImports);
    };
    collectImports(importSource);
    for (const match of text.matchAll(/\b(on[A-Z][A-Za-z0-9_]*)\s*(?:=|:)/g)) eventHandlers.add(match[1]);
    for (const match of text.matchAll(/addEventListener\s*\(\s*["'`]([^"'`]+)["'`]/g)) eventListeners.add(match[1]);
  }
  const mainFile = files.find((file) => path.parse(file.name).name === title && /\.[jt]sx?$/.test(file.name));
  if (mainFile) {
    const text = await fs.readFile(mainFile.full, "utf8");
    const scriptKind = mainFile.name.endsWith(".tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.JSX;
    const sourceFile = ts.createSourceFile(mainFile.rel, text, ts.ScriptTarget.Latest, true, scriptKind);
    const collect = (parameter) => {
      if (!parameter || !ts.isObjectBindingPattern(parameter.name)) return;
      if (parameter.type) propsType = parameter.type.getText(sourceFile);
      for (const element of parameter.name.elements) {
        if (element.dotDotDotToken) continue;
        const name = element.propertyName ?? element.name;
        if (ts.isIdentifier(name) || ts.isStringLiteral(name)) {
          componentProps.add(name.text);
          if (element.initializer) componentDefaults[name.text] = element.initializer.getText(sourceFile);
        }
      }
    };
    const visit = (node) => {
      if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && node.name.text === title && node.initializer) {
        let implementation = node.initializer;
        // Components may be exported through memo/forwardRef or another
        // one-argument wrapper; inspect the wrapped function's real props.
        while (ts.isCallExpression(implementation) && implementation.arguments.length > 0) {
          const wrapped = implementation.arguments[0];
          if (!ts.isArrowFunction(wrapped) && !ts.isFunctionExpression(wrapped)) break;
          implementation = wrapped;
        }
        if (ts.isArrowFunction(implementation) || ts.isFunctionExpression(implementation)) collect(implementation.parameters[0]);
      }
      if (ts.isFunctionDeclaration(node) && node.name?.text === title) collect(node.parameters[0]);
      ts.forEachChild(node, visit);
    };
    visit(sourceFile);
  }
  const oldRecord = oldVariant ?? {};
  const flavorPreviewQuery = mainFile ? new URLSearchParams({ source: mainFile.rel, id: title, flavor: variant }).toString() : null;
  return {
    id: `${meta.name.toLowerCase()}/${variant.toLowerCase()}`,
    name: meta.name,
    flavor: variant,
    sourcePath: `${variantDirs[variant]}/${category}/${title}`,
    sourceFiles: files.map((file) => file.rel),
    localFlavorPreviewRoute: flavorPreviewQuery ? `http://localhost:38475/research/flavor-harness.html?${flavorPreviewQuery}` : null,
    sourceSha256: hash.digest("hex"),
    imports: [...imported].sort(),
    dependencies: [...externalDependencies].sort(),
    propNames: [...componentProps].sort(),
    propDefaults: componentDefaults,
    propsType,
    propsExtraction: componentProps.size ? "TypeScript AST from component's declared destructured props" : "not-found-or-not-destructured; inspect source manually",
    sourceEventHandlers: [...eventHandlers].sort(),
    sourceEventListeners: [...eventListeners].sort(),
    sourceSignals: {
      cssAnimation: /@keyframes|animation\s*:/i.test(sourceText),
      transition: /transition\s*:/i.test(sourceText),
      requestAnimationFrame: /requestAnimationFrame/.test(sourceText),
      canvasOrWebgl: /<canvas|WebGL|WebGLRenderer|ShaderMaterial|\b(gl\.|gl,)/i.test(sourceText),
      pointerEvents: /pointer|mouse|touch|wheel|scroll/i.test(sourceText),
      reducedMotionCheck: /prefers-reduced-motion|useReducedMotion|reducedMotion/i.test(sourceText),
      viewportObserver: /IntersectionObserver/.test(sourceText),
      resizeObserver: /ResizeObserver/.test(sourceText),
      timer: /\b(?:setInterval|setTimeout)\s*\(/.test(sourceText),
      gsap: /\bgsap\./.test(sourceText),
      motionLibrary: /from\s*["'](?:motion|framer-motion)["']/.test(sourceText),
    },
    previewStatus: oldRecord.previewStatus ?? "pending",
    buildStatus: oldRecord.buildStatus ?? "pending",
    motionStatus: oldRecord.motionStatus ?? "pending",
    mobileStatus: oldRecord.mobileStatus ?? "pending",
    reducedMotionStatus: oldRecord.reducedMotionStatus ?? "pending",
    flavorAudit: oldRecord.flavorAudit ?? null,
    evidence: oldRecord.evidence ?? null,
    notes: oldRecord.notes ?? [],
  };
}

const items = [];
for (const entry of categoryItems) {
  if (!entry.source) {
    items.push({
      id: `reactbits/${entry.pathName.replaceAll("/", "-")}`,
      title: entry.title,
      category: entry.categoryTitle,
      itemKind: "listed-route",
      availability: "route-without-metadata",
      docsUrl: `https://reactbits.dev${entry.pathName}`,
      variants: [],
      reviewStatus: "blocked",
      blocker: "Listed in the official source navigation but no matching component metadata route was found in the pinned repo.",
    });
    continue;
  }
  const { key, value: meta } = entry.source;
  const allowedVariants = meta.variants ?? variants;
  const previous = oldById.get(`reactbits/${key}`);
  const demoSourcePath = `src/demo/${meta.category}/${meta.name}Demo.jsx`;
  const demoSource = await fs.readFile(path.join(vendor, demoSourcePath)).catch(() => null);
  const codeExampleSourcePath = `src/constants/code/${meta.category}/${meta.name[0].toLowerCase()}${meta.name.slice(1)}Code.js`;
  const codeExampleSource = await fs.readFile(path.join(vendor, codeExampleSourcePath)).catch(() => null);
  const officialExampleProps = extractOfficialExampleProps(meta.name, codeExampleSource);
  const component = {
    id: `reactbits/${key}`,
    title: meta.name,
    category: entry.categoryTitle,
    sourceCategory: meta.category,
    itemKind: "component",
    availability: meta.hidden ? "hidden-source-record" : "free-public",
    license: "MIT + Commons Clause v1.0",
    docsUrl: meta.docsUrl,
    videoUrl: meta.videoUrl ? `https://reactbits.dev${meta.videoUrl}` : null,
    sourceVersion: sourceCommit,
    sourceCommitDate: commitDate,
    description: meta.description,
    added: meta.added ?? null,
    updated: meta.updates ?? [],
    officialTags: meta.tags ?? [],
    variants: [],
    localPreviewRoute: `http://localhost:38475${new URL(meta.docsUrl).pathname}`,
    officialExampleSourcePath: demoSourcePath,
    officialExampleSourceSha256: demoSource ? crypto.createHash("sha256").update(demoSource).digest("hex") : null,
    officialExampleSourceStatus: demoSource ? "present" : "missing-needs-investigation",
    officialCodeExampleSourcePath: codeExampleSourcePath,
    officialCodeExampleSourceSha256: codeExampleSource ? crypto.createHash("sha256").update(codeExampleSource).digest("hex") : null,
    officialCodeExampleSourceStatus: codeExampleSource ? "present" : "missing-needs-investigation",
    officialExamplePropsFromCode: previous?.officialExamplePropsFromCode ?? officialExampleProps,
    officialExamplePropsOverride: previous?.officialExamplePropsOverride ?? null,
    officialExampleProps: previous?.officialExamplePropsOverride ?? officialExampleProps,
    reviewStatus: previous?.reviewStatus ?? "inventory-confirmed",
    descriptionPlain: previous?.descriptionPlain ?? null,
    motion: previous?.motion ?? null,
    fit: previous?.fit ?? null,
    searchTags: previous?.searchTags ?? [],
    candidateTagEvidence: previous?.candidateTagEvidence ?? null,
    visualEvidence: previous?.visualEvidence ?? null,
    videoMotionEvidence: previous?.videoMotionEvidence ?? null,
    mobileEvidence: previous?.mobileEvidence ?? null,
    reducedMotionEvidence: previous?.reducedMotionEvidence ?? null,
    touchEvidence: previous?.touchEvidence ?? null,
    interactionEvidence: previous?.interactionEvidence ?? null,
    reviewNotes: previous?.reviewNotes ?? [],
    sourceFirstReview: previous?.sourceFirstReview ?? null,
  };
  for (const variant of allowedVariants) component.variants.push(await variantRecord(meta, variant, previous?.variants?.find((v) => v.flavor === variant)));
  items.push(component);
}

const hidden = Object.entries(componentMetadata)
  .filter(([, meta]) => meta.hidden)
  .map(([key, meta]) => ({
    id: `reactbits/${key}`,
    title: meta.name,
    category: meta.category,
    itemKind: "hidden-metadata-record",
    availability: "hidden-from-public-nav",
    docsUrl: meta.docsUrl,
    description: meta.description,
    sourceVersion: sourceCommit,
    reviewStatus: oldById.get(`reactbits/${key}`)?.reviewStatus ?? "excluded-from-public-free-denominator",
    notes: ["Present in the official metadata but hidden from the public navigation. Reconcile its public availability before changing this disposition."],
  }));

const catalog = {
  library: "ReactBits",
  officialHomepage: "https://reactbits.dev/",
  officialRepository: "https://github.com/DavidHDev/react-bits",
  inventorySource: "Pinned official repository: src/constants/Categories.js and src/constants/Information.js",
  inventoryRetrievedAt: new Date().toISOString(),
  sourceCommit,
  sourceCommitDate: commitDate,
  license: "MIT + Commons Clause v1.0",
  licenseUrl: "https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md",
  scope: "Free public React components only; Pro blocks, app UI, templates, and tools are excluded.",
  sourceCheckout: ".component-lab-cache/react-bits-source (gitignored; do not commit source or assets)",
  sourcePackage: { name: pkg.name, version: pkg.version, dependencies: Object.keys(pkg.dependencies ?? {}).length },
  counts: {
    officialPublicNavigationEntries: categoryItems.length,
    entriesMatchedToMetadata: items.filter((item) => item.itemKind === "component").length,
    listedRoutesWithoutMetadata: items.filter((item) => item.availability === "route-without-metadata").length,
    hiddenMetadataRecords: hidden.length,
    freeComponentRecords: items.filter((item) => item.itemKind === "component" && item.availability === "free-public").length,
    publishedFlavors: items.reduce((sum, item) => sum + (item.variants?.length ?? 0), 0),
    reviewedComponents: items.filter((item) => item.reviewStatus === "reviewed").length,
    reviewedFlavors: items.reduce((sum, item) => sum + item.variants.filter((variant) => variant.previewStatus === "passed" && variant.buildStatus === "passed" && variant.motionStatus === "passed" && variant.mobileStatus === "passed" && variant.reducedMotionStatus === "passed").length, 0),
    sourceFirstReviewedComponents: items.filter((item) => ["source-screened", "source-and-live-reviewed"].includes(item.sourceFirstReview?.status)).length,
    sourceOrDeepSemanticCoverage: items.filter((item) => item.sourceFirstReview || item.reviewStatus === "reviewed").length,
    previewRoutesCaptured: items.filter((item) => Boolean(item.visualEvidence?.desktop)).length,
    flavorRecordsCaptured: old?.counts?.flavorRecordsCaptured ?? 0,
    flavorsCompiledAndMounted: old?.counts?.flavorsCompiledAndMounted ?? 0,
    paidItems: "Pro material is cataloged separately by the vendor and excluded from the user's free-only scope.",
  },
  officialMarketingCounts: { textAnimations: 33, animations: 38, components: 48, micro: 34, backgrounds: 63, sum: 216 },
  reconciliation: [
    "The pinned public navigation currently defines 217 entries (33 + 38 + 48 + 35 + 63), one more than the README's Marketing table (33 + 38 + 48 + 34 + 63 = 216).",
    "Metadata has one additional hidden record (Backgrounds/EvilEye), kept separately from the visible free denominator.",
  ],
  previewSweep: old?.previewSweep ?? null,
  flavorSweep: old?.flavorSweep ?? null,
  videoFrameSweep: old?.videoFrameSweep ?? null,
  touchSweep: old?.touchSweep ?? null,
  items,
  hidden,
};
await fs.mkdir(outDir, { recursive: true });
await fs.writeFile(outFile, `${JSON.stringify(catalog, null, 2)}\n`);
const guide = [
  "# ReactBits free component guide",
  "",
  `Pinned source: [${sourceCommit.slice(0, 12)}](https://github.com/DavidHDev/react-bits/tree/${sourceCommit}) (${commitDate.slice(0, 10)}). License: [MIT + Commons Clause](https://github.com/DavidHDev/react-bits/blob/${sourceCommit}/LICENSE.md).`,
  "",
  `The pinned public navigation has ${catalog.counts.officialPublicNavigationEntries} component pages and ${catalog.counts.publishedFlavors} source flavors (JS/CSS, JS/Tailwind, TS/CSS, TS/Tailwind). The README table advertises 216; this source snapshot has 217 visible entries because Micro has 35. One hidden metadata record, Backgrounds/EvilEye, is tracked separately. The catalog includes exact paths, SHA-256 hashes, imports, source signals, local docs routes, and review evidence for each published flavor. Vendor source and dependencies stay under the gitignored local ReactBits source checkout; browser screenshots and audit logs stay in the separate gitignored .component-lab-cache/react-bits-evidence/ cache.`,
  "",
  "Run `npm run dev` to launch the local docs app on [http://localhost:38475/get-started/index](http://localhost:38475/get-started/index). Each component page has a live preview, controls, and source tabs. The page demos and sample content belong to ReactBits and are not Flozio product UI or data.",
  "",
  "## Coverage",
  "",
  `Context and fit records cover ${catalog.counts.sourceOrDeepSemanticCoverage}/${catalog.counts.freeComponentRecords} components when source-first records are combined with fully reviewed entries. ${catalog.counts.sourceFirstReviewedComponents} have the newer source-first record; ${catalog.counts.reviewedComponents} meet the full source/live interaction, responsive, and reduced-motion review standard.`,
  "",
  "## Review status",
  "",
  "Inventory and exact source hashes have been collected. A row is not complete until source/examples, live preview, real interaction/motion, mobile and reduced-motion behavior, evidence, and Flozio fit/tags are individually recorded. Use `component-research/reactbits/catalog.json` as the authoritative status record; `TODO.md` remains unchecked until all 217 component pages and their published flavors are complete.",
  "",
  "## Search index",
  "",
  "Search by component name, category, official description, or existing tags. Rows tagged `reviewStatus: reviewed` can be treated as complete. All other rows must be verified in the live preview before recommendation.",
  "",
  ...items.filter((item) => item.itemKind === "component").map((item) => {
    const slug = item.id.replace("reactbits/", "");
    const status = item.reviewStatus === "reviewed" ? "reviewed" : item.reviewStatus.replaceAll("-", " ");
    const tags = item.searchTags.length ? item.searchTags.join(", ") : "tags pending";
    const fit = item.sourceFirstReview?.fit ? `${item.sourceFirstReview.fit.flozio}: ${item.sourceFirstReview.fit.flozioReason}` : item.fit?.judgment ? `${item.fit.judgment}: ${item.fit.reason}` : "Flozio fit pending review";
    const flavors = item.variants.map((variant) => "[" + variant.flavor + "](" + variant.localFlavorPreviewRoute + ") (build " + variant.buildStatus + "; preview " + variant.previewStatus + ")").join(", ");
    const motion = item.motion?.observed ?? item.motion?.summary ?? item.motion?.inferredSummary ?? "pending source and live interaction review";
    const siteUse = item.sourceFirstReview?.siteUse
      ? "\n- General site use: " + item.sourceFirstReview.siteUse.goodContext + " Avoid: " + item.sourceFirstReview.siteUse.poorContext + " Content needed: " + item.sourceFirstReview.siteUse.contentRequirements.join(", ")
      : "";
    const video = item.videoMotionEvidence
      ? item.reviewStatus === "reviewed"
        ? `; official clip: ${item.videoMotionEvidence.distinctFrameCount}/3 sampled frames differ (supplemental reference; triggers documented above)`
        : `; official clip: ${item.videoMotionEvidence.distinctFrameCount}/3 sampled frames differ, trigger review pending`
      : "";
    const entry = [
      "### " + item.title,
      "",
      "- Category: " + item.category,
      "- What it does: " + (item.descriptionPlain ?? item.description),
      "- Motion and trigger: " + motion + video,
      "- Flozio fit: " + fit,
      ...(siteUse ? [siteUse.trimStart()] : []),
      "- Search tags: " + tags,
      "- Status: " + status,
      "- Variants: " + flavors,
      "- [Official docs](" + item.docsUrl + ") ?? [Local preview](" + item.localPreviewRoute + ") ?? source key: " + slug,
    ].join("\n");
    return entry;
  }),
  "",
  "## Hidden and excluded inventory",
  "",
  ...hidden.map((item) => "- **" + item.title + "** (" + item.id + "): " + item.availability + "; tracked separately from the public free denominator."),
  "",
].join("\n");
await fs.writeFile(path.join(root, "REACTBITS_COMPONENT_GUIDE.md"), guide);
console.log(`ReactBits inventory: ${catalog.counts.freeComponentRecords} visible free components, ${catalog.counts.publishedFlavors} published source flavors, ${hidden.length} hidden metadata record(s), ${catalog.counts.listedRoutesWithoutMetadata} navigation mismatch(es).`);
