import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const researchRoot = path.join(root, 'component-research');
const indexPath = path.join(root, 'component-index.jsonl');
const summaryPath = path.join(root, 'component-index-summary.json');

// These are inventory collections, not source-control/evidence arrays.
const collectionKeys = new Set([
  'items', 'records', 'components', 'currentFreeRecords', 'freeItems',
  'registryItems', 'blocks', 'examples', 'stories', 'particles', 'templates',
  'supportApis', 'supportRecords', 'adjacentPackageApis', 'factoryReviews',
  'families', 'docsIndex', 'officialDocs', 'unlistedSourceItems',
  'excludedRecords', 'excluded', 'excludedPaid', 'unavailableAndPaid',
  'paidOrUnavailable', 'excludedSiteOnlyItems', 'staleDocsOnly',
  'unmappedOfficialDocExamples', 'scopeExceptions',
]);

const asArray = value => Array.isArray(value) ? value : value == null ? [] : [value];
const strings = value => asArray(value).flatMap(item => {
  if (typeof item === 'string') return [item];
  if (typeof item === 'number') return [String(item)];
  if (item && typeof item === 'object') {
    return [item.name, item.title, item.label, item.description].filter(v => typeof v === 'string');
  }
  return [];
}).filter(Boolean);

function firstText(...values) {
  for (const value of values) {
    if (typeof value === 'string' && value.trim()) return value.trim();
    if (Array.isArray(value) && value.length) {
      const joined = strings(value).join(', ');
      if (joined) return joined;
    }
  }
  return '';
}

function slugify(value) {
  return String(value ?? 'unknown').normalize('NFKD').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'unknown';
}

function getReviewState(record) {
  const explicit = [record.sourceReviewStatus, record.sourceStatus, record.reviewStatus, record.status, record.evidenceStatus]
    .find(value => typeof value === 'string' && value.trim());
  const reviewed = record.sourceReviewed === true || record.sourcePartiallyReviewed === true ||
    ['source-reviewed', 'source-complete', 'reviewed'].includes(String(explicit ?? '').toLowerCase());
  return { sourceReviewed: reviewed && record.sourcePartiallyReviewed !== true, sourceReviewStatus: explicit ?? (reviewed ? 'source-reviewed' : 'not-marked-at-record-level') };
}

