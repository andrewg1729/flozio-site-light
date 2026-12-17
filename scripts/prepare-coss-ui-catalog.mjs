import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const root = '.component-lab-cache/coss-ui-source';
const sha = async file => createHash('sha256').update(await readFile(file)).digest('hex');
const extract = source => {
  const start = source.indexOf('= [');
  if (start < 0) throw new Error('Registry array not found');
  const entries = [];
  let depth = 0, begin = -1, quote = null, escape = false, lineComment = false, blockComment = false;
  for (let i = start + 3; i < source.length; i++) {
    const ch = source[i], next = source[i + 1];
    if (lineComment) { if (ch === '\n') lineComment = false; continue; }
    if (blockComment) { if (ch === '*' && next === '/') { blockComment = false; i++; } continue; }
    if (quote) {
      if (escape) escape = false;
      else if (ch === '\\') escape = true;
      else if (ch === quote) quote = null;
      continue;
    }
    if (ch === '/' && next === '/') { lineComment = true; i++; continue; }
    if (ch === '/' && next === '*') { blockComment = true; i++; continue; }
    if (ch === '"' || ch === "'" || ch === '`') { quote = ch; continue; }
    if (ch === '{') { if (depth === 0) begin = i; depth++; continue; }
    if (ch === '}') {
      depth--;
      if (depth === 0 && begin >= 0) { entries.push(source.slice(begin, i + 1)); begin = -1; }
      continue;
    }
    if (ch === ']' && depth === 0) break;
  }
  return entries;
};
const fields = object => {
  const get = key => object.match(new RegExp(`\\b${key}:\\s*["']([^"']+)["']`))?.[1] ?? null;
  const filesBlock = object.match(/\bfiles:\s*\[([\s\S]*?)\]/)?.[1] ?? '';
  const files = [...filesBlock.matchAll(/path:\s*["']([^"']+)["'][\s\S]*?type:\s*["']([^"']+)["']/g)].map(m => ({ path: m[1], type: m[2] }));
  const depsBlock = object.match(/\bdependencies:\s*\[([\s\S]*?)\]/)?.[1] ?? '';
  const deps = [...depsBlock.matchAll(/["']([^"']+)["']/g)].map(m => m[1]);
  const regDepsBlock = object.match(/\bregistryDependencies:\s*\[([\s\S]*?)\]/)?.[1] ?? '';
  const registryDependencies = [...regDepsBlock.matchAll(/["']([^"']+)["']/g)].map(m => m[1]);
  return { name: get('name'), description: get('description'), type: get('type'), files, dependencies: deps, registryDependencies };
};
const readRegistry = async (relative) => {
  const raw = await readFile(path.join(root, relative), 'utf8');
  return extract(raw).map(fields);
};
const uiRegistry = await readRegistry('apps/ui/registry/registry-ui.ts');
const particleRegistry = await readRegistry('apps/ui/registry/registry-particles.ts');
const originRegistry = JSON.parse(await readFile(path.join(root, 'apps/origin/registry.json'), 'utf8'));
const resolveFiles = async (base, items) => Promise.all(items.map(async item => ({
  ...item,
  sourceFiles: await Promise.all(item.files.map(async file => {
    const rel = path.posix.join(base, file.path);
    const abs = path.join(root, rel);
    try { return { path: rel.replaceAll('\\', '/'), sha256: await sha(abs), type: file.type }; }
    catch { return { path: rel.replaceAll('\\', '/'), sha256: null, status: 'source-missing', type: file.type }; }
  })),
  sourceReview: 'pending'
})));
const uiItems = uiRegistry.filter(x => x.type === 'registry:ui' && x.name !== 'ui');
const particleItems = particleRegistry.filter(x => x.type === 'registry:block');
const originItems = originRegistry.items.map(x => ({ name: x.name, type: x.type, files: x.files ?? [], dependencies: x.dependencies ?? [], registryDependencies: x.registryDependencies ?? [] }));
const sourceUi = await resolveFiles('apps/ui/registry/default', uiItems);
const sourceParticles = await resolveFiles('apps/ui/registry/default', particleItems);
const sourceOrigin = await resolveFiles('apps/origin', originItems);
const docsMeta = JSON.parse(await readFile(path.join(root, 'apps/ui/content/docs/components/meta.json'), 'utf8'));
const summary = {
  docsComponents: docsMeta.pages.length,
  uiRegistryItems: sourceUi.length,
  particles: sourceParticles.length,
  legacyOriginRegistryItems: sourceOrigin.length,
  uiSourcesMissing: sourceUi.reduce((n, x) => n + x.sourceFiles.filter(f => !f.sha256).length, 0),
  particleSourcesMissing: sourceParticles.reduce((n, x) => n + x.sourceFiles.filter(f => !f.sha256).length, 0),
  legacyOriginSourcesMissing: sourceOrigin.reduce((n, x) => n + x.sourceFiles.filter(f => !f.sha256).length, 0),
};
const catalog = {
  library: 'COSS UI',
  officialHomepage: 'https://coss.com/ui',
  officialRepository: 'https://github.com/cosscom/ui',
  sourceRevision: (await (await import('node:child_process')).execFileSync('git', ['-c','safe.directory=*','-C',root,'rev-parse','HEAD'], { encoding: 'utf8' })).trim(),
  retrievedAt: new Date().toISOString().slice(0,10),
  licenses: { currentUiAndParticles: 'MIT (apps/ui per root LICENSING.md)', legacyOrigin: 'MIT (apps/origin per root LICENSING.md)', restOfRepository: 'AGPL-3.0' },
  scopeNote: 'COSS UI is split into current Base UI primitives, 529 particles, and a separate legacy Origin UI registry. Keep current and legacy products distinct; cataloging inventory alone is not completion.',
  summary,
  progress: { uiSourceReviewed: 0, particlesSourceReviewed: 0, legacyOriginSourceReviewed: 0, liveVerified: 0 },
  reviewCursor: { phase: 'shared-component-source-review', nextItem: sourceUi[0]?.name ?? null },
  sharedComponents: sourceUi,
  particles: sourceParticles,
  legacyOrigin: sourceOrigin,
};
await import('node:fs/promises').then(({ mkdir }) => mkdir('component-research/coss-ui', { recursive: true }));
await writeFile('component-research/coss-ui/catalog.json', JSON.stringify(catalog, null, 2) + '\n');
const readme = `# COSS UI research\n\n- Official site: [coss.com/ui](https://coss.com/ui)\n- Official source: [cosscom/ui](https://github.com/cosscom/ui)\n- Pinned revision: \`${catalog.sourceRevision}\` (retrieved ${catalog.retrievedAt}).\n- Licensing is mixed: current \`apps/ui\` (including registry UI components and particles) and legacy \`apps/origin\` are MIT; other repository areas default to AGPL-3.0. Local checkout stays in ignored cache.\n- Inventory at this revision: ${summary.docsComponents} docs components, ${summary.uiRegistryItems} published UI registry entries, ${summary.particles} particle blocks, ${summary.legacyOriginRegistryItems} legacy Origin registry entries. Source-missing file references: ${summary.uiSourcesMissing} UI, ${summary.particleSourcesMissing} particle, ${summary.legacyOriginSourcesMissing} legacy.\n- Source review progress: 0/${summary.uiRegistryItems} current UI primitives, 0/${summary.particles} particles, 0/${summary.legacyOriginRegistryItems} legacy Origin entries. Live-verified: 0. Exact next cursor: \`${catalog.reviewCursor.nextItem}\`.\n- The inventory includes source paths and SHA-256 hashes. It is discovery metadata only; items remain incomplete until direct source review records look, behavior, variants, props/dependencies, limits, Flozio fit and tags.\n\nThe official site currently distinguishes component primitives from particles (composed patterns) and retains a legacy Origin UI product. Review these as separate scopes to avoid conflating Base UI and Radix-based implementations.\n`;
await writeFile('component-research/coss-ui/README.md', readme);
console.log(JSON.stringify({ summary, cursor: catalog.reviewCursor, revision: catalog.sourceRevision }, null, 2));
