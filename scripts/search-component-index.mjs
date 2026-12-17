import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const indexPath = path.join(root, 'component-index.jsonl');
const argv = process.argv.slice(2);
const options = { limit: 10, includeUnreviewed: false, json: false, fit: '', library: '', kind: '' };
const queryParts = [];
for (let i = 0; i < argv.length; i++) {
  const arg = argv[i];
  if (arg === '--all') options.includeUnreviewed = true;
  else if (arg === '--json') options.json = true;
  else if (arg === '--limit') options.limit = Math.max(1, Number(argv[++i]) || 10);
  else if (arg === '--fit') options.fit = String(argv[++i] ?? '').toLowerCase();
  else if (arg === '--library') options.library = String(argv[++i] ?? '').toLowerCase();
  else if (arg === '--kind') options.kind = String(argv[++i] ?? '').toLowerCase();
  else queryParts.push(arg);
}
const query = queryParts.join(' ').trim().toLowerCase();
if (!query) {
  console.error('Usage: node scripts/search-component-index.mjs <query> [--limit 5] [--fit candidate|conditional|reject] [--library slug] [--kind component|block] [--all] [--json]');
  process.exit(2);
}

let content;
try {
  content = await readFile(indexPath, 'utf8');
} catch {
  console.error('component-index.jsonl not found. Generate it with: node scripts/build-component-index.mjs');
  process.exit(1);
}
const terms = [...new Set(query.split(/\s+/).filter(Boolean))];
const entries = content.split(/\r?\n/).filter(Boolean).map(line => JSON.parse(line));
const searchableText = entry => [
  entry.name, entry.kind, entry.category, ...(entry.tags ?? []), entry.appearance,
  entry.behavior, entry.fit, entry.limitations, ...(entry.dependencies ?? []),
  JSON.stringify(entry.props ?? ''), JSON.stringify(entry.variants ?? ''), entry.evidence,
].filter(Boolean).join(' ').toLowerCase();
const results = [];
for (const entry of entries) {
  if (!options.includeUnreviewed && !entry.sourceReviewed) continue;
  if (!options.includeUnreviewed && entry.fitStatus === 'reject') continue;
  if (!options.includeUnreviewed && /(^|[\s-])(paid|pro|unavailable|blocked|excluded)([\s-]|$)/i.test(String(entry.availability))) continue;
  if (options.fit && entry.fitStatus !== options.fit) continue;
  if (options.library && !`${entry.library} ${entry.librarySlug}`.toLowerCase().includes(options.library)) continue;
  if (options.kind && !String(entry.kind).toLowerCase().includes(options.kind)) continue;
  const text = searchableText(entry);
  if (!terms.every(term => text.includes(term))) continue;

  let score = 0;
  for (const term of terms) {
    if (entry.name.toLowerCase().includes(term)) score += 12;
    if (entry.tags.some(tag => tag.toLowerCase() === term)) score += 10;
    else if (entry.tags.some(tag => tag.toLowerCase().includes(term))) score += 7;
    if (String(entry.fit).toLowerCase().includes(term)) score += 4;
    if (String(entry.category).toLowerCase().includes(term)) score += 3;
    if (String(entry.appearance).toLowerCase().includes(term)) score += 2;
    if (String(entry.behavior).toLowerCase().includes(term)) score += 2;
    if (String(entry.limitations).toLowerCase().includes(term)) score += 1;
  }
  if (entry.fitStatus === 'candidate') score += 3;
  if (entry.fitStatus === 'conditional') score += 1;
  if (entry.liveVerified) score += 0.5;
  results.push({ ...entry, score });
}
results.sort((a, b) => b.score - a.score || a.library.localeCompare(b.library) || a.name.localeCompare(b.name));
const selected = results.slice(0, options.limit);
if (options.json) {
  console.log(JSON.stringify(selected, null, 2));
} else if (!selected.length) {
  console.log(`No ${options.includeUnreviewed ? '' : 'source-reviewed '}matches for “${query}”. Try --all to include unreviewed and access-blocked inventory records.`);
} else {
  console.log(`Top ${selected.length} ${options.includeUnreviewed ? 'catalog' : 'source-reviewed'} matches for “${query}” (lexical relevance; review each fit and limitation before selection):\n`);
  for (const [i, entry] of selected.entries()) {
    const tags = entry.tags.slice(0, 8).join(', ');
    console.log(`${i + 1}. ${entry.name} — ${entry.library} [${entry.kind}; ${entry.fit || 'fit not recorded'}; score ${entry.score}]`);
    if (entry.componentUrl) console.log(`   Official component page: ${entry.componentUrl}`);
    else if (entry.officialSite) console.log(`   Official library site (direct component URL not recorded): ${entry.officialSite}`);
    if (entry.appearance) console.log(`   ${entry.appearance.slice(0, 360)}${entry.appearance.length > 360 ? '…' : ''}`);
    else if (entry.behavior) console.log(`   ${entry.behavior.slice(0, 360)}${entry.behavior.length > 360 ? '…' : ''}`);
    if (tags) console.log(`   Tags: ${tags}`);
    if (entry.sourceUrl) console.log(`   Source: ${entry.sourceUrl}`);
    else if (entry.sourceFiles?.[0]?.url) console.log(`   Source: ${entry.sourceFiles[0].url}`);
    console.log(`   Review: ${entry.reviewLink}`);
  }
}
