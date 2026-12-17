import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import { execFileSync } from 'node:child_process'

const checkout = path.resolve('.component-lab-cache/shadcnspace-source')
const out = path.resolve('component-research/shadcnspace')
const safe = checkout.replaceAll('\\', '/')
const revision = execFileSync('git', ['-c', `safe.directory=${safe}`, '-C', checkout, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim()
const registry = JSON.parse(fs.readFileSync(path.join(checkout, 'registry.json'), 'utf8'))
const license = fs.readFileSync(path.join(checkout, 'LICENSE'), 'utf8')
if (!license.includes('MIT License')) throw new Error('Pinned repository does not contain the expected MIT license')

function hashFile(rel) {
  const bytes = fs.readFileSync(path.join(checkout, rel))
  return { path: rel.replaceAll('\\', '/'), bytes: bytes.length, sha256: crypto.createHash('sha256').update(bytes).digest('hex'), sourceUrl: `https://github.com/shadcnspace/shadcnspace/blob/${revision}/${rel.replaceAll('\\', '/')}` }
}

const items = registry.items.map((item) => {
  const files = item.files.map((file) => ({ ...hashFile(file.path), type: file.type, target: file.target }))
  const firstPath = files.find((file) => file.type !== 'registry:page')?.path ?? files[0]?.path ?? ''
  const match = firstPath.match(/src\/components\/shadcn-space\/(.*)/)
  const scopePath = match?.[1] ?? firstPath
  const pathParts = scopePath.split('/')
  const category = pathParts[0] === 'blocks' ? (pathParts[1] ?? 'blocks') : (pathParts[0] ?? 'uncategorized')
  const kind = item.type === 'registry:block' ? 'block' : 'component'
  return {
    id: item.name,
    title: item.title,
    description: item.description,
    kind,
    registryType: item.type,
    category,
    pathFamily: pathParts.slice(0, item.type === 'registry:block' ? 2 : 1).join('/'),
    availability: 'public-pinned-registry',
    license: 'MIT',
    sourceStatus: 'source-located',
    reviewStatus: 'discovered',
    registryDependencies: item.registryDependencies ?? [],
    dependencies: item.dependencies ?? [],
    files,
    officialRegistryUrl: `https://shadcnspace.com/r/${item.name}.json`,
    sourceReviewed: false,
    liveVerified: false,
    appearance: '',
    motionAndInteraction: '',
    variantComparison: '',
    propsAndDefaults: '',
    dependenciesAndAssets: '',
    limitations: '',
    flozioFit: '',
    fitRationale: '',
    tags: [],
    evidence: ''
  }
})

const counts = {
  registryRecords: items.length,
  components: items.filter((item) => item.kind === 'component').length,
  blocks: items.filter((item) => item.kind === 'block').length,
  sourceFiles: items.reduce((sum, item) => sum + item.files.length, 0),
  sourceReviewed: 0,
  liveVerified: 0
}
const catalog = {
  library: 'ShadcnSpace',
  homepage: 'https://shadcnspace.com/',
  repository: 'https://github.com/shadcnspace/shadcnspace',
  officialRegistry: 'https://shadcnspace.com/r/registry.json',
  inventorySource: 'Pinned repository registry.json, with direct source files and source configuration crosswalk pending',
  inventoryRetrievedAt: new Date().toISOString().slice(0, 10),
  sourceCheckout: '.component-lab-cache/shadcnspace-source (gitignored)',
  sourceRevision: revision,
  license: 'MIT',
  licensePath: 'LICENSE',
  scope: { ...counts, publishedFlavorRecordsReviewed: 0, paidAndUnlistedBoundary: 'Not reconciled; registry.json is the current pinned public source denominator, official site totals are separate and mixed-tier.' },
  counts: { ...counts, reviewedRegistryRecords: 0, reviewedSourceFiles: 0 },
  reviewCursor: { nextComponent: items[0]?.id ?? null, nextSourceFile: items[0]?.files[0]?.path ?? null, nextIndex: 0 },
  components: items
}

fs.mkdirSync(out, { recursive: true })
fs.writeFileSync(path.join(out, 'catalog.json'), `${JSON.stringify(catalog, null, 2)}\n`)
fs.writeFileSync(path.join(out, 'source-reviews.md'), `# ShadcnSpace direct source reviews\n\nPinned revision: \`${revision}\` (MIT).\n\nThe inventory is not source-complete. Continue from the exact cursor in \`catalog.json\`; compare every published implementation flavor and reconcile the pinned registry against the official site before setting a completion status.\n`)
fs.writeFileSync(path.join(out, 'README.md'), `# ShadcnSpace source research\n\n- Pinned repository commit: \`${revision}\`\n- License: MIT (LICENSE)\n- Isolated checkout: \`.component-lab-cache/shadcnspace-source/\` (gitignored)\n- Pinned registry records: ${counts.registryRecords} (${counts.components} components, ${counts.blocks} blocks); ${counts.sourceFiles} referenced source files\n- Source-reviewed: 0/${counts.registryRecords}; live-verified: 0; next cursor: \`${items[0]?.id}\`\n- The official site advertises larger mixed free/Pro totals; these are not treated as the denominator until reconciled against current registry access and paid boundaries.\n\nThis is inventory only. Read \`source-reviews.md\` and \`catalog.json\` and complete direct source, flavor, props, interaction, limitations, and Flozio-fit analysis for each record.\n`)
console.log(JSON.stringify({ revision, ...counts, first: items[0]?.id, last: items.at(-1)?.id }))
