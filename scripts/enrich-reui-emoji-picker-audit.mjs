import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';

const manifestPath = 'component-research/reui/catalog.json';
const catalog = JSON.parse(await readFile(manifestPath, 'utf8'));
const sourceRoot = '.component-lab-cache/reui-source/registry-reui/bases';
const files = [];
for (const flavor of ['base', 'radix']) {
  const sourcePath = `${sourceRoot}/${flavor}/reui/emoji-picker.tsx`;
  const bytes = await readFile(sourcePath);
  files.push({
    flavor,
    sourcePath,
    sourceSha256: createHash('sha256').update(bytes).digest('hex'),
  });
}
const audit = {
  name: 'Emoji Picker',
  category: 'emoji-picker',
  status: 'complete',
  sourceRevision: catalog.sourceRevision,
  license: catalog.repositoryLicense,
  sharedFlavorImplementationFiles: files,
  themeStyles: [],
  counts: { flavorImplementations: 2, examplePairs: 8, namedThemes: 8 },
  directDependencies: {
    '@base-ui/react': '1.5.0',
    'radix-ui': '1.6.2',
    'emojibase-data': '17.0.0 (default pinned CDN data release)',
  },
  themeNote: 'There is no dedicated Emoji Picker CSS file; cell, selected, focus, header, typography and surface classes are composed in the shared TSX source and inherited from local themed Button, DropdownMenu, Empty, InputGroup, Popover, Skeleton and Tabs primitives.',
  nextAudit: 'event-calendar',
};
catalog.sharedImplementationAudits = [
  ...(catalog.sharedImplementationAudits ?? []).filter((item) => item.category !== audit.category),
  audit,
];
catalog.sharedAuditCursor = 'event-calendar';
catalog.counts.sharedImplementationAuditsComplete = catalog.sharedImplementationAudits.filter((item) => item.status === 'complete').length;
catalog.counts.sharedImplementationAuditsPending = 9 - catalog.counts.sharedImplementationAuditsComplete;
await writeFile(manifestPath, `${JSON.stringify(catalog, null, 2)}\n`);

