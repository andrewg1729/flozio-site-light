import fs from 'node:fs';
const path = 'component-research/coss-ui/catalog.json';
const catalog = JSON.parse(fs.readFileSync(path, 'utf8'));
const component = catalog.sharedComponents.find((entry) => entry.name === 'breadcrumb');
if (!component) throw new Error('Missing breadcrumb');
Object.assign(component, {
  sourceReview: 'complete', evidence: 'source-reviewed; not live-verified',
  appearance: 'Accessible nav containing a wrapping ordered list in muted 14px text with compact item/chevron gaps. Current page is normal-weight foreground text. Links brighten on hover. Separator defaults to a small right chevron and is hidden from assistive tech; ellipsis uses a horizontal-more icon, hidden presentation semantics and a screen-reader “More” label.',
  behavior: 'Static custom semantic components: nav aria-label breadcrumb, ol/li, anchor via Base UI useRender with render prop, span aria-current=page, presentation-only separators/ellipsis. No internal state or motion apart from link color transition. Collapsed path menu is composed by examples, not BreadcrumbEllipsis itself.',
  configuration: 'Breadcrumb accepts nav props; List ol props; Item and Separator li props; Link supports useRender props/render; Page and Ellipsis span props. Separator accepts custom children (defaults ChevronRight).',
  dependencies: ['lucide-react', 'Base UI useRender and mergeProps', 'local cn utility'],
  limitations: 'Consumers must supply real hrefs and correct current page. Ellipsis is only a visual affordance; it does not expand hidden path segments by itself. Ensure clickable menu/selector composition remains keyboard accessible and labels icon-only items.',
  flozioFit: 'candidate',
  fitRationale: 'A concise navigation trail can orient users in a real nested Flozio workspace or settings area; marketing homepage likely has little need for it.',
  tags: ['breadcrumb', 'hierarchical-navigation', 'ordered-list', 'current-page', 'ellipsis', 'menu-overflow', 'responsive-wrap', 'navigation-context']
});
const rows = {
  1:['Home link, ellipsis item opening a “More pages” menu with Docs/Particles, Components link and current page.','Ellipsis is wrapped in a labeled button and menu; hidden levels are available through explicit menu.', ['breadcrumb','collapsed-path','menu','ellipsis']],
  2:['Text Home / Components / Breadcrumb path.','Uses slash separators rather than default chevrons.', ['breadcrumb','custom-separator','slash']],
  3:['Home icon-only link with aria-label, then Components and current page.','Icon-only first crumb.', ['breadcrumb','icon-link','home']],
  4:['Home, folder icon trigger with same menu options, Components/current.','Uses Folders icon instead of ellipsis; menu still supplies docs/particles paths.', ['breadcrumb','menu','folder-trigger']],
  5:['Home and Components links each include matching icon and label; current page text.','Icons supplement, not replace, link text.', ['breadcrumb','icons','text-links']],
  6:['Home icon-only then Components/current with middle-dot separators.','Custom dot separator.', ['breadcrumb','icon-link','dot-separator']],
  7:['Databases link followed by labeled database Select defaulting to Orion.','Interactive selector embedded as current location; options Orion/Sigma/Dorado.', ['breadcrumb','select','context-switcher','database']]
};
for (const [numberText, [look, delta, tags]] of Object.entries(rows)) {
  const name = `p-breadcrumb-${numberText}`;
  const item = catalog.particles.find((entry) => entry.name === name);
  if (!item) throw new Error(`Missing ${name}`);
  Object.assign(item, {
    sourceReview: 'complete', evidence: 'direct source review; not live-verified', appearance: look,
    variantComparison: delta,
    motionAndInteraction: numberText === '7'
      ? 'Base UI Select opens and changes selected database; no breadcrumb animation.'
      : ['1','4'].includes(numberText)
        ? 'Base UI Menu opens from labeled icon button and provides Docs/Particles links; no breadcrumb motion.'
        : 'Native links navigate to configured paths; no interaction beyond navigation and link color hover transition.',
    dependenciesAndAssets: item.registryDependencies,
    limitations: 'All hrefs, labels and database values are vendor demo routes/content. Replace with actual route hierarchy. BreadcrumbEllipsis itself does not expose hidden levels; the example menu provides that behavior.',
    flozioFit: 'candidate',
    fitRationale: 'Use only for actual nested page navigation where parent routes are meaningful.',
    tags
  });
}
catalog.progress.uiSourceReviewed = 7;
catalog.progress.particlesSourceReviewed = 77;
catalog.reviewCursor = { phase: 'shared-component-source-review', nextItem: 'button', particlePhase: 'particle-source-review', nextParticle: 'p-button-1', legacyPhase: 'legacy-origin-review', nextLegacyOrigin: 'accordion' };
fs.writeFileSync(path, `${JSON.stringify(catalog, null, 2)}\n`);
console.log(JSON.stringify({ uiReviewed: catalog.progress.uiSourceReviewed, particlesReviewed: catalog.progress.particlesSourceReviewed, cursor: catalog.reviewCursor }, null, 2));
