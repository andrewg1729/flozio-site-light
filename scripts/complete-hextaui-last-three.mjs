import fs from 'node:fs';
import path from 'node:path';

const base = path.resolve('component-research/hextaui');
const catalogPath = path.join(base, 'catalog.json');
const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'));
const reviewsPath = path.join(base, 'source-reviews.md');
let reviews = fs.readFileSync(reviewsPath, 'utf8');
const rev = catalog.sourceRevision;
const records = {
  tooltip: {
    appearance: 'A compact floating hint anchored to a trigger, with optional arrow, shortcut keycaps, rich text, and side-aware placement. The implementation uses Base UI positioning and collision handling; source describes a popup rather than a persistent content panel.',
    motionAndInteraction: 'Provider defaults are a 300ms open delay, zero close delay, and 400ms skip-delay window; groups use 100ms close delay and share an open handle for rapid movement between adjacent triggers. Detached handles allow separate triggers to feed one tooltip. Placement supports four sides and alignment, flips around collisions, and uses cursor anchoring where configured. Direction is sampled when opening. Reduced motion removes the larger transition in favor of opacity. Disabled triggers can be wrapped to remain discoverable.',
    variantComparison: 'Compared all 10 examples: arrow; controlled open state with reason; toolbar shortcut hints; detached tooltip shared across avatar triggers; disabled trigger/root; long copy and URL; RTL inline-end arrow; keyboard shortcuts; all four sides; and a toolbar placement example. These vary trigger wiring, content, direction, and placement rather than defining separate visual skins.',
    propsAndDefaults: 'Tooltip provider exposes delayDuration=300, closeDelay=0, timeout=400, disableHoverableContent=false, and groupDelay=100. Root can be controlled with open/onOpenChange and trigger/content can set side, align, sideOffset, and collision behavior. Arrow placement adds an 8px offset; the normal popup uses 6px. Detached content accepts a handle and trigger identifiers. Accessibility and keyboard/focus behavior are delegated to Base UI.',
    dependenciesAndAssets: 'Base UI React tooltip primitives, Tailwind CSS v4 styling, project cn helper, and example-only Tabler icons plus Button, Kbd, Avatar registry dependencies. No media assets.',
    limitations: 'Hover hints are supplementary and should not contain required instructions or interactive controls. Disabled native controls need a wrapper to receive hover/focus. Provider/group timing and shared-handle semantics can affect nested tooltip composition. Position and visual rendering are source-inferred, not live-verified.',
    flozioFit: 'Useful for icon-only controls, toolbar actions, compact data views, and shortcut discovery in a real Flozio workflow.',
    fitRationale: 'Explains controls without adding persistent copy; pair with accessible labels and keep essential meaning visible elsewhere.',
    tags: ['tooltip','hint','hover','focus','keyboard-shortcut','toolbar','detached-trigger','rtl','collision-positioning']
  },
  tree: {
    appearance: 'A hierarchical row list with disclosure chevrons, optional connector lines, labels/icons, selection styling, and optional checkboxes. Rows are compact; default row height is 32px with a 40px coarse-pointer target, while small rows are 28px with a 36px coarse-pointer target.',
    motionAndInteraction: 'Tree uses a roving active row and ARIA tree/treeitem/group semantics. Arrow keys move through visible rows and expand/collapse; Home/End jump, Enter activates, Space selects/toggles, * expands siblings, and typeahead expires after 500ms. Shift supports ranges and Ctrl/Meta toggles selection; Ctrl/Meta+A selects all in multiple non-checkbox mode. Expansion groups remain mounted and animate over 200ms. hiddenUntilFound supports browser find-in-page. Parent checkbox state aggregates descendants into checked/mixed/unchecked; disabled descendants are excluded. Lazy loading example exposes busy/loading state.',
    variantComparison: 'Compared all 12 examples: project filesystem; permission tree with tri-state checks; connector dependency tree without selection; controlled expand-all; disabled nodes; lazily fetched log folders; line connectors for monorepo; long names; multiple selection; docs route tree; RTL connectors; and compact channel hierarchy. Visual flavors are connectors/lines and default/small sizing; selection and checkbox modes are behavior variants.',
    propsAndDefaults: 'Supports controlled/uncontrolled selected, expanded, and checked state; selection none/single/multiple; optional checkbox selection; default row size and connector style; disabled nodes; and hiddenUntilFound=true. Keyboard movement follows visible enabled rows. Expansion and selection callbacks expose changed values. Parent checks derive descendant state rather than treating each branch as an independent checkbox.',
    dependenciesAndAssets: 'Base UI React tree primitives, Tailwind CSS v4, cn helper, with example-only Tabler icons and registry dependencies for checkbox, badge, and skeleton in relevant examples. No external media assets.',
    limitations: 'Very deep or large trees need caller-side virtualization/data loading strategy; this source does not provide a virtualized tree. hiddenUntilFound and retained collapsed groups increase mounted DOM. Checkbox state is derived and disabled descendants are omitted from aggregation. Source-inferred, not live-verified.',
    flozioFit: 'Fits real workspace/project navigation, nested task or folder selection, and permission settings when Flozio has corresponding hierarchy and access rules.',
    fitRationale: 'Use for genuine parent-child data; do not invent a directory tree as decorative product UI. Permission checkbox example is a useful interaction pattern only when backed by real authorization data.',
    tags: ['tree','hierarchy','navigation','nested-selection','checkbox','tri-state','keyboard-navigation','lazy-loading','rtl','connectors']
  },
  'video-player': {
    appearance: 'A responsive native-video shell with either a full overlay control treatment or a bottom control bar. Includes play/pause, seek track with buffered progress and preview, elapsed/duration, volume, captions, playback rate, fullscreen and picture-in-picture controls when available. Caption cues render as plain text after tag stripping.',
    motionAndInteraction: 'The store mirrors native media events and samples current time with requestAnimationFrame while playing. Overlay controls reveal on pointer movement and hide after 2500ms of playback; pointer exit schedules hiding after 600ms. Hover, focus, scrubbing, and held controls pause auto-hide. Touch single tap toggles controls while playing or plays while paused; two taps in either outer third within 300ms seek by the configured interval. Seek uses fastSeek when dragging and commits on release. Keyboard defaults: Space/K play, J/L ±10s, arrows ±5s or volume while on volume slider, M mute, C captions, F fullscreen, I PiP, Home/End boundaries, digits seek by duration fraction, and angle-bracket/period-comma speed shortcuts. Global handling skips editable and interactive contexts.',
    variantComparison: 'Compared all 9 examples: full overlay; bottom-bar layout; caption track; custom chapter/control composition; missing-source error state; global shortcuts; minimal remaining-time view without tooltips; RTL labels; and custom seek offsets/rates. These demonstrate layout, optional media features, error handling, keyboard scope, localization, and caller customization.',
    propsAndDefaults: 'Defaults: variant=overlay, shortcuts=true, globalShortcuts=false, autoplay=false, playsInline=true, preload=metadata, doubleTapSeek=10 seconds. Default rates are 0.5, 0.75, 1, 1.25, 1.5, and 2. The final shortcut map, tracks, labels, layout, and controls can be customized. Captions choose the last default track, then locale match, then first track. Browser capabilities govern fullscreen, PiP, text tracks, and media seeking.',
    dependenciesAndAssets: 'Native HTMLVideoElement and browser media APIs, React state/store utilities, Tailwind CSS v4, cn helper, and Base UI tooltip/menu controls. Examples use externally hosted video/caption URLs; no bundled media is part of the component.',
    limitations: 'Playback, seeking, autoplay, captions, fullscreen, and PiP depend on browser policy, codec and media support. External example media can disappear or have cross-origin restrictions. Global shortcuts require careful page-level ownership. Cue markup is reduced to text, not rendered as rich caption markup. No source-based guarantee of media availability; not live-verified.',
    flozioFit: 'Potential fit for product walkthroughs, onboarding clips, or user-provided video only if Flozio actually hosts or embeds such media.',
    fitRationale: 'A full video player is not needed for decorative homepage motion; prefer a short purposeful walkthrough only when the product workflow and media are real.',
    tags: ['video','media-player','captions','keyboard-shortcuts','seek','playback-rate','picture-in-picture','fullscreen','touch','onboarding']
  }
};
for (const [id, data] of Object.entries(records)) {
  const item = catalog.components.find(x => x.id === id);
  if (!item) throw new Error('Missing catalog component: ' + id);
  if (item.reviewStatus === 'source-reviewed') throw new Error('Already reviewed: ' + id);
  Object.assign(item, data, {
    reviewStatus: 'source-reviewed',
    evidence: 'Direct review of pinned ' + item.sourceFiles.map(x => x.path).join(', ') + ' and all ' + item.examples.length + ' mapped example sources plus official documentation and registry metadata at commit ' + rev + '. Behavior and appearance are source-inferred; not live-verified.'
  });
  const title = item.title;
  const examples = item.examples.length;
  const line = '- [x] ' + id + ' — ' + title + ' (' + examples + ' examples)';
  const old = new RegExp('^- \\[ \\] ' + id.replace(/[.*+?^${}()|[\\]\\]/g, '\\$&') + ' — .*$', 'm');
  if (!old.test(reviews)) throw new Error('Missing pending checklist entry: ' + id);
  reviews = reviews.replace(old, line);
  const note = '\n## ' + id + ' — ' + title + '\n\n' + data.appearance + '\n\n**Motion and input.** ' + data.motionAndInteraction + '\n\n**Example comparison.** ' + data.variantComparison + '\n\n**Configuration.** ' + data.propsAndDefaults + '\n\n**Dependencies and limits.** ' + data.dependenciesAndAssets + ' ' + data.limitations + '\n\n**Flozio fit.** ' + data.flozioFit + ' ' + data.fitRationale + '\n\n**Evidence.** ' + item.evidence + '\n';
  reviews += note;
}
const reviewed = catalog.components.filter(x => x.reviewStatus === 'source-reviewed');
catalog.counts.reviewedComponents = reviewed.length;
catalog.counts.reviewedExamples = reviewed.reduce((n, x) => n + (x.publishedExampleCount || 0), 0);
catalog.counts.liveVerifiedComponents = catalog.components.filter(x => x.liveVerified === true).length;
catalog.reviewCursor = { nextComponent: null, nextExample: null };
fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2) + '\n');
fs.writeFileSync(reviewsPath, reviews);