const auditPath = 'component-research/reui/shared-implementation-audits.md';
let auditDoc = await readFile(auditPath, 'utf8');
const auditHeading = '## Emoji Picker shared implementation and theme audit';
const auditText = `${auditHeading}\n\nAudited the two 3,199-line Base/Radix shared implementations at the pinned MIT revision; source paths and SHA-256 hashes are recorded in the catalog. The components are custom implementations, not a wrapper around an emoji-picker package. They compose local Button, DropdownMenu, Empty, InputGroup, Popover, Skeleton, Tabs and IconPlaceholder. The default data source is the pinned emojibase-data 17.0.0 CDN release; data can be supplied or self-hosted. Locale messages/data are fetched as required, while shortcode maps are optional and can fail without disabling the picker. Settled and in-flight fetches are cached by source/locale/preset; failed requests are evicted so retry works. Typed search is local and does not send queries to the CDN.\n\nThe panel is a constrained-height, eight-column (default) Unicode emoji grid, with recent/custom/category sections, category jump tabs, search results, optional footer preview and skin-tone selector. Small/default/large cells are 26/30/38px with 16/20/26px glyphs. Auto columns use ResizeObserver. The virtual grid renders visible rows plus four-row overscan, keeps the highlighted row mounted for aria-activedescendant, pins group headings, hides the scrollbar and fades scroll edges. Custom image emoji render by src; otherwise the platform emoji font stack is used. Canvas probes compare emoji-version samples to filter glyphs unsupported by a device; probe failure errs toward showing all.\n\nSearch folds accents and normalizes Hiragana to Katakana, ignores colons around shortcode queries, and requires every query term to match. Exact emoji values score 1000; exact labels/shortcodes 100; shortcode prefixes 80; label prefixes 75; word prefixes 70; tag exact/prefix/substring 60/50/20, with substring fallbacks. Ties preserve source order. Search ranking is based on label, tags and configured shortcode aliases. Categories only affect visible sections; use filter to exclude items from both the grid and search.\n\nSelection supports controlled/uncontrolled single or multiple values, optional maximum, controlled search/open, custom emoji/categories, renderEmoji, form submission and callback hooks. Single selection closes by default; multiple remains open; Shift-click keeps the picker open. onEmojiSelect runs on addition, not removal. Recents default to two rows and frequent-use order; recent/tone state uses origin-wide localStorage keys unless overridden or set to null for memory-only use. Storage denial falls back to in-memory state; keys should be user-scoped in shared-account contexts. Form reset returns to the initial value; multiple values serialize comma-separated. Touch opens directly to the list to avoid popping a virtual keyboard.\n\nKeyboard navigation supports arrows (RTL-aware), Home/End, PageUp/PageDown, Enter/Space, and typing-to-search. Search/list use combobox/listbox semantics, selected/disabled position metadata, a live status/count region, and an announced chosen label. The popover traps Tab through its contents; Escape closes it. Inline composition clears query on Escape. Pointer move previews/highlights; pointer-down preserves control focus. Explicit emojiVersion skips device support probing; auto uses canvas. There is no explicit reduced-motion branch in the custom source; local primitive popover and skeleton motion is inherited. Grid cell transitions are 100ms; no continuous animation.\n\nBoth flavors share the same data/search/selection/render logic. Material adapter differences are Base Popover/DropdownMenu triggers using render versus Radix asChild; Base sets initial/final focus on popup and restores focus after nested tone-menu close using requestAnimationFrame, while Radix uses open/close autofocus callbacks and relies on primitive close focus restoration. Base manually activates category tabs; Radix uses its Tabs primitive. Eight named theme styles are carried by inline utility classes and inherited local primitives, not a dedicated stylesheet: theme-dependent cell radius, selected primary tint/ring and focus ring; Sera uses uppercase tracked headers. No exact style file is missing from the audit.\n\nLimitations/Flozio fit: first use can require locale/CDN requests; self-host or provide data for offline/privacy-sensitive products. Native glyph appearance varies by OS; use renderEmoji for consistent branded assets. Browser canvas support probing can be unavailable and then displays all versions. Default recents and skin tone persist by origin unless configured. Search results include all kept emoji regardless of visible categories. Candidate for comment/reaction/reply composer affordances where emoji input is useful; conditional for a compact status icon; reject as decoration that competes with core workflow. Example-level concerns (fixture encoding, locale text, local mock-only data) remain in their individual reviews. Source-derived; no live render. Next shared audit cursor: event-calendar.\n`;
if (auditDoc.includes(auditHeading)) auditDoc = `${auditDoc.slice(0, auditDoc.indexOf(auditHeading)).trimEnd()}\n\n`;
await writeFile(auditPath, `${auditDoc.trimEnd()}\n\n${auditText}`);

const reviewsPath = 'component-research/reui/source-reviews.md';
let reviews = await readFile(reviewsPath, 'utf8');
const start = reviews.indexOf('### Emoji Picker (example 1)');
const end = reviews.indexOf('### Empty (examples 1-20)', start);
const note = `### Emoji Picker shared implementation/theme audit\n\nThe two custom Base/Radix picker implementations and all eight named theme treatments are audited in [shared-implementation-audits.md](shared-implementation-audits.md); exact flavor source hashes and dependency versions are in the catalog. Search scoring, locale/data caching, glyph support probing, virtual layout, selection/storage/form/keyboard behavior, focus adapter differences, limits and Flozio fit are recorded there.\n\n`;
if (start >= 0 && end > start) reviews = `${reviews.slice(0, start)}${reviews.slice(start, end).replace(/These examples use only local mock state[\s\S]*?Exact next cursor: [^\\n]+\n/, '')}${note}${reviews.slice(end)}`;
await writeFile(reviewsPath, reviews);
console.log('Recorded Emoji Picker shared implementation audit; next cursor event-calendar.');
