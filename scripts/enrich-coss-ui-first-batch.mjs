import fs from 'node:fs';

const path = 'component-research/coss-ui/catalog.json';
const catalog = JSON.parse(fs.readFileSync(path, 'utf8'));
const componentReviews = {
  accordion: {
    appearance: 'Border-divided disclosure rows with left-aligned medium-weight labels, a built-in 16px down chevron, and muted smaller panel text. Open state rotates the chevron 180 degrees; panel height transitions over 200ms ease-in-out.',
    behavior: 'Base UI Accordion owns disclosure state and trigger semantics. The wrapper forwards root/item/trigger/panel props; root supports controlled or uncontrolled usage. `multiple` allows simultaneous panels. Official Base UI API defines default single-panel behavior and keyboard interaction. Source explicitly adds height transitions but no reduced-motion branch.',
    configuration: 'Root accepts Accordion.Root props; Item/Trigger/Panel forward Base UI props. AccordionPanel is also exported as AccordionContent. Default closed unless defaultValue is supplied; source particle 1 defaults item 3 open, particle 4 is controlled with string[] state.',
    dependencies: ['@base-ui/react', 'lucide-react', 'local cn utility'],
    limitations: 'Requires Tailwind theme tokens and a working Base UI install. Fixed 200ms motion has no prefers-reduced-motion override. Content height is animated through Base UI CSS variable; avoid expensive layout content. Does not provide custom icon prop.',
    flozioFit: 'conditional',
    fitRationale: 'Useful for compact FAQs or expandable secondary details on a feature or help page. Avoid hiding essential primary workflow steps in disclosures.',
    tags: ['accordion', 'disclosure', 'faq', 'expand-collapse', 'chevron', 'height-transition', 'single-open', 'multiple-open', 'controlled-state', 'keyboard', 'support-content']
  },
  alert: {
    appearance: 'Compact bordered callout on a transparent/default surface, with responsive CSS grid slots for optional leading icon, title, description and action. Variants recolor border, background tint and icon for default, error, info, success and warning.',
    behavior: 'Static semantic container rendered as a div with role="alert". No internal state or motion. AlertAction moves alongside content on wide screens and below it at max-sm.',
    configuration: 'Alert accepts div props plus variant (default | error | info | success | warning; default default). AlertTitle, AlertDescription and AlertAction accept div props. Example action buttons are ordinary buttons; no dismiss behavior is implemented.',
    dependencies: ['class-variance-authority', 'local cn utility', 'theme color tokens'],
    limitations: 'Role alert announces content assertively; use only for content needing announcement, and avoid placing frequently changing content inside. Dismiss in particle 3 is only button copy and has no handler. Theme variables for semantic colors must be configured.',
    flozioFit: 'conditional',
    fitRationale: 'Fits real inline product status such as a saved change or actionable integration warning, when Flozio has that state. Do not use with the library placeholder text or invented system events.',
    tags: ['alert', 'callout', 'status', 'error', 'info', 'success', 'warning', 'static', 'icon', 'action-buttons', 'responsive-grid', 'product-feedback']
  },
  'alert-dialog': {
    appearance: 'Modal alert with a dark translucent blurred backdrop and centered rounded bordered panel on desktop. On small screens the default popup becomes a full-width bottom sheet with square lower corners and a short vertical entrance/exit translation. Header centers on mobile and aligns left at sm; default footer has a muted strip and top border, with actions stacked/reversed on mobile and inline on desktop.',
    behavior: 'Behavior and modal semantics are delegated to Base UI AlertDialog. Trigger opens; Close parts close. Backdrop and popup animate opacity/scale over 200ms, with mobile translate. Portal is created inside Popup. No local open-state logic.',
    configuration: 'Root/Trigger/Close/Title/Description pass Base UI props. Popup adds bottomStickOnMobile=true and portalProps; Footer adds variant default|bare. Popup aliases Content; Backdrop aliases Overlay; createHandle is re-exported.',
    dependencies: ['@base-ui/react', 'local cn utility', 'theme tokens'],
    limitations: 'Requires Base UI theme/setup. Fixed transition has no reduced-motion override. Mobile bottom-sheet behavior can be disabled with bottomStickOnMobile=false. Consumer must connect the confirm action to the actual destructive operation; examples only close the dialog and do not perform deletion.',
    flozioFit: 'conditional',
    fitRationale: 'Appropriate before an actual irreversible Flozio action such as deleting a real workspace, provided the destructive operation and consequences are accurate. Avoid using it for routine confirmations.',
    tags: ['alert-dialog', 'confirmation', 'destructive-action', 'modal', 'portal', 'backdrop-blur', 'bottom-sheet', 'scale-transition', 'responsive-footer', 'keyboard-modal', 'workflow-safety']
  }
};
for (const [name, details] of Object.entries(componentReviews)) {
  const item = catalog.sharedComponents.find((entry) => entry.name === name);
  if (!item) throw new Error(`Missing component ${name}`);
  Object.assign(item, details, { sourceReview: 'complete', evidence: 'source-reviewed; not live-verified' });
}

