import fs from 'node:fs';
const path = 'component-research/coss-ui/catalog.json';
const catalog = JSON.parse(fs.readFileSync(path, 'utf8'));
const component = catalog.sharedComponents.find((entry) => entry.name === 'autocomplete');
if (!component) throw new Error('Missing autocomplete');
Object.assign(component, {
  sourceReview: 'complete',
  evidence: 'source-reviewed; not live-verified',
  appearance: 'Search input paired with a portaled, anchor-positioned suggestion popup. The popup inherits anchor width as its minimum, caps to available width/height and 23rem, has a rounded bordered surface and subtle shadow, and contains a scroll-fading list. Items gain accent highlight when active. Optional leading addon, chevron trigger and clear X sit inside the input group; pointer-coarse CSS expands their hit target to at least 44px.',
  behavior: 'Base UI Autocomplete owns query, selection, filtering, open state, keyboard and ARIA behavior. The wrapper composes its InputGroup/Input, Portal/Positioner/Popup, List, Item, Empty, Status, Group and Collection parts; root/useFilter are re-exported. Popup defaults to bottom/start with 4px side offset. CSS transitions popup scale/opacity, but there is no explicit reduced-motion branch. Input supports controlled/uncontrolled Base UI props; custom clear/trigger controls are opt-in.',
  configuration: 'Root accepts Base UI props. Input adds size (sm|default|lg|number; default default), startAddon, showTrigger=false, showClear=false, triggerProps and clearProps. Popup adds side=bottom, sideOffset=4, align=start, alignOffset, anchor and portalProps. Items are rendered from items and may be grouped/collected. Docs examples add disabled, mode="both", autoHighlight, item conversion, filter=null, result limit, controlled value/onValueChange and async loading patterns.',
  dependencies: ['@base-ui/react', 'lucide-react', 'local Input', 'local ScrollArea', 'local cn utility', 'theme tokens'],
  limitations: 'Requires Base UI and companion COSS Input/ScrollArea/theme setup. Remote search, debouncing, errors, cancellation and loading are consumer concerns. No explicit reduced-motion override. Particle 12 uses an artificial random delay/error rather than a server. Particle 16 optionally calls Google Places and needs a restricted NEXT_PUBLIC_GOOGLE_MAPS_API_KEY; its code does not fetch Place Details before clearing its session token on selection despite a comment describing that next step.',
  flozioFit: 'conditional',
  fitRationale: 'Useful for real searchable project, status, owner or address data when the option set and filtering semantics are known. Use async examples only with real backed data; avoid demo fruits, tags, movies and addresses as Flozio facts.',
  tags: ['autocomplete', 'search-input', 'suggestions', 'combobox', 'keyboard-selection', 'grouped-options', 'async-search', 'clear-button', 'trigger-button', 'inline-autofill', 'auto-highlight', 'responsive-hit-target', 'portal', 'filtering']
});

