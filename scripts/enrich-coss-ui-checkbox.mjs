import fs from 'node:fs';
const path = 'component-research/coss-ui/catalog.json';
const catalog = JSON.parse(fs.readFileSync(path, 'utf8'));
const checkbox = catalog.sharedComponents.find((entry) => entry.name === 'checkbox');
const group = catalog.sharedComponents.find((entry) => entry.name === 'checkbox-group');
if (!checkbox || !group) throw new Error('Missing checkbox source records');
Object.assign(checkbox, {
  sourceReview: 'complete', evidence: 'source-reviewed; not live-verified',
  appearance: 'Small square outlined control (18px default, 16px at sm+) with a primary-filled checked indicator and inline SVG check. Indeterminate state uses a horizontal stroke and foreground color. Focus ring, invalid destructive border/ring, disabled opacity/cursor, and subtle unchecked inset highlight.',
  behavior: 'Base UI Checkbox Root owns checked/unchecked/indeterminate state, form integration, keyboard behavior and semantics; props are forwarded. The internal Indicator renders a check or minus icon from state. No motion beyond shadow transition; no reduced-motion branch.',
  configuration: 'Accepts all Base UI Checkbox.Root props including checked/defaultChecked, indeterminate, disabled, required, name, value, id, aria-invalid, event handlers and form semantics. No bespoke COSS props.',
  dependencies: ['@base-ui/react/checkbox', 'local cn utility', 'theme tokens'],
  limitations: 'Label and group context are consumer responsibilities; docs recommend Field for labels/validation. Root needs Base UI form association when used in checkbox groups. Disabled and invalid styles rely on data/ARIA state and theme tokens.',
  flozioFit: 'candidate', fitRationale: 'Use for real boolean settings, consent or selection choices with an associated accessible label and actual persisted state.',
  tags: ['checkbox', 'form-control', 'checked', 'unchecked', 'indeterminate', 'disabled', 'validation', 'keyboard', 'selection']
});
Object.assign(group, {
  sourceReview: 'complete', evidence: 'source-reviewed; not live-verified',
  appearance: 'A vertical column of its children, start-aligned with 12px gaps by default; consumer may override className.',
  behavior: 'Thin wrapper around Base UI CheckboxGroup. Shares and coordinates values among child checkboxes; root forwards Base UI props including controlled/uncontrolled value, allValues and parent selection behavior. No local state or motion.',
  configuration: 'Accepts Base UI CheckboxGroup props, className and all native/group props; source only adds flex-col items-start gap-3. Examples configure aria-label/aria-labelledby, defaultValue/value/onValueChange/allValues.',
  dependencies: ['@base-ui/react/checkbox-group', 'local cn utility'],
  limitations: 'Must provide group accessible name and appropriate child labels. Parent/indeterminate behavior depends on correctly supplying allValues and parent checkbox wiring. No data persistence or domain validation.',
  flozioFit: 'candidate', fitRationale: 'Useful for a real multi-select settings/form field with independent options; nested permission controls need a clearly specified data model.',
  tags: ['checkbox-group', 'multi-select', 'form', 'parent-checkbox', 'indeterminate', 'nested-options', 'controlled-state', 'accessibility']
});
const rows = {
  'p-checkbox-1':['Unchecked checkbox with inline “Accept terms and conditions” label.','Basic checkbox with wrapping Label.',['checkbox','label','terms']],
  'p-checkbox-2':['Checked disabled checkbox with same label.','defaultChecked plus disabled.',['checkbox','checked','disabled']],
  'p-checkbox-3':['Checked checkbox with linked label and explanatory paragraph.','useId associates the label; description is adjacent text, not explicitly aria-describedby.', ['checkbox','description','accessible-label']],
  'p-checkbox-4':['Checked checkbox in bordered rounded notification card, title and secondary description.','Card background/border respond to checked data; hover tint.',['checkbox','card','checked-style','notifications']],
  'p-checkbox-5':['Terms checkbox in Field/Form with Submit/loading button.','Submit waits 800ms then browser alert reports FormData; no backend.',['checkbox','form','required-content','mock-submit']],
  'p-checkbox-group-1':['Three labeled framework checkboxes, Next.js initially checked.','Accessible group aria-label, uncontrolled defaultValue.',['checkbox-group','multi-select','default-selection']],
  'p-checkbox-group-2':['Same group but Vite option disabled.','Disabled child.',['checkbox-group','disabled-option']],
  'p-checkbox-group-3':['Controlled parent Frameworks checkbox with three child options.','Parent becomes indeterminate for partial selection; allValues used; selecting parent selects children.',['checkbox-group','parent-checkbox','indeterminate','controlled']],
  'p-checkbox-group-4':['Nested User Permissions: top-level dashboard/reports plus Manage Users parent and four child permissions.','Selecting Manage Users selects all nested permissions; nested choices update parent. Top-level parent is indeterminate when partial nested permissions; custom state synchronization.',['checkbox-group','nested-permissions','parent-checkbox','indeterminate','controlled']],
  'p-checkbox-group-5':['Fieldset of framework checkboxes, Next.js initially selected, Submit button.','Field/Fieldset supplies labeling; submit waits 800ms then browser alert lists FormData selections.',['checkbox-group','form','fieldset','mock-submit']]
};
for (const [name, [look, delta, tags]] of Object.entries(rows)) {
  const item = catalog.particles.find((entry) => entry.name === name);
  if (!item) throw new Error(`Missing ${name}`);
  Object.assign(item, {
    sourceReview: 'complete', evidence: 'direct source review; not live-verified', appearance: look,
    variantComparison: delta,
    motionAndInteraction: name === 'p-checkbox-4'
      ? 'Checkbox toggling changes checked styling; card hover tint. Checkbox state has no custom motion.'
      : name === 'p-checkbox-group-3'
        ? 'Parent/child toggles update shared controlled selection; parent can be indeterminate.'
        : name === 'p-checkbox-group-4'
          ? 'Nested checkboxes synchronize controlled top-level and nested arrays; partial nested selections make parent indeterminate. Source logic manually synchronizes these two sets.'
          : name.endsWith('-5')
            ? 'Submit sets loading for 800ms, then alerts selected values; no server action.'
            : 'Base UI Checkbox toggles by its normal pointer/keyboard interaction; no custom motion.',
    dependenciesAndAssets: item.registryDependencies,
    limitations: name.endsWith('-5')
      ? 'Form submission is a timed mock and browser alert; no persistence. Replace labels/options with truthful Flozio fields.'
      : name === 'p-checkbox-3'
        ? 'Description text is visually adjacent but source does not explicitly wire it as described-by text.'
        : name === 'p-checkbox-group-4'
          ? 'Nested permission relationship is demo-specific; verify all parent/child transition cases and use actual authorization model before adapting.'
          : 'Terms/framework/permission/notification copy is illustrative; use real product meaning and state.',
    flozioFit: 'conditional',
    fitRationale: 'Use only for a real boolean/multi-select preference or permission with accurate labels and actual form persistence.',
    tags
  });
}
catalog.progress.uiSourceReviewed = 10;
catalog.progress.particlesSourceReviewed = 127;
catalog.reviewCursor = { phase: 'shared-component-source-review', nextItem: 'collapsible', particlePhase: 'particle-source-review', nextParticle: 'p-collapsible-1', legacyPhase: 'legacy-origin-review', nextLegacyOrigin: 'accordion' };
fs.writeFileSync(path, `${JSON.stringify(catalog, null, 2)}\n`);
console.log(JSON.stringify({ uiReviewed: catalog.progress.uiSourceReviewed, particlesReviewed: catalog.progress.particlesSourceReviewed, cursor: catalog.reviewCursor }, null, 2));
