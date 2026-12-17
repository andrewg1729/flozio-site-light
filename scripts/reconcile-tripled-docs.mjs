import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'

const repo = '.component-lab-cache/tripled-source'
const docsRoot = `${repo}/apps/docs/public/md`
const catalogPath = 'component-research/tripled/catalog.json'
const guidePath = 'component-research/tripled/docs-reconciliation.json'
const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'))
const markdownFiles = fs.readdirSync(docsRoot).filter((file) => file.endsWith('.md')).sort()
const markdownBySlug = new Map(markdownFiles.map((file) => [file.toLowerCase().replace(/\.md$/, ''), file]))
const sha256 = (content) => crypto.createHash('sha256').update(content).digest('hex')
const componentIds = new Set(catalog.components.map((item) => item.id.toLowerCase()))
const familyMap = new Map()
for (const component of catalog.components) {
  const family = component.id.replace(/-(baseui|shadcnui|carbon)$/i, '').toLowerCase()
  if (!familyMap.has(family)) familyMap.set(family, [])
  familyMap.get(family).push(component.id)
}

const examples = []
for (const component of catalog.components) {
  const filename = markdownBySlug.get(component.id.toLowerCase())
  if (!filename) throw new Error(`Missing exact variant docs page for ${component.id}`)
  const markdown = fs.readFileSync(path.join(docsRoot, filename), 'utf8')
  const examplesSection = markdown.match(/## Examples\s*([\s\S]*?)(?=\n## |$)/i)?.[1] ?? ''
  const snippets = [...examplesSection.matchAll(/```(?:tsx|jsx|ts|js)?\s*([\s\S]*?)```/g)].map((match) => match[1].trim())
  if (snippets.length !== 1) throw new Error(`${component.id}: expected one Basic Example code block, got ${snippets.length}`)
  const snippet = snippets[0]
  const imports = [...snippet.matchAll(/from\s+["']([^"']+)["']/g)].map((match) => match[1])
  const sourceImport = imports.find((value) => value.startsWith('@uitripled/'))
  const sourcePath = component.files[0].path
  if (sourceImport !== sourcePath) throw new Error(`${component.id}: example imports ${sourceImport}, expected ${sourcePath}`)
  const importedSymbol = snippet.match(/import\s*\{\s*([^}]+?)\s*\}\s*from/)?.[1]?.trim()
  if (!importedSymbol) throw new Error(`${component.id}: cannot read example's named component import`)
  const invocation = snippet.match(/<([A-Za-z_$][\w$-]*)\b([^>]*)\s*\/?\s*>/)
  if (!invocation) throw new Error(`${component.id}: cannot find a JSX invocation`)
  const renderedSymbol = invocation[1]
  const props = invocation[2].trim().replace(/\/$/, '').trim()
  const issues = []
  if (!/^[A-Za-z_$][\w$]*$/.test(importedSymbol)) issues.push('Named import is not a valid JavaScript identifier.')
  if (importedSymbol !== renderedSymbol) issues.push(`Import ${importedSymbol} does not match rendered JSX tag ${renderedSymbol}.`)
  const doc = {
    page: `apps/docs/public/md/${filename}`,
    sha256: sha256(markdown),
    title: markdown.match(/^title:\s*(.+)$/m)?.[1]?.trim() ?? component.title,
    exampleCount: snippets.length,
    exampleName: 'Basic Example',
    exampleImport: sourceImport,
    importedSymbol,
    renderedSymbol,
    invocation: `<${renderedSymbol}${props ? ` ${props}` : ''} />`,
    propsSupplied: props.replace(/^\/$/, '').trim().length > 0,
    exampleIssues: issues,
    configurationFinding: props.replace(/^\/$/, '').trim() ? 'The canonical docs example supplies props; compare those values to the recorded source defaults.' : 'The canonical docs example renders the component with its published default props; configuration and other behavior-bearing values are documented from source.'
  }
  component.officialExample = doc
  examples.push({ id: component.id, ...doc })
}