const reviews = {
  1: ['Ten local fruit options, search input, empty state and anchored suggestion list.', 'Basic local filtered options.', ['autocomplete', 'local-options', 'empty-state']],
  2: ['Same ten fruit options and menu, with root disabled.', 'Disabled value uses Base UI disabled state.', ['autocomplete', 'disabled']],
  3: ['Same options in the compact input size.', 'Adds size="sm".', ['autocomplete', 'small-input', 'compact']],
  4: ['Same options in the large input size.', 'Adds size="lg".', ['autocomplete', 'large-input']],
  5: ['Fruits label associated to input via React useId.', 'Adds explicit label and accessible id relation.', ['autocomplete', 'label', 'field']],
  6: ['Basic fruit options in mode="both".', 'Allows both inline autofill and popup selection behavior per Base UI mode.', ['autocomplete', 'inline-autofill', 'selection-mode']],
  7: ['Basic fruit options with first-match automatic highlight.', 'Adds autoHighlight.', ['autocomplete', 'auto-highlight', 'keyboard']],
  8: ['Basic options with opt-in trailing clear button.', 'Adds showClear.', ['autocomplete', 'clear-button']],
  9: ['Basic options with trailing trigger and clear controls.', 'Adds showTrigger and showClear.', ['autocomplete', 'trigger-button', 'clear-button']],
  10: ['Options grouped under Status, Priority and Team labels with separators; group items are rendered through Collection.', 'Grouped object data; labels and separators distinguish three categories.', ['autocomplete', 'grouped-options', 'labels', 'separators']],
  11: ['Controlled search over 24 language tags, seven results max and a remaining-match count.', 'Uses case-insensitive filter and reports additional matches as query narrows.', ['autocomplete', 'controlled', 'result-limit', 'filtering']],
  12: ['Controlled movie/year search with loading spinner, result count, empty message and error status.', '300ms debounce plus simulated 100–600ms delay and 1% random/network-named failure; ignores stale response after cleanup. It is mocked local data, not a real service.', ['autocomplete', 'async-search', 'loading', 'error-state', 'debounce', 'mock-data']],
  13: ['Labeled required fruit field inside Form, with field error and Submit button/loading state.', 'Submit waits 800ms, maps selected label to value, then calls browser alert; no backend action.', ['autocomplete', 'form', 'required', 'validation', 'mock-submit']],
  14: ['Search input with leading Search icon addon.', 'Adds startAddon and explicit aria-label.', ['autocomplete', 'leading-icon', 'search']],
  15: ['Pill-shaped autocomplete input by overriding local radius variables.', 'Visual radius-only variation.', ['autocomplete', 'pill-input', 'visual-variant']],
  16: ['Address search with leading location pin; suggestions show primary and secondary address lines with truncation.', '300ms debounce, abortable optional Google Places request or local sample fallback; auto-highlights first item, spinner/status/error states. Needs API key for live results; does not fetch details, then resets the session token when an item is picked.', ['autocomplete', 'address-search', 'async-search', 'google-places', 'abort-controller', 'location']]
};
for (const [numberText, [look, delta, tags]] of Object.entries(reviews)) {
  const number = Number(numberText);
  const name = `p-autocomplete-${number}`;
  const item = catalog.particles.find((entry) => entry.name === name);
  if (!item) throw new Error(`Missing ${name}`);
  const mockNote = [12, 13, 16].includes(number)
    ? 'Uses demo data or a placeholder service/action; replace and connect to truthful Flozio data before use.'
    : 'Fruit/tag/movie content is demonstration content, not Flozio product data.';
  Object.assign(item, {
    sourceReview: 'complete',
    evidence: 'direct source review; not live-verified',
    appearance: look,
    variantComparison: delta,
    motionAndInteraction: 'Typing filters or requests options and opens an anchored popup; selection is through Base UI Autocomplete. Popup has a short scale/opacity CSS transition. Keyboard interaction comes from the Base UI primitive; not live-triggered here.',
    dependenciesAndAssets: item.registryDependencies,
    limitations: `${mockNote} Network behavior, API credentials, errors and submit effects are example-level and not production guarantees. The shared wrapper defines no reduced-motion override.`,
    flozioFit: 'conditional',
    fitRationale: 'Candidate only where Flozio has a real option source and a clear selection/filtering job; do not ship the library demo data or fake network states.',
    tags
  });
}
catalog.progress.uiSourceReviewed = 4;
catalog.progress.particlesSourceReviewed = 29;
catalog.reviewCursor = { phase: 'shared-component-source-review', nextItem: 'avatar', particlePhase: 'particle-source-review', nextParticle: 'p-avatar-1', legacyPhase: 'legacy-origin-review', nextLegacyOrigin: 'accordion' };
fs.writeFileSync(path, `${JSON.stringify(catalog, null, 2)}\n`);
console.log(JSON.stringify({ uiReviewed: catalog.progress.uiSourceReviewed, particlesReviewed: catalog.progress.particlesSourceReviewed, cursor: catalog.reviewCursor }, null, 2));
