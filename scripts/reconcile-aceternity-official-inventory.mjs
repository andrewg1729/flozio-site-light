import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const catalogPath = path.join(root, "component-research/aceternity/catalog.json");
const htmlPath = path.join(root, ".component-lab-cache/aceternity/ai-recommendations.html");
const catalog = JSON.parse(await fs.readFile(catalogPath, "utf8"));
const html = await fs.readFile(htmlPath, "utf8");
const jsonLdBlocks = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
  .map((match) => JSON.parse(match[1]));
const official = jsonLdBlocks.flatMap((value) => value["@graph"] ?? value.hasPart ?? [value])
  .filter((value) => value["@type"] === "SoftwareSourceCode");
const unescape = (value) => value.replace(/&amp;/g, "&").replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const articles = [...html.matchAll(/<article\b[\s\S]*?<\/article>/g)].map(([article]) => {
  const name = article.match(/<dt[^>]*>Component Name<\/dt>\s*<dd[^>]*>([^<]+)<\/dd>/)?.[1]?.trim();
  const blockSlug = article.match(/<dt[^>]*>Block Slug<\/dt>\s*<dd[^>]*>([^<]+)<\/dd>/)?.[1]?.trim();
  const categories = article.match(/<dt[^>]*>Categories<\/dt>\s*<dd[^>]*>([\s\S]*?)<\/dd>/)?.[1] ?? "";
  return {
    name: name ?? blockSlug,
    title: unescape(article.match(/itemProp="name">([^<]+)</)?.[1] ?? ""),
    description: unescape(article.match(/itemProp="description">([^<]+)</)?.[1] ?? ""),
    categories: [...categories.matchAll(/<span[^>]*>([^<]+)<\/span>/g)].map((match) => unescape(match[1]).trim().toLowerCase()),
    docsUrl: article.match(/itemProp="url" href="([^"]+)"/)?.[1] ?? null,
  };
}).filter((value) => value.name);
const articleByName = new Map(articles.map((value) => [value.name, value]));
const articleByTitle = new Map(articles.map((value) => [value.title, value]));
const originalByName = new Map(catalog.items.map((item) => [`${item.officialTier ?? "legacy"}::${item.name}`, item]));
const normalized = official.map((item) => {
  const tier = item.tier ?? "unknown";
  const officialName = item.name;
  const titleSlug = tier === "pro-block" ? officialName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") : null;
  const article = articleByName.get(titleSlug ?? officialName) ?? articleByTitle.get(officialName);
  const name = tier === "pro-template"
    ? officialName.split("/").at(-1)
    : (tier === "pro-block" ? article?.name ?? titleSlug : officialName);
  const old = originalByName.get(`${tier}::${name}`) ?? originalByName.get(`legacy::${name}`);
  const isBlockCategory = tier === "pro" && officialName.startsWith("/blocks/");
  const kind = tier === "free" ? "component" : isBlockCategory ? "block-category" : tier === "pro" ? "component" : tier === "pro-template" ? "template" : tier === "pro-block" ? "block" : "unknown";
  const blockCategoryPath = (article?.categories?.[0] ?? item.category ?? "")
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const url = isBlockCategory
    ? `https://ui.aceternity.com${officialName}`
    : tier === "pro-template"
      ? `https://ui.aceternity.com${officialName}`
      : article?.docsUrl ?? item.url ?? old?.docsUrl ?? (tier === "pro-block" && blockCategoryPath
      ? `https://ui.aceternity.com/blocks/${blockCategoryPath}/${name}`
      : tier === "free" || tier === "pro"
        ? `https://ui.aceternity.com/components/${name}`
        : null);
  const paid = tier !== "free";
  return {
    ...(old ?? {}),
    id: isBlockCategory
      ? `aceternity/category${officialName}`
      : tier === "pro-block"
        ? `aceternity/block/${name}`
        : tier === "pro-template"
          ? `aceternity/template/${name}`
          : old?.id ?? `aceternity/${name}`,
    name,
    title: article?.title || old?.title || (tier === "pro-block" ? officialName : name.split("-").map((part) => part[0]?.toUpperCase() + part.slice(1)).join(" ")),
    description: article?.description || item.description || old?.description || "Official item listed in Aceternity's AI recommendations; public description metadata was not provided.",
    kind,
    docsUrl: url,
    registryUrl: old?.registryUrl ?? null,
    dependencies: item.dependencies ?? old?.dependencies ?? [],
    officialCategories: article?.categories ?? (item.category ? [item.category.toLowerCase()] : old?.officialCategories ?? []),
    officialTier: tier,
    officialName,
    availability: isBlockCategory ? "pro-block-category-not-individual-component" : paid ? "paid-source-access-required-not-imported" : "free-public-component-registry",
    licenseStatus: paid ? "official-license-applies-source-access-required-redistribution-restricted" : (old?.licenseStatus ?? "official-aceternity-license-reviewed-local-only-source"),
    sourceStatus: old?.sourceStatus ?? (paid ? "not-imported-paid-access-required" : "official-source-not-located-in-registry-cache"),
    reviewStatus: isBlockCategory ? "category-not-component-source-record" : paid ? "blocked-paid-source-access-required" : (old?.reviewStatus === "blocked-paid-source-access-required" ? "discovered" : (old?.reviewStatus ?? "discovered")),
    fit: paid ? "unreviewed-paid-access-required" : (old?.fit ?? "unreviewed"),
    officialDescription: item.description ?? article?.description ?? old?.description ?? null,
    officialDependencies: item.dependencies ?? old?.dependencies ?? [],
    review: isBlockCategory ? {
      status: "category-not-component-source-record",
      sourceRead: false,
      visualInspected: false,
      motionInspected: false,
      variants: [],
      motionSignals: [],
      reviewNotes: ["The official AI catalog labels this /blocks/ index entry as tier pro, while listing it among 23 Pro components. Its path identifies a block-category page, not an individual component source; it is retained as a taxonomy record and not counted as a component preview."],
    } : paid ? {
      status: "blocked-paid-source-access-required",
      sourceRead: false,
      visualInspected: false,
      motionInspected: false,
      variants: [],
      motionSignals: [],
      reviewNotes: [tier === "pro-template"
        ? `Listed in the official AI catalog and linked to its public details page (${url}). The page exposes metadata and screenshot links, while the full template download/source requires authorized purchase/access.`
        : `Listed in the official AI catalog and linked to its public details page (${url}). The page exposes descriptive metadata, but the paid implementation source requires authorized purchase/access before source, preview, and motion review.`],
    } : old?.review,
    searchTags: [...new Set([...(old?.searchTags ?? []), ...(article?.categories ?? []), ...(paid ? ["access:paid", "review:blocked-paid-access"] : [])])].sort(),
    officialDocsUrl: url,
    officialSourceRecord: true,
  };
});
const officialNames = new Set(normalized.map((item) => item.name));
const registryOnlyRecords = catalog.items.filter((item) => !item.officialSourceRecord && !officialNames.has(item.name));
const currentExplorePages = [
  { name: "saas-landing-page", title: "SaaS Landing Page", description: "A full landing page for Folio, a research repository, with a tool-hub hero, features, how it works, testimonials, pricing, FAQ, CTA, and footer." },
  { name: "meeting-notes-landing-page", title: "Meeting Notes Landing Page", description: "A full landing page for Parley, a Mac meeting-notes app, with a tabbed app-window hero, animated features, how it works, devices, team, CTA, logo wall, and footer." },
  { name: "inference-landing-page", title: "Inference Landing Page", description: "A dark landing page for Kestrel, an AI inference platform, with a dashboard hero, draggable workflow canvas, global network map, code demo, model catalog, pricing, CTA, and footer." },
  { name: "product-landing-page", title: "Product Landing Page", description: "A light and dark landing page for Marquee, a design tool, with a live canvas hero, logo cloud, features, handoff, review comments, testimonial, pricing, CTA, and footer." },
].map((page) => ({
  id: `aceternity/page/${page.name}`,
  ...page,
  kind: "page",
  officialTier: "paid-page",
  officialSourceRecord: true,
  docsUrl: `https://ui.aceternity.com/pages/${page.name}`,
  officialDocsUrl: `https://ui.aceternity.com/pages/${page.name}`,
  availability: "official-explore-page-paid-all-access-source-required",
  licenseStatus: "official-license-applies-source-access-required-redistribution-restricted",
  sourceStatus: "not-imported-paid-page-access-required",
  reviewStatus: "blocked-paid-source-access-required",
  fit: "unreviewed-paid-access-required",
  review: {
    status: "blocked-paid-source-access-required",
    sourceRead: false,
    visualInspected: false,
    motionInspected: false,
    variants: [],
    motionSignals: [],
    reviewNotes: ["Listed in the current official Explore Pages collection. Its page documentation says the preview, source files, and CLI install are available with All-Access; no licensed source access is present in this workspace."],
  },
  searchTags: ["access:paid", "kind:full-page", "review:blocked-paid-access"],
}));
const currentExplorePageNames = new Set(currentExplorePages.map((item) => item.name));
const remainingRegistryOnlyRecords = registryOnlyRecords.filter((item) => !currentExplorePageNames.has(item.name));
const publicExampleDefinitions = [
  { name: "cards-demo-1", title: "Background Overlay Card Example", docsUrl: "https://ui.aceternity.com/components/cards-free", description: "A photographic card swaps its still background for an animated GIF on hover and adds a dark overlay.", category: "cards", searchTags: ["visual:photographic-card", "motion:hover-image-swap", "content:approved-imagery", "flozio:conditional-brand-story"], fit: "conditional", reason: "The hover image change can add life to an approved story card, but its specific value depends on real photography and does not explain a sales workflow." },
  { name: "cards-demo-2", title: "Content Card Example", docsUrl: "https://ui.aceternity.com/components/cards-free", description: "A photographic card with text overlay; hover darkens the image with a short transition.", category: "cards", searchTags: ["visual:photographic-card", "motion:hover-overlay", "content:approved-imagery", "flozio:conditional-editorial"], fit: "conditional", reason: "Could frame a genuine editorial story or case study if the imagery and proof are approved; otherwise it is decorative." },
  { name: "cards-demo-3", title: "Feature Block Animated Card Example", docsUrl: "https://ui.aceternity.com/components/cards-free", description: "A compact card shows several AI tool logos; a cyan beam sweeps vertically while the logos pulse in a staggered loop and particles twinkle.", category: "cards", searchTags: ["visual:tool-logo-row", "motion:staggered-pulse", "motion:continuous-beam", "requires-approved-logos", "flozio:avoid-as-standalone-decoration"], fit: "reject", reason: "The cycling AI vendor logos and decorative beam do not explain a known Flozio sales workflow." },
  { name: "features-section-demo-1", title: "Bento Grid Feature Example", docsUrl: "https://ui.aceternity.com/components/feature-sections-free", description: "A static eight-card feature grid with gradient panels and a masked SVG grid pattern containing randomly placed highlighted cells.", category: "feature sections", searchTags: ["visual:feature-grid", "visual:svg-grid-pattern", "motion:none", "content:feature-copy", "flozio:avoid-redundant-card-grid"], fit: "reject", reason: "It is a generic static feature grid and does not add a visual explanation beyond the homepage's existing product storytelling." },
  { name: "features-section-demo-2", title: "Feature Cards With Hover Effects Example", docsUrl: "https://ui.aceternity.com/components/feature-sections-free", description: "Eight text-and-icon feature cards; hovering reveals a pair of gradient washes, extends a vertical accent bar, and shifts the title by eight pixels over 200ms.", category: "feature sections", searchTags: ["visual:feature-grid", "motion:hover-accent", "motion:200ms", "content:feature-copy", "flozio:avoid-redundant-card-grid"], fit: "reject", reason: "The interaction is a small styling cue on a generic card grid, not a visual that explains Flozio's learning loop or system of action." },
  { name: "features-section-demo-3", title: "Feature Grid With Illustrations Example", docsUrl: "https://ui.aceternity.com/components/feature-sections-free", description: "A four-panel feature grid with image-based skeletons, a static Cobe globe, and image tiles that visibly blur on hover. The source attempts globe rotation through an onRender callback unsupported by the included Cobe 2.0.1 API.", category: "feature sections", searchTags: ["visual:feature-grid", "visual:static-globe", "integration:unsupported-cobe-onrender", "motion:hover-image-blur", "motion:intended-globe-rotation-not-running", "requires-approved-imagery", "resembles-product-ui", "flozio:conditional-real-product-visual"], fit: "conditional", reason: "The static globe could support a truthful territory story only with real Flozio data; the example's guessed software panels and demo imagery must be replaced, and the unsupported rotation callback should be fixed before relying on motion." },
];
const publicExamples = [];
for (const definition of publicExampleDefinitions) {
  const cachePath = path.join(root, `.component-lab-cache/aceternity/registry-extras/${definition.name}.json`);
  let sourceSha256 = null;
  let dependencies = [];
  try {
    const record = JSON.parse((await fs.readFile(cachePath, "utf8")).replace(/^\uFEFF/, ""));
    const source = record.files?.find((file) => file.content)?.content;
    if (source) sourceSha256 = crypto.createHash("sha256").update(source).digest("hex");
    dependencies = record.dependencies ?? [];
  } catch {}
  publicExamples.push({
    id: `aceternity/example/${definition.name}`,
    ...definition,
    kind: "example-variant",
    officialTier: "free-example",
    officialSourceRecord: true,
    registryUrl: `https://ui.aceternity.com/registry/${definition.name}.json`,
    sourceSha256,
    sourceStatus: sourceSha256 ? "public-registry-source-cached-local-only" : "public-registry-source-identified-not-cached",
    availability: "public-documentation-example",
    licenseStatus: "official-aceternity-license-reviewed-local-only-source",
    reviewStatus: "source-located-needs-preview-and-motion-audit",
    flozioFit: { fit: definition.fit, reason: definition.reason },
    searchTags: [...new Set([definition.category, ...definition.searchTags])].sort(),
    dependencies,
    review: {
      status: "source-located-needs-preview-and-motion-audit",
      sourceRead: Boolean(sourceSha256),
      sourceSha256,
      visualInspected: false,
      motionInspected: false,
      variants: [],
      motionSignals: [],
      reviewNotes: ["Public Aceternity registry source and its official example route are inventoried separately from the 114-component AI catalog. Browser preview and interaction evidence are pending."],
    },
  });
}
const publicExampleNames = new Set(publicExamples.map((item) => item.name));
const paidBlockAliases = {
  "text-animation-flipping-words-demo": { target: "text-animation-flipping-words", url: "https://ui.aceternity.com/blocks/text-animations/text-animation-flipping-words" },
  "text-animation-typewriter-effect-demo": { target: "text-animation-typewriter-effect", url: "https://ui.aceternity.com/blocks/text-animations/text-animation-typewriter-effect" },
  "text-animation-blur-fade-in-demo": { target: "text-animation-blur-fade-in", url: "https://ui.aceternity.com/blocks/text-animations/text-animation-blur-fade-in" },
  "bento-grid-example-three": { target: null, url: "https://ui.aceternity.com/blocks/bento-grids" },
};
const reconciledPaidAliases = remainingRegistryOnlyRecords.filter((item) => paidBlockAliases[item.name]).map((item) => {
  const alias = paidBlockAliases[item.name];
  return {
    ...item,
    id: `aceternity/alias/${item.name}`,
    kind: "block-alias",
    officialTier: "paid-alias",
    officialSourceRecord: true,
    canonicalItemId: alias.target ? `aceternity/block/${alias.target}` : null,
    docsUrl: alias.url,
    officialDocsUrl: alias.url,
    availability: alias.target ? "legacy-registry-alias-of-current-paid-block" : "official-pro-registry-record-current-route-unresolved",
    sourceStatus: "source-not-imported-paid-access-required",
    reviewStatus: alias.target ? "alias-target-paid-source-review-blocked" : "blocked-paid-access-and-current-item-identity-unresolved",
    review: {
      status: alias.target ? "alias-target-paid-source-review-blocked" : "blocked-paid-access-and-current-item-identity-unresolved",
      sourceRead: false,
      visualInspected: false,
      motionInspected: false,
      variants: [],
      motionSignals: [],
      reviewNotes: [alias.target ? `Legacy registry name maps to current paid block ${alias.target}; retained as a separate historical source record until licensed source access confirms whether the example differs.` : "The official changelog documents this Pro registry item and requires an API key for Pro CLI access, but the current Explore catalog has no exact item record. Its current item identity remains unresolved."],
    },
    searchTags: [...new Set([...(item.searchTags ?? []), "access:paid", "kind:legacy-alias", "review:blocked-paid-access"])].sort(),
  };
});
const reconciledAliasNames = new Set(reconciledPaidAliases.map((item) => item.name));
const obsoleteRegistryOnlyRecords = remainingRegistryOnlyRecords.filter((item) => !publicExampleNames.has(item.name) && !reconciledAliasNames.has(item.name));
const outsideClickHook = {
  id: "aceternity/use-outside-click",
  name: "use-outside-click",
  title: "useOutsideClick",
  description: "A shared React hook that calls a callback when a mousedown or touchstart occurs outside a referenced element.",
  kind: "hook",
  docsUrl: "https://ui.aceternity.com/ai-recommendations#hooks",
  officialDocsUrl: "https://ui.aceternity.com/ai-recommendations#hooks",
  registryUrl: "https://ui.aceternity.com/registry/use-outside-click.json",
  officialTier: "free-dependency",
  officialSourceRecord: true,
  sourceStatus: "source-present-in-isolated-app-and-used-by-audited-free-previews",
  sourcePath: "hooks/use-outside-click.tsx",
  sourceSha256: "6c6bcad82c0fc7fc993935f651985ef4f6bd631c24ff5e87d25e5a31a60802e4",
  dependencies: ["react"],
  availability: "public-free-shared-hook",
  licenseStatus: "official-aceternity-license-reviewed-local-only-source",
  reviewStatus: "reviewed-as-shared-hook",
  fit: "functional-ui-only",
  flozioFit: { fit: "functional-ui-only", reason: "Useful for dismissing a genuine Flozio modal or expanded card after an outside pointer or touch input; it has no value as a standalone marketing visual." },
  searchTags: ["interaction:outside-click", "input:mouse", "input:touch", "role:shared-hook", "use:functional-dismissal", "motion:none"],
  review: {
    status: "reviewed-as-shared-hook",
    sourceRead: true,
    sourceSha256: "6c6bcad82c0fc7fc993935f651985ef4f6bd631c24ff5e87d25e5a31a60802e4",
    visualInspected: "not-applicable-hook",
    motionInspected: "not-applicable-no-motion",
    behaviorSummary: "Registers document mousedown and touchstart listeners while mounted. It ignores an event whose target is inside the referenced element and invokes the callback for an outside target. Cleanup removes both listeners on unmount or dependency change.",
    limitations: ["No pointerdown listener; pen and some pointer-specific flows depend on browser event synthesis.", "No keyboard dismissal behavior; pair with Escape handling when the surrounding interaction needs it."],
    variants: [],
    evidence: [".component-lab-cache/aceternity-app/hooks/use-outside-click.tsx", "aceternity/apple-cards-carousel", "aceternity/animated-modal"],
    reviewNotes: ["Official AI inventory identifies this as its only hook. Exact source is present in the isolated app and its behavior is exercised through audited free components that consume it."],
  },
};
catalog.items = [...normalized, outsideClickHook, ...currentExplorePages, ...publicExamples, ...reconciledPaidAliases, ...obsoleteRegistryOnlyRecords];
catalog.itemCount = catalog.items.length;
catalog.countsByKind = Object.fromEntries([...new Set(catalog.items.map((item) => item.kind))].sort().map((kind) => [kind, catalog.items.filter((item) => item.kind === kind).length]));
catalog.officialCatalogAudit = {
  officialIndexUrl: "https://ui.aceternity.com/ai-recommendations",
  retrievedAt: "2026-10-21",
  officialRecordCount: official.length,
  recordsByTier: Object.fromEntries([...new Set(official.map((item) => item.tier ?? "unknown"))].sort().map((tier) => [tier, official.filter((item) => item.tier === tier).length])),
  reconciledManifestRecords: normalized.length,
  retainedRegistryOnlyRecords: obsoleteRegistryOnlyRecords.length,
  registryOnlyByKind: Object.fromEntries([...new Set(obsoleteRegistryOnlyRecords.map((item) => item.kind))].sort().map((kind) => [kind, obsoleteRegistryOnlyRecords.filter((item) => item.kind === kind).length])),
  currentExplorePages: currentExplorePages.map((item) => ({ name: item.name, docsUrl: item.docsUrl, status: item.reviewStatus })),
  explorePageCounts: { freeComponents: 114, paidBlocks: 181, templates: 17, labs: 6, sourceUrl: "https://ui.aceternity.com/explore", retrievedAt: "2026-10-21" },
  hook: { name: "use-outside-click", title: "useOutsideClick", sourcePath: "hooks/use-outside-click.tsx", sourceSha256: "6c6bcad82c0fc7fc993935f651985ef4f6bd631c24ff5e87d25e5a31a60802e4", docsUrl: "https://ui.aceternity.com/ai-recommendations#hooks", status: "identity-resolved-source-present-as-local-dependency" },
  publicExampleCount: publicExamples.length,
  reconciledPaidAliasCount: reconciledPaidAliases.length,
  note: "The official AI page reports 114 free components, 23 Pro components, 17 templates, 182 Pro blocks, and 1 hook. Its 23 Pro-tier records are /blocks/ category pages, not individual components. Its hook is use-outside-click and its source is already present locally as a dependency. Explore currently reports 181 Pro blocks, while the AI index reports 182; this one-block discrepancy needs official reconciliation. Explore also lists four current paid Pages, now reconciled by their official /pages/ routes. Six additional public Cards and Feature Sections examples are inventoried with exact source hashes and separate browser reviews. The current reconciliation found zero unmatched registry-only records. Paid implementation sources still require authorized access.",
};
await fs.writeFile(catalogPath, `${JSON.stringify(catalog, null, 2)}\n`);
console.log(JSON.stringify(catalog.officialCatalogAudit, null, 2));