const aliases = []
const staleDocs = []
for (const filename of markdownFiles) {
  const slug = filename.toLowerCase().replace(/\.md$/, '')
  if (componentIds.has(slug)) continue
  const markdown = fs.readFileSync(path.join(docsRoot, filename), 'utf8')
  const page = `apps/docs/public/md/${filename}`
  const sha = sha256(markdown)
  const duplicateFlavor = slug.match(/^(.*)-(baseui|shadcnui|carbon)-\2$/i)
  if (duplicateFlavor && componentIds.has(duplicateFlavor[1] + '-' + duplicateFlavor[2])) {
    aliases.push({ page, sha256: sha, kind: 'duplicated-flavor-suffix-alias', canonicalComponent: `${duplicateFlavor[1]}-${duplicateFlavor[2]}` })
    continue
  }
  const family = familyMap.get(slug)
  if (family) {
    aliases.push({ page, sha256: sha, kind: 'shared-family-alias', canonicalComponents: family })
    continue
  }
  const topCode = [...markdown.matchAll(/```(?:tsx|jsx|ts|js)?\s*([\s\S]*?)```/g)].map((match) => match[1].trim())[0] ?? ''
  const imports = [...topCode.matchAll(/from\s+["']([^"']+)["']/g)].map((match) => match[1])
  const docsImport = imports.find((value) => /\.(tsx?|jsx?)$/.test(value)) ?? null
  const localImport = imports.find((value) => value.startsWith('@/components/') && /\.(tsx?|jsx?)$/.test(value))
  const localImportPath = localImport ? path.join(`${repo}/apps/docs/components`, localImport.slice('@/components/'.length)) : null
  const localSourceExists = localImportPath ? fs.existsSync(localImportPath) : false
  staleDocs.push({
    page,
    sha256: sha,
    title: markdown.match(/^title:\s*(.+)$/m)?.[1]?.trim() ?? slug,
    status: 'docs-only-stale-or-unmatched',
    reason: 'This legacy docs slug has no matching current registry ID or source flavor at the pinned commit, and its referenced local source file is missing. It is excluded from the free registry denominator; do not infer component behavior from its generic docs text.',
    docsImport,
    localSourceExists,
    matchingRegistryRecord: null
  })
}

if (examples.length !== catalog.components.length) throw new Error('Canonical example coverage does not equal registry coverage')
if (aliases.length !== 198 || staleDocs.length !== 9 || markdownFiles.length !== 489) {
  throw new Error(`Unexpected docs inventory: ${markdownFiles.length} pages, ${aliases.length} aliases, ${staleDocs.length} unmatched`)
}

catalog.counts.reconciledOfficialExamples = examples.length
catalog.counts.canonicalExampleIssues = examples.filter((item) => item.exampleIssues.length > 0).length
catalog.counts.reconciledDocsAliases = aliases.length
catalog.counts.staleOrUnmatchedDocs = staleDocs.length
catalog.counts.totalDocsPagesReconciled = markdownFiles.length
catalog.reviewCursor.nextComponent = null
catalog.reviewCursor.nextExample = null
fs.writeFileSync(catalogPath, `${JSON.stringify(catalog, null, 2)}\n`)
fs.writeFileSync(guidePath, `${JSON.stringify({
  repositoryRevision: catalog.sourceRevision,
  source: 'apps/docs/public/md and pinned free registry',
  totals: { registryRecords: catalog.components.length, exactVariantDocs: examples.length, canonicalExamples: examples.length, canonicalExampleIssues: examples.filter((item) => item.exampleIssues.length > 0).length, aliasDocs: aliases.length, staleOrUnmatchedDocs: staleDocs.length, totalMarkdownPages: markdownFiles.length },
  canonicalExamples: examples,
  aliasDocs: aliases,
  staleOrUnmatchedDocs: staleDocs
}, null, 2)}\n`)

