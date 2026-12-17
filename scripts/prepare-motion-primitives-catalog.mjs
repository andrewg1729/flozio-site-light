import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import ts from 'typescript';
import { execFileSync } from 'node:child_process';

const repo = path.resolve('.component-lab-cache/motion-primitives-source');
const target = path.resolve('component-research/motion-primitives');
fs.mkdirSync(target, { recursive: true });
const run = (args) => execFileSync('git', ['-c', 'safe.directory=' + repo.replaceAll('\\', '/'), ...args], { cwd: repo, encoding: 'utf8' }).trim();
const rev = run(['rev-parse', 'HEAD']);
const sha = (s) => crypto.createHash('sha256').update(s).digest('hex');
const fileRecord = (rel) => {
  const abs = path.join(repo, rel);
  if (!fs.existsSync(abs)) throw new Error('Missing pinned source: ' + rel);
  const body = fs.readFileSync(abs);
  return { path: rel.replaceAll('\\', '/'), sha256: sha(body), bytes: body.length, sourceUrl: 'https://github.com/ibelick/motion-primitives/blob/' + rev + '/' + rel.replaceAll('\\', '/') };
};
const readJSON = (rel) => JSON.parse(fs.readFileSync(path.join(repo, rel), 'utf8'));
const root = readJSON('public/c/registry.json');
const componentRows = root.items.filter((x) => x.type === 'registry:ui');
const examplesSource = fs.readFileSync(path.join(repo, 'scripts/registry-examples.ts'), 'utf8');
const ast = ts.createSourceFile('registry-examples.ts', examplesSource, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
let list;
const literal = (node) => {
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) return node.text;
  if (ts.isArrayLiteralExpression(node)) return node.elements.map(literal);
  if (ts.isObjectLiteralExpression(node)) return Object.fromEntries(node.properties.filter(ts.isPropertyAssignment).map(p => [p.name.getText(ast).replace(/^['"]|['"]$/g, ''), literal(p.initializer)]));
  if (ts.isCallExpression(node) && node.expression.getText(ast) === 'path.join') return path.posix.normalize(['scripts', ...node.arguments.slice(1).map(literal)].join('/'));
  return undefined;
};
const visit = (node) => {
  if (ts.isVariableDeclaration(node) && node.name.getText(ast) === 'examples' && ts.isArrayLiteralExpression(node.initializer)) list = node.initializer.elements.map(literal);
  ts.forEachChild(node, visit);
};
visit(ast);
if (!list) throw new Error('Could not parse examples list');
const items = componentRows.map((row) => {
  const registry = readJSON('public/c/' + row.name + '.json');
  const primary = 'components/core/' + row.name + '.tsx';
  const rels = new Set([primary]);
  const examples = list.filter(ex => (ex.files || []).some(f => rels.has(path.posix.normalize((f.path || '').replace(/^scripts\//, '')))) || (row.name === 'glow-effect' && ex.path.includes('/docs/glow-effect/')));
  const comps = [fileRecord(primary), ...registry.files.filter(f => f.type !== 'registry:ui').map(f => fileRecord(f.path))];
  return {
    id: row.name, title: row.title, officialDescription: row.description,
    documentationUrl: 'https://motion-primitives.com/docs/' + row.name,
    registryUrl: 'https://motion-primitives.com/c/' + row.name + '.json',
    availability: 'free-public-registry', license: 'MIT',
    implementation: 'React + Motion + Tailwind CSS; source-defined variants and examples',
    sourceFiles: comps,
    dependencies: registry.dependencies || [], registryDependencies: registry.registryDependencies || [],
    examples: examples.map(ex => ({
      name: ex.name, title: ex.name, description: ex.description,
      dependencies: ex.dependencies || [],
      sourceFiles: [fileRecord(path.posix.normalize(ex.path.replaceAll('\\', '/').replace(/^scripts\//, '')))],
      sourcePath: ex.path
    })),
    publishedExampleCount: examples.length, sourceStatus: 'source-located', reviewStatus: 'pending', liveVerified: false,
    appearance: '', motionAndInteraction: '', variantComparison: '', propsAndDefaults: '',
    dependenciesAndAssets: '', limitations: '', flozioFit: '', fitRationale: '', tags: [], evidence: ''
  };
});
const scopeExamples = new Set(items.flatMap(x => x.examples.map(e => e.name))).size;
const catalog = {
  library: 'Motion Primitives', officialHomepage: 'https://motion-primitives.com/',
  officialComponents: 'https://motion-primitives.com/docs',
  officialRepository: 'https://github.com/ibelick/motion-primitives',
  officialRegistryUrl: 'https://motion-primitives.com/c/registry.json',
  inventorySource: 'Pinned official public/c/registry.json and scripts/registry-examples.ts',
  inventoryRetrievedAt: new Date().toISOString().slice(0, 10),
  sourceCheckout: '.component-lab-cache/motion-primitives-source (gitignored)',
  sourceRevision: rev, license: 'MIT',
  licenseUrl: 'https://github.com/ibelick/motion-primitives/blob/' + rev + '/LICENCE.md',
  scope: 'All free registry:ui components and their registry examples mapped by source file. Paid or unavailable offerings are not part of the MIT source registry.',
  counts: { registryUi: componentRows.length, components: items.length, publishedExamples: list.length, examplesMappedToComponents: scopeExamples, componentExampleMappings: items.reduce((n, x) => n + x.publishedExampleCount, 0), reviewedComponents: 0, reviewedExamples: 0, liveVerifiedComponents: 0 },
  reconciliation: ['Scope is based on the pinned registry, not marketing-page counts.', 'Examples are mapped by exact registry source file; shared dependency files do not inflate coverage.', 'Website support components and CLI implementation are not catalog components.'],
  reviewCursor: { nextComponent: items[0]?.id || null, nextExample: null }, components: items,
  excluded: [{ id: 'website-and-cli-support', reason: 'Website chrome and installation CLI are not published UI components for end-user composition.' }]
};
fs.writeFileSync(path.join(target, 'catalog.json'), JSON.stringify(catalog, null, 2) + '\n');
const checklist = items.map(x => '- [ ] ' + x.id + ' — ' + x.title + ' (' + x.publishedExampleCount + ' examples)').join('\n');
fs.writeFileSync(path.join(target, 'source-reviews.md'), '# Motion Primitives source reviews\n\nPinned source: ' + rev + '. Entries remain pending until implementation and every mapped example are reviewed. Source-inferred behavior is separate from live verification.\n\n' + checklist + '\n');
fs.writeFileSync(path.join(target, 'README.md'), '# Motion Primitives source research\n\n- Pinned MIT source: ' + rev + '\n- Isolated checkout: `.component-lab-cache/motion-primitives-source/` (gitignored)\n- Free registry scope: ' + items.length + ' components; ' + scopeExamples + ' mapped examples (' + list.length + ' registry example definitions).\n- Source-reviewed: 0/' + items.length + '; 0/' + scopeExamples + ' mapped examples reviewed; live-verified: 0; cursor: ' + items[0]?.id + '.\n');
console.log(JSON.stringify({revision:rev,components:items.length,mappedExamples:scopeExamples,registryExampleDefinitions:list.length,ids:items.map(x=>x.id)},null,2));