function normalizeRecord(library, slug, catalog, collection, record) {
  const analysis = record.analysis && typeof record.analysis === 'object' ? record.analysis : {};
  const name = firstText(record.name, record.title, record.label, record.export, record.component, record.slug, record.id, record.route) || '(unnamed inventory record)';
  const kind = firstText(record.kind, record.recordType, record.type, record.registryType, collection);
  const tags = [...new Set([
    ...strings(record.tags), ...strings(record.categories),
    ...strings(record.category), ...strings(record.keywords),
  ].map(tag => tag.trim()).filter(Boolean))];
  const allSourceFiles = asArray(record.sourceFiles ?? record.files ?? record.source).map(file => {
    if (typeof file === 'string') return { path: file };
    if (!file || typeof file !== 'object') return null;
    return {
      path: firstText(file.path, file.sourcePath, file.target),
      url: firstText(file.sourceUrl, file.url),
      hash: firstText(file.sha256, file.hash),
    };
  }).filter(Boolean);
  const sourceFiles = allSourceFiles.slice(0, 5);
  const sourceUrl = firstText(record.sourceUrl, record.source?.sourceUrl, record.source?.url, record.repositoryUrl, record.officialSourceUrl, record.registryUrl);
  const componentUrl = firstText(
    record.officialComponentUrl, record.officialItemUrl, record.componentUrl,
    record.officialEffectUrl, record.officialPreviewUrl, record.officialDocsUrl,
    record.officialDoc, record.officialPage, record.docsPage, record.docsUrl,
    record.documentationPage, record.documentationUrl, record.documentation?.url,
    record.demoUrl, record.previewUrl,
    record.pageUrl, record.officialLink, record.href, record.link, record.url,
  );
  const reviewed = getReviewState(record);
  const availability = firstText(record.freeStatus, record.availability, record.tier, record.access, record.paidStatus);
  const appearance = firstText(record.appearance, record.visualDescription, record.visualSummary, record.summary, analysis.appearanceAndMotion, analysis.appearance, record.description);
  const behavior = firstText(record.motionAndInteraction, record.behavior, record.interaction, record.animation, record.motion, analysis.interactionAndState, analysis.motionAndTriggers, analysis.behavior);
  const fit = firstText(record.flozioFit, record.fit, record.fitRationale, record.recommendation, analysis.limitationsAndFlozioFit);
  const fitStatusCandidate = firstText(record.fitStatus, record.recommendationStatus, record.flozioFitStatus, record.fit, record.flozioFit);
  const fitStatus = /^(candidate|conditional|reject)\b/i.exec(fitStatusCandidate)?.[1]?.toLowerCase() ?? 'unspecified';
  const limitations = firstText(record.limitations, record.limits, analysis.limitations, record.caveats);
  const dependencies = [...new Set([
    ...strings(record.dependencies), ...strings(record.registryDependencies),
    ...strings(record.dependencyList), ...strings(analysis.dependencies),
  ])];
  const variants = record.variants ?? record.flavors ?? record.variantComparison ?? record.flavorNote ?? analysis.propsDefaultsVariants ?? null;
  const props = record.props ?? record.propsDefaults ?? record.publicProps ?? analysis.propsDefaults ?? null;
  const evidence = firstText(record.evidence, record.sourceReview, record.reviewNotes, record.notes, analysis.limitationsAndFlozioFit);
  const id = firstText(record.id, record.slug, record.registryName, record.name, record.title, record.export) || name;
  const reviewFile = firstText(record.sourceReviewFile, record.reviewFile, record.analysisRef);
  const reviewLink = reviewFile
    ? path.posix.join('component-research', slug, reviewFile.replaceAll('\\', '/'))
    : path.posix.join('component-research', slug, 'source-reviews.md');

  return {
    id: `${slug}:${slugify(id)}:${slugify(kind)}`,
    library,
    librarySlug: slug,
    officialSite: firstText(catalog.officialSite, catalog.officialHomepage, catalog.homepage),
    repository: firstText(catalog.sourceRepository, catalog.officialRepository, catalog.repository),
    sourceRevision: firstText(record.sourceRevision, catalog.sourceRevision, catalog.sourceCommit, catalog.pinnedRevision),
    license: firstText(record.license, catalog.license),
    name,
    kind,
    collection,
    category: firstText(record.category, record.section, record.group),
    tags,
    availability: availability || 'unspecified',
    sourceReviewed: reviewed.sourceReviewed,
    sourceReviewStatus: reviewed.sourceReviewStatus,
    libraryStatus: firstText(catalog.completion?.sourceGoalStatus, catalog.inventoryStatus, catalog.status, catalog.scopeStatus),
    liveVerified: record.liveVerified === true,
    appearance,
    behavior,
    fit,
    fitStatus,
    limitations,
    dependencies,
    props,
    variants,
    sourcePath: firstText(record.sourcePath, record.sourceRepositoryPath, record.filePath, sourceFiles[0]?.path),
    sourceUrl: sourceUrl || sourceFiles[0]?.url || (
      /^https:\/\/github\.com\//i.test(firstText(catalog.sourceRepository, catalog.officialRepository, catalog.repository)) &&
      firstText(record.sourcePath, record.sourceRepositoryPath, record.filePath, sourceFiles[0]?.path) &&
      firstText(record.sourceRevision, catalog.sourceRevision, catalog.sourceCommit, catalog.pinnedRevision)
        ? `${firstText(catalog.sourceRepository, catalog.officialRepository, catalog.repository).replace(/\.git$/, '')}/blob/${firstText(record.sourceRevision, catalog.sourceRevision, catalog.sourceCommit, catalog.pinnedRevision)}/${firstText(record.sourcePath, record.sourceRepositoryPath, record.filePath, sourceFiles[0]?.path).replace(/^\//, '')}`
        : ''
    ),
    componentUrl,
    sourceFiles,
    sourceFileCount: allSourceFiles.length,
    evidence,
    reviewLink,
  };
}

async function walk(dir) {
  const found = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) found.push(...await walk(full));
    else if (entry.isFile() && entry.name === 'catalog.json') found.push(full);
  }
  return found;
}

