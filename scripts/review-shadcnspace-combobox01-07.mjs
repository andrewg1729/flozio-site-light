import fs from 'node:fs'

const catalogPath = 'component-research/shadcnspace/catalog.json'
const c = JSON.parse(fs.readFileSync(catalogPath, 'utf8'))
const records = [
  {
    id: 'combobox-01',
    appearance: 'Outline searchable select with a leading technology icon and selected label, trailing chevron, and a popover list whose rows pair icons with names and a checkmark for the current choice.',
    motionAndInteraction: 'Controlled open state drives a Popover around a Command search list. Choosing a technology stores its value and closes the popover; choosing the already selected value clears it. Ten hard-coded tools are searchable. Selection icon and label are resolved from the static list.',
    variantComparison: 'Icon flavor adds per-option iconography and repeats the chosen icon in the trigger; unlike the adjacent plain region and organization examples, it emphasizes scanning categories rather than geographic or account labels.',
    propsAndDefaults: 'No public props; value starts empty, popover closed. Static techStack entries provide value, label and Lucide icon.',
    dependenciesAndAssets: 'Local Button, Command, Popover components; lucide-react icons; React useId/useState. No remote assets.',
    limitations: 'Static choices and no external value/change API. Search behavior and keyboard semantics are delegated to local Command/Popover primitives, not traced here. Accessible name is placeholder text plus combobox role; no explicit aria-label. Copy says “component” where items are tools.',
    flozioFit: 'good',
    fitRationale: 'A useful compact searchable picker for selecting product integrations or workspace technology, especially when categories benefit from recognizable icons.',
    tags: ['combobox', 'searchable-select', 'icons', 'integration-picker', 'popover', 'static-options'],
    evidence: 'Read complete component and static option data, selected trigger rendering, command filtering/list and state transitions. Shared behavior relies on local Command and Popover primitives. Pinned MIT commit ' + c.sourceRevision + '; source URL/hash recorded.'
  },
  {
    id: 'combobox-02',
    appearance: 'Plain outline region selector with chevron; the popover presents a searchable single-column list and a blue animated-in check icon beside the selected region.',
    motionAndInteraction: 'Popover/Command search over eight fixed deployment-region codes. Selecting a command item stores currentValue and closes; selecting it again clears. Check styling uses scale/transition utility classes, but there is no explicit animation state or motion library.',
    variantComparison: 'Compared with 01, removes row/selected icons and focuses on readable region names; uses a custom blue check style. The source data includes a mojibake São Paulo label.',
    propsAndDefaults: 'No public props; initial value empty, closed state; fixed region list.',
    dependenciesAndAssets: 'Local Button, Command, Popover, cn; lucide Check and ChevronsUpDown icons.',
    limitations: 'Static choices, no value/onChange API. “Custom check icon” is actually the standard CheckIcon with styling. São Paulo is incorrectly encoded as “SÃ£o Paulo” in source. Search and keyboard details depend on shared primitives.',
    flozioFit: 'good',
    fitRationale: 'Directly useful for a region or deployment setting in an account setup flow; fix source text and connect it to controlled application state.',
    tags: ['combobox', 'searchable-select', 'deployment-region', 'custom-check-style', 'static-options', 'encoding-defect'],
    evidence: 'Read complete component and options, including selected state and display encoding. Shared Command/Popover behavior is delegated to local primitives. Pinned MIT commit ' + c.sourceRevision + '; source URL/hash recorded.'
  },
  {
    id: 'combobox-03',
    appearance: 'Searchable organization picker with a default Vercel selection, selected checkmark, and a separated “New organization” row with plus icon at the bottom of the popover.',
    motionAndInteraction: 'Selecting one of four static organizations updates state (or clears the current value) and closes the popover. The footer row is a ghost Button inside CommandGroup; it has no click handler and therefore is only an affordance, not a working create action.',
    variantComparison: 'Adds a persistent create-action footer to the basic searchable selector; unlike 07, it does not create an option or manage query text.',
    propsAndDefaults: 'No public props; default value is “vercel”; popover starts closed. Organization options are fixed.',
    dependenciesAndAssets: 'Local Button, Command, Popover, cn; lucide Check, ChevronsUpDown and Plus icons.',
    limitations: 'New organization button is inert; options and state are demo-local, with no controlled API or persistence. Search/keyboard semantics come from shared primitives.',
    flozioFit: 'conditional',
    fitRationale: 'The layout is a strong workspace/account switcher pattern, but the create row must be wired to a real creation flow before use.',
    tags: ['combobox', 'organization-picker', 'searchable-select', 'create-action-affordance', 'inert-button', 'popover'],
    evidence: 'Read complete component, option data, selected default and footer button markup; verified the footer has no handler. Shared primitive behavior is delegated. Pinned MIT commit ' + c.sourceRevision + '; source URL/hash recorded.'
  },
  {
    id: 'combobox-04',
    appearance: 'Compact searchable timezone picker; selected value displays a GMT offset followed by a humanized IANA timezone name, with a truncating trigger and simple checkmark rows.',
    motionAndInteraction: 'Builds options from Intl.supportedValuesOf("timeZone"), formats each using Intl.DateTimeFormat shortOffset, then sorts by an integer parsed from the offset. Popover search selection toggles the value and closes.',
    variantComparison: 'Unlike fixed-option comboboxes, generates the browser-supported timezone list and adds calculated offset labels. This is a data-generation variation rather than a visual animation flavor.',
    propsAndDefaults: 'No public props; defaults to Indian/Cocos, closed popover. Options are derived from runtime Intl support.',
    dependenciesAndAssets: 'Local Button, Command, Popover, cn; Intl.DateTimeFormat and Intl.supportedValuesOf; lucide Check and ChevronsUpDown.',
    limitations: 'Intl.supportedValuesOf is not available in older runtimes. Sorting parses only the integer portion of GMT offsets, so half/quarter-hour offsets can tie or sort incorrectly, and offset text depends on current runtime/date rules. Large generated list is not virtualized. No controlled API.',
    flozioFit: 'good',
    fitRationale: 'A ready visual pattern for account timezone preferences once runtime support/fallback and accurate numeric sorting are addressed.',
    tags: ['combobox', 'timezone-picker', 'intl', 'generated-options', 'offset-labels', 'sorting-edge-case'],
    evidence: 'Read full option-generation and formatting pipeline, default value, sorting expression, and selection flow. Intl behavior is identified from direct calls; shared Command/Popover behavior is delegated. Pinned MIT commit ' + c.sourceRevision + '; source URL/hash recorded.'
  },
  {
    id: 'combobox-05',
    appearance: 'Searchable user picker with an avatar and name in the trigger; list rows show a larger avatar, name, and email, with a checkmark on the selected person.',
    motionAndInteraction: 'Searches six static user names via Command; selecting a name stores it and closes the popover, and the trigger resolves the selected record. Avatar fallback displays the first character of the name.',
    variantComparison: 'Adds identity-rich options (avatar, name, email) compared with text-only selectors. Although each record has a status field, no status indicator is rendered in either trigger or list.',
    propsAndDefaults: 'No public props; selected user starts empty; six fixed records include name/email/avatar URL/status.',
    dependenciesAndAssets: 'Local Avatar, Button, Command, Popover; lucide Check and ChevronsUpDown; six remote WebP profile images hosted by shadcnspace.com.',
    limitations: 'Remote avatars depend on the publisher host; status metadata is unused. No controlled value API or persistence. Fallback only uses first name character. Search/accessibility specifics are delegated to shared primitives.',
    flozioFit: 'good',
    fitRationale: 'Useful for selecting a collaborator, owner, or assignee when identity context matters; production use should provide app-owned people data and image fallbacks.',
    tags: ['combobox', 'user-picker', 'avatar', 'email', 'remote-images', 'assignee-selection'],
    evidence: 'Read full user records, avatar/fallback rendering, trigger/list layouts and state transitions; confirmed status is not consumed. Remote image URLs recorded from source. Shared Command/Popover behavior is delegated. Pinned MIT commit ' + c.sourceRevision + '; source URL/hash recorded.'
  },
  {
    id: 'combobox-06',
    appearance: 'Country selector with a small flag and truncated country name in the trigger, a downward chevron, and flag/name rows with a checkmark in a searchable popover.',
    motionAndInteraction: 'Searches six static countries. Selecting a row stores Command currentValue (the country label) and closes. The trigger correctly looks up by label; the row check condition compares that label state to the country numeric value, so the selected check never appears after selection.',
    variantComparison: 'Adds flag imagery and country names instead of icon or avatar treatments. Uses a down-chevron rather than the paired chevrons used by sibling examples.',
    propsAndDefaults: 'No public props; value starts empty and stores selected label; six fixed country records use numeric string IDs.',
    dependenciesAndAssets: 'Local Button, Command, Popover; lucide Check and ChevronDown; six remote SVG flag assets from images.shadcnspace.com.',
    limitations: 'Source bug prevents selected-row checkmark due to label-vs-ID comparison. Flag assets are remote; trigger and menu use slightly different flag dimensions/shapes. Static list, no controlled API.',
    flozioFit: 'conditional',
    fitRationale: 'A recognizable country picker pattern, but fix selected-state comparison and use a maintained country dataset/localized labels before relying on it for billing or profile settings.',
    tags: ['combobox', 'country-picker', 'flags', 'remote-svg', 'selected-state-bug', 'searchable-select'],
    evidence: 'Read complete component and country records; traced the value written by onSelect against both trigger lookup and selected-row check comparison, identifying the mismatch directly. Remote flag URLs recorded. Shared primitive behavior is delegated. Pinned MIT commit ' + c.sourceRevision + '; source URL/hash recorded.'
  },
  {
    id: 'combobox-07',
    appearance: 'Searchable label picker with colored-dot labels, check indicators and a query-specific “Create [label]” row with plus icon and badge; selected label repeats its color dot in the trigger.',
    motionAndInteraction: 'Controlled query determines exact-match/create visibility. Creating lowercases and hyphenates whitespace for the key, assigns colors cyclically, appends the label, selects it, clears query and closes. Existing item selection toggles selection. Popover content mounts only after a 50ms timer when opened; cleanup runs on close.',
    variantComparison: 'Extends the inert create-footer pattern in 03 into a query-aware inline creator; this is the only sibling that mutates the option set and uses label color metadata.',
    propsAndDefaults: 'No public props; five initial labels, empty selection/query, closed popover; six creation colors cycle via ref.',
    dependenciesAndAssets: 'Local Badge, Button, Command, Popover, cn; React state/ref/effect; lucide Check, ChevronsUpDown and Plus.',
    limitations: 'New values can collide when different labels normalize to the same lowercase hyphenated key; no persistence, duplicate-key prevention beyond case-insensitive exact label match, rename/delete, or external change callback. 50ms mount delay is a hard-coded timing workaround. Search and keyboard semantics are delegated.',
    flozioFit: 'good',
    fitRationale: 'Useful for issue taxonomy or project tags where users can create labels inline; production version should normalize uniqueness, persist labels, and expose controlled state.',
    tags: ['combobox', 'creatable-select', 'labels', 'color-dots', 'inline-create', 'slug-collision-risk'],
    evidence: 'Read complete state/effect, match/create logic, slug generation, color cycling, row rendering and selection flow. Confirmed create mutation is local-only and exact-match check is label-based. Shared Command/Popover behavior is delegated. Pinned MIT commit ' + c.sourceRevision + '; source URL/hash recorded.'
  }
]