// Align every checklist mark with the catalog's source-review status.
const status = new Map(catalog.components.map(x => [x.id, x.reviewStatus === 'source-reviewed']));
reviews = fs.readFileSync(reviewsPath, 'utf8').replace(/^- \[[ x]\] ([a-z0-9-]+) — .*$/gm, (line, id) => {
  if (!status.has(id)) return line;
  return line.replace(/^- \[[ x]\]/, status.get(id) ? '- [x]' : '- [ ]');
});
fs.writeFileSync(reviewsPath, reviews);
const readmePath = path.join(base, 'README.md');
fs.writeFileSync(readmePath, fs.readFileSync(readmePath, 'utf8').replace(/Source-reviewed: .*$/, '- Source-reviewed: ' + reviewed.length + '/' + catalog.components.length + '; ' + catalog.counts.reviewedExamples + '/' + catalog.counts.examplesMappedToComponents + ' examples reviewed; live-verified: ' + catalog.counts.liveVerifiedComponents + '; cursor: complete.'));
console.log(JSON.stringify({reviewedComponents:catalog.counts.reviewedComponents,reviewedExamples:catalog.counts.reviewedExamples,mappedExamples:catalog.counts.examplesMappedToComponents,cursor:catalog.reviewCursor,liveVerified:catalog.counts.liveVerifiedComponents},null,2));