const particleReviews = {
  'p-accordion-1': ['Three FAQ rows, with the third panel open initially (`defaultValue=["3"]`); item data is mapped from an array.', 'basic FAQ accordion with last item initially expanded', ['accordion', 'faq', 'initially-open']],
  'p-accordion-2': ['Three FAQ rows start closed; each uses an explicit item, trigger and panel.', 'single accordion example with all items initially closed', ['accordion', 'faq', 'closed-default']],
  'p-accordion-3': ['Same three rows as p-accordion-2, with `multiple` enabled so multiple panels may remain open.', 'multi-open FAQ accordion', ['accordion', 'faq', 'multiple-open']],
  'p-accordion-4': ['Controlled three-row FAQ accordion with an external Open First Two button and a text readout of selected values.', 'controlled accordion plus programmatic multi-open demonstration', ['accordion', 'controlled-state', 'multi-open', 'external-control']],
  'p-alert-1': ['Plain title and description callout with no icon or action.', 'minimal neutral alert', ['alert', 'plain', 'status']],
  'p-alert-2': ['Neutral alert with a leading Info icon.', 'icon-led neutral alert', ['alert', 'icon', 'information']],
  'p-alert-3': ['Neutral icon alert with Dismiss and Ok buttons placed in the action slot; neither button has a handler.', 'alert with two illustrative actions but no wired behavior', ['alert', 'icon', 'actions', 'placeholder-interaction']],
  'p-alert-4': ['Blue-tinted info alert with an explicitly labeled Information icon.', 'informational status treatment', ['alert', 'info', 'blue', 'icon']],
  'p-alert-5': ['Green-tinted success alert with a labeled check icon.', 'success status treatment', ['alert', 'success', 'green', 'icon']],
  'p-alert-6': ['Amber-tinted warning alert with a labeled triangle warning icon.', 'warning status treatment', ['alert', 'warning', 'amber', 'icon']],
  'p-alert-7': ['Red-tinted error alert with a labeled circle alert icon.', 'error status treatment', ['alert', 'error', 'red', 'icon']],
  'p-alert-dialog-1': ['Delete Account trigger opens a destructive confirmation modal; text explains permanent account/data deletion. Default bordered footer has Cancel and Delete Account close buttons, but no delete operation is wired.', 'destructive confirmation dialog with standard footer', ['alert-dialog', 'destructive-confirmation', 'modal', 'standard-footer']],
  'p-alert-dialog-2': ['Same trigger and warning copy as p-alert-dialog-1, but uses bare footer without the bordered muted footer strip.', 'destructive confirmation dialog with bare footer variant', ['alert-dialog', 'destructive-confirmation', 'modal', 'bare-footer']]
};
for (const [name, [appearance, comparison, tags]] of Object.entries(particleReviews)) {
  const item = catalog.particles.find((entry) => entry.name === name);
  if (!item) throw new Error(`Missing particle ${name}`);
  Object.assign(item, {
    sourceReview: 'complete',
    appearance,
    motionAndInteraction: name.startsWith('p-accordion-')
      ? 'Source uses the accordion primitive: trigger activation toggles disclosure; panel and chevron transition for 200ms. p-accordion-4 also updates controlled state from a button. Source-inferred, not live-triggered.'
      : name.startsWith('p-alert-dialog-')
        ? 'Trigger opens the Base UI modal and either close action dismisses it. Shared source animates backdrop/popup over 200ms; mobile uses a bottom-sheet translation. Source-inferred, not live-triggered.'
        : 'Static presentation; buttons in p-alert-3 are not wired. No animation or state transition in the particle source.',
    variantComparison: comparison,
    dependenciesAndAssets: item.registryDependencies,
    limitations: name === 'p-alert-3'
      ? 'Dismiss and Ok are decorative controls without handlers; do not represent them as functioning actions.'
      : name.startsWith('p-alert-dialog-')
        ? 'Demo copy describes account deletion, but no deletion callback exists; replace with truthful content and wire the real action before use.'
        : 'Demo copy is placeholder/vendor documentation content; replace with accurate Flozio content. Shared primitives have no source-defined reduced-motion branch.',
    flozioFit: name.startsWith('p-accordion-') ? 'conditional' : name.startsWith('p-alert-dialog-') ? 'conditional' : 'conditional',
    fitRationale: name.startsWith('p-accordion-')
      ? 'Use for secondary FAQs/help details when actual Flozio content benefits from progressive disclosure.'
      : name.startsWith('p-alert-dialog-')
        ? 'Use only to confirm a real irreversible user action; the example text/action must be replaced and the operation wired.'
        : 'Use only to communicate a real, current product status or actionable warning; do not use placeholder copy or simulated system state.',
    tags,
    evidence: 'direct source review; not live-verified'
  });
}

catalog.progress.uiSourceReviewed = 3;
catalog.progress.particlesSourceReviewed = 13;
catalog.reviewCursor = { phase: 'shared-component-source-review', nextItem: 'autocomplete', particlePhase: 'particle-source-review', nextParticle: 'p-autocomplete-1', legacyPhase: 'legacy-origin-review', nextLegacyOrigin: 'accordion' };
fs.writeFileSync(path, `${JSON.stringify(catalog, null, 2)}\n`);
console.log(JSON.stringify({ uiReviewed: catalog.progress.uiSourceReviewed, particlesReviewed: catalog.progress.particlesSourceReviewed, cursor: catalog.reviewCursor }, null, 2));