for (const data of records) {
  const x = c.components.find(y => y.id === data.id)
  if (!x) throw Error('missing ' + data.id)
  Object.assign(x, data, { reviewStatus: 'source-reviewed', sourceStatus: 'source-reviewed', sourceReviewed: true })
}

const lastIndex = c.components.findIndex(y => y.id === records.at(-1).id)
c.counts.reviewedRegistryRecords = c.components.filter(y => y.sourceReviewed).length
c.counts.reviewedSourceFiles = c.components.filter(y => y.sourceReviewed).reduce((s, y) => s + y.files.length, 0)
c.counts.sourceReviewed = c.counts.reviewedRegistryRecords
c.counts.liveVerified = 0
c.reviewCursor = { nextComponent: c.components[lastIndex + 1]?.id ?? null, nextSourceFile: c.components[lastIndex + 1]?.files[0]?.path ?? null, nextIndex: lastIndex + 1 }
c.scope.sourceReviewed = c.counts.reviewedRegistryRecords
c.scope.liveVerified = 0
fs.writeFileSync(catalogPath, JSON.stringify(c, null, 2) + '\n')

const readmePath = 'component-research/shadcnspace/README.md'
let readme = fs.readFileSync(readmePath, 'utf8')
readme = readme.replace(/Source-reviewed: \d+\/504; source files reviewed: \d+\/667; live-verified: 0; next cursor: `[^`]+`/, `Source-reviewed: ${c.counts.reviewedRegistryRecords}/504; source files reviewed: ${c.counts.reviewedSourceFiles}/667; live-verified: 0; next cursor: \`${c.reviewCursor.nextComponent}\``)
readme = readme.replace(/Research is in progress[\s\S]*$/, `Research is in progress, not complete. ${c.counts.reviewedRegistryRecords} registry records have direct source notes; continue from \`${c.reviewCursor.nextComponent}\`. Source-review and live-verification counts remain distinct. Reconcile the official site inventory/free-Pro boundary and compare any alternate published flavor before claiming completion.\n`)
fs.writeFileSync(readmePath, readme)

const reviewsPath = 'component-research/shadcnspace/source-reviews.md'
let reviews = fs.readFileSync(reviewsPath, 'utf8')
for (const data of records) {
  const x = c.components.find(y => y.id === data.id)
  reviews = reviews.replace(new RegExp(`\\n## ${data.id}[^\\n]*[\\s\\S]*?(?=\\n## |$)`, 'g'), '')
  reviews += `\n## ${data.id} — ${x.title}\n\n${x.appearance}\n\n${x.motionAndInteraction}\n\n${x.variantComparison}\n\n**Props/defaults:** ${x.propsAndDefaults}\n\n**Dependencies/assets:** ${x.dependenciesAndAssets}\n\n**Limitations:** ${x.limitations}\n\n**Flozio fit (${x.flozioFit}):** ${x.fitRationale}\n\n**Tags:** ${x.tags.join(', ')}\n\n${x.evidence}\n`
}
fs.writeFileSync(reviewsPath, reviews)

console.log(JSON.stringify({ reviewed: c.counts.reviewedRegistryRecords, sourceFilesReviewed: c.counts.reviewedSourceFiles, nextComponent: c.reviewCursor.nextComponent, nextSourceFile: c.reviewCursor.nextSourceFile }))