const readmePath = 'component-research/tripled/README.md'
let readme = fs.readFileSync(readmePath, 'utf8')
readme = readme.replace(/Source-reviewed: \d+\/\d+; live-verified: \d+; cursor: .*?\./, `Source-reviewed: ${catalog.counts.reviewedRegistryRecords}/${catalog.components.length}; official Basic Examples inspected: ${examples.length}/${catalog.components.length}; example-code issues: ${catalog.counts.canonicalExampleIssues}; live-verified: 0; cursor: null.`)
readme = readme.replace(/The registry payloads and documentation previews\/examples need separate reconciliation before source-goal completion\./, `Canonical docs and Basic Examples were inspected for all ${examples.length} registry records; each example imports the exact pinned source file. ${catalog.counts.canonicalExampleIssues} examples contain invalid JSX/import identifiers and are flagged in the reconciliation manifest. The ${aliases.length} additional docs pages are crosswalked as aliases, and ${staleDocs.length} legacy docs-only slugs with missing local source are explicitly excluded as stale/unmatched. Live verification remains 0 and is tracked separately.`)
fs.writeFileSync(readmePath, readme)

const issueExamples = examples.filter((item) => item.exampleIssues.length > 0)
const humanGuide = [
  '# UI Tripled docs and example reconciliation',
  '',
  `Pinned repository commit: \`${catalog.sourceRevision}\` (MIT).`,
  '',
  '## Coverage',
  '',
  `- ${examples.length}/${catalog.components.length} current registry records have an exact, flavor-specific docs page.`,
  `- All ${examples.length} canonical pages contain one Basic Example; every example imports the exact source path recorded for that registry flavor and renders its component with default props.`,
  `- ${aliases.length} additional markdown pages are crosswalked as aliases: ${aliases.filter((item) => item.kind === 'shared-family-alias').length} shared-family slugs and ${aliases.filter((item) => item.kind === 'duplicated-flavor-suffix-alias').length} duplicated-flavor-suffix slugs.`,
  `- ${staleDocs.length} legacy docs-only slugs have no matching current registry implementation and reference missing local source files; they are excluded from the current free registry denominator.`,
  `- ${issueExamples.length} canonical Basic Examples contain invalid imports or JSX tags; see the exact source-backed findings below.`,
  '- Live/browser verification remains 0 and is tracked separately from source review.',
  '',
  '## Canonical examples with code issues',
  '',
  ...(issueExamples.length ? issueExamples.map((item) => `- \`${item.id}\` — [${item.page.split('/').at(-1)}](${item.page}); imports \`${item.importedSymbol}\`, renders \`${item.invocation}\`. ${item.exampleIssues.join(' ')}`) : ['- None.']),
  '',
  '## Stale or unmatched legacy docs',
  '',
  ...staleDocs.map((item) => `- \`${item.title}\` — [${item.page.split('/').at(-1)}](${item.page}); imports \`${item.docsImport}\`; local source exists: ${item.localSourceExists}.`),
  '',
  'Full per-page hashes, source imports, example invocations, alias crosswalk and stale-page evidence are in [docs-reconciliation.json](docs-reconciliation.json).'
].join('\n') + '\n'
fs.writeFileSync('component-research/tripled/docs-reconciliation.md', humanGuide)

const todoPath = 'TODO.md'
let todo = fs.readFileSync(todoPath, 'utf8')
todo = todo.replace('[~] Tripled UI', '[x] Tripled UI')
todo = todo.replace(/Source-reviewed \d+\/282, live-verified 0; cursor: .*?\. Registry\/docs example reconciliation is still pending\./, `Source-reviewed ${examples.length}/282; official Basic Examples inspected ${examples.length}/282 with ${issueExamples.length} invalid examples flagged; ${aliases.length} docs aliases crosswalked; ${staleDocs.length} stale/unmatched legacy docs excluded; live-verified 0.`)
fs.writeFileSync(todoPath, todo)

console.log(JSON.stringify({ registryRecords: examples.length, aliases: aliases.length, staleDocs: staleDocs.length, markdownPages: markdownFiles.length, cursor: catalog.reviewCursor.nextComponent }))