const files = (await walk(researchRoot)).sort();
const rows = [];
const libraries = [];
for (const file of files) {
  let catalog;
  try {
    catalog = JSON.parse((await readFile(file, 'utf8')).replace(/^\uFEFF/, ''));
  } catch (error) {
    console.error(`Cannot parse ${path.relative(root, file)}: ${error.message}`);
    process.exitCode = 1;
    continue;
  }
  const slug = path.basename(path.dirname(file));
  const library = firstText(catalog.library, catalog.name, slug);
  const collectionCounts = {};
  for (const [key, value] of Object.entries(catalog)) {
    if (!collectionKeys.has(key) || !Array.isArray(value)) continue;
    const records = value.filter(item => item && typeof item === 'object' && !Array.isArray(item));
    if (!records.length) continue;
    collectionCounts[key] = records.length;
    for (const record of records) rows.push(normalizeRecord(library, slug, catalog, key, record));
  }
  libraries.push({
    library, librarySlug: slug,
    officialSite: firstText(catalog.officialSite, catalog.officialHomepage, catalog.homepage),
    sourceRevision: firstText(catalog.sourceRevision, catalog.sourceCommit, catalog.pinnedRevision),
    status: firstText(catalog.completion?.sourceGoalStatus, catalog.inventoryStatus, catalog.status, catalog.scopeStatus) || 'status-not-normalized',
    collections: collectionCounts,
  });
}

// Collapse duplicate inventory views of the same item within a library, while
// retaining the source collection names and the most informative record.
const unique = new Map();
for (const row of rows) {
  const key = row.id;
  const current = unique.get(key);
  if (!current) {
    row.collections = [row.collection];
    unique.set(key, row);
    continue;
  }
  const score = entry => [entry.sourceReviewed, entry.appearance, entry.behavior, entry.fit, entry.tags.length, entry.sourceFiles.length]
    .reduce((sum, value) => sum + (value === true ? 1000 : typeof value === 'number' ? value : value ? String(value).length : 0), 0);
  const best = score(row) > score(current) ? row : current;
  const other = best === row ? current : row;
  best.collections = [...new Set([...(current.collections ?? [current.collection]), row.collection])];
  for (const field of ['appearance', 'behavior', 'fit', 'limitations', 'evidence', 'sourceUrl', 'sourcePath']) {
    if (!best[field] && other[field]) best[field] = other[field];
  }
  best.tags = [...new Set([...current.tags, ...row.tags])];
  best.dependencies = [...new Set([...current.dependencies, ...row.dependencies])];
  best.sourceFiles = [...new Map([...current.sourceFiles, ...row.sourceFiles].map(item => [`${item.path}|${item.hash}`, item])).values()].slice(0, 5);
  best.sourceFileCount = Math.max(current.sourceFileCount, row.sourceFileCount);
  unique.set(key, best);
}

const entries = [...unique.values()].sort((a, b) => a.library.localeCompare(b.library) || a.name.localeCompare(b.name) || a.id.localeCompare(b.id));
await writeFile(indexPath, entries.map(entry => JSON.stringify(entry)).join('\n') + (entries.length ? '\n' : ''), 'utf8');

const perLibrary = new Map();
for (const row of entries) {
  const summary = perLibrary.get(row.librarySlug) ?? { library: row.library, librarySlug: row.librarySlug, entries: 0, sourceReviewed: 0, liveVerified: 0 };
  summary.entries++;
  if (row.sourceReviewed) summary.sourceReviewed++;
  if (row.liveVerified) summary.liveVerified++;
  perLibrary.set(row.librarySlug, summary);
}
const summary = {
  generatedFrom: 'component-research/**/catalog.json',
  canonicalSource: 'Per-library catalog.json files; this index is generated and must not be edited directly.',
  generatedAt: new Date().toISOString(),
  countMeaning: 'Entries combine components, blocks, examples, support APIs and other inventory types. Counts are not unique component totals.',
  libraries: files.length,
  entries: entries.length,
  sourceReviewedEntries: entries.filter(entry => entry.sourceReviewed).length,
  recordsExplicitlyMarkedLiveVerified: entries.filter(entry => entry.liveVerified).length,
  librarySummaries: libraries.map(library => ({
    ...library,
    ...perLibrary.get(library.librarySlug),
    entries: perLibrary.get(library.librarySlug)?.entries ?? 0,
    sourceReviewed: perLibrary.get(library.librarySlug)?.sourceReviewed ?? 0,
    liveVerified: perLibrary.get(library.librarySlug)?.liveVerified ?? 0,
  })),
};
await writeFile(summaryPath, JSON.stringify(summary, null, 2) + '\n', 'utf8');
console.log(`Indexed ${entries.length} records from ${files.length} library catalogs.`);
console.log(`Source-reviewed entries explicitly marked on records: ${summary.sourceReviewedEntries}; explicitly live-verified record entries: ${summary.recordsExplicitlyMarkedLiveVerified}.`);
console.log(`Wrote ${path.relative(root, indexPath)} and ${path.relative(root, summaryPath)}.`);
