import fs from 'node:fs';
const path = 'component-research/coss-ui/catalog.json';
const catalog = JSON.parse(fs.readFileSync(path, 'utf8'));
const component = catalog.sharedComponents.find((entry) => entry.name === 'badge');
if (!component) throw new Error('Missing badge');
Object.assign(component, {
  sourceReview: 'complete',
  evidence: 'source-reviewed; not live-verified',
  appearance: 'Compact inline pill/lozenge, default small radius, 22px mobile and 18px sm+ height, with compact icon sizing. Eight color treatments: primary default, destructive, pale error/info/success/warning, outlined neutral and secondary. Three sizes sm/default/lg. Focus ring appears for interactive renderings; disabled styles and pointer-coarse 44px minimum hit target apply to button/link tags.',
  behavior: 'Static style component using Base UI useRender and mergeProps, default span; `render` can replace the element with link/button. It owns no state except when consumers compose controls inside it (selectable and removable examples). Color/size classes come from CVA; transitions are shadow/color only, no motion.',
  configuration: 'Props: variant default|destructive|error|info|outline|secondary|success|warning (default default); size sm|default|lg (default default); `render` and normal span/useRender props. Children can include icons or data labels.',
  dependencies: ['@base-ui/react/use-render', '@base-ui/react/merge-props', 'class-variance-authority', 'local cn utility', 'semantic theme tokens'],
  limitations: 'Must configure semantic theme variables for destructive/info/success/warning. Badge is presentation by default, not a status live region. If made interactive, use an appropriate native element and accessible name; do not make informational status accidentally focusable. Example numeric counts and Paid/Pending/Failed labels are illustrative, not product truth.',
  flozioFit: 'conditional',
  fitRationale: 'Fits concise, truthful status, category or count labels in a real Flozio product surface. Avoid using multiple bright badges as decorative marketing chrome or implying payments/statuses without real data.',
  tags: ['badge', 'pill', 'status-label', 'category', 'count', 'semantic-color', 'interactive-link', 'selectable', 'removable', 'icon', 'compact', 'accessible-focus']
});
const records = {
  1:['Default primary filled badge.','Baseline variant.', ['badge','default','filled']],
  2:['Outlined neutral badge.','outline variant.', ['badge','outline','neutral']],
  3:['Secondary filled badge.','secondary variant.', ['badge','secondary']],
  4:['Destructive red filled badge.','destructive variant.', ['badge','destructive']],
  5:['Pale info badge.','info variant.', ['badge','info']],
  6:['Pale success badge.','success variant.', ['badge','success']],
  7:['Pale warning badge.','warning variant.', ['badge','warning']],
  8:['Pale error badge.','error variant.', ['badge','error']],
  9:['Small badge size.','size="sm".', ['badge','small']],
  10:['Large badge size.','size="lg".', ['badge','large']],
  11:['Outlined badge with decorative check icon and Verified text.','Icon has aria-hidden; verification meaning is copy only.', ['badge','outline','icon','verified-label']],
  12:['Badge rendered as Next Link to root route.','Uses render prop; destination is placeholder /.', ['badge','link','render-prop']],
  13:['Circular badge containing numeric 7.','Overrides radius to full.', ['badge','count','circle']],
  14:['Circular badge containing text.','Circle shape without numeric count.', ['badge','circle','shape']],
  15:['Outlined Notifications badge with emphasized blue count 5.','Count is inline child; not a live counter.', ['badge','notifications','count','outline']],
  16:['Outlined Paid badge with green decorative dot.','Dot aria-hidden; state not connected to data.', ['badge','status','paid','dot']],
  17:['Outlined Pending badge with amber decorative dot.','Static status style.', ['badge','status','pending','dot']],
  18:['Outlined Failed badge with red decorative dot.','Static status style.', ['badge','status','failed','dot']],
  19:['Selectable badge with visually hidden checked-by-default Checkbox and overlay label; checked state adds check icon.','Checkbox drives peer styling/check visibility; native checkbox is keyboard control.', ['badge','selectable','checkbox','checked-state']],
  20:['Removable primary badge with trailing X button.','Click sets local active false, removing the badge; close button has accessible name and visible focus style.', ['badge','removable','dismiss','button','state']]
};
for (const [numberText, [look, delta, tags]] of Object.entries(records)) {
  const name = `p-badge-${Number(numberText)}`;
  const item = catalog.particles.find((entry) => entry.name === name);
  if (!item) throw new Error(`Missing ${name}`);
  Object.assign(item, {
    sourceReview: 'complete', evidence: 'direct source review; not live-verified', appearance: look,
    variantComparison: delta,
    motionAndInteraction: Number(numberText) === 19
      ? 'Checkbox click/keyboard toggles checked data; check icon and muted styling respond. No transition beyond base color/shadow styles.'
      : Number(numberText) === 20
        ? 'X button click sets active false and unmounts badge. Button has aria-label and keyboard focus ring; no exit animation.'
        : Number(numberText) === 12
          ? 'Native Next link navigation; no custom motion.'
          : 'Static presentation; no state or motion.',
    dependenciesAndAssets: item.registryDependencies,
    limitations: Number(numberText) === 12
      ? 'Link destination is the sample root route and should be replaced with a meaningful destination.'
      : Number(numberText) === 19
        ? 'Checkbox is visually hidden and must remain keyboard operable; badge status is not a live region.'
        : Number(numberText) === 20
          ? 'Removal is local demo state only and is not persisted.'
          : 'Labels/counts are examples; use only truthful data. Semantic color theme tokens must exist.',
    flozioFit: 'conditional',
    fitRationale: 'Use for truthful compact status/category/count, or as a real accessible control; keep status and decorative examples factual.',
    tags
  });
}
catalog.progress.uiSourceReviewed = 6;
catalog.progress.particlesSourceReviewed = 70;
catalog.reviewCursor = { phase: 'shared-component-source-review', nextItem: 'breadcrumb', particlePhase: 'particle-source-review', nextParticle: 'p-breadcrumb-1', legacyPhase: 'legacy-origin-review', nextLegacyOrigin: 'accordion' };
fs.writeFileSync(path, `${JSON.stringify(catalog, null, 2)}\n`);
console.log(JSON.stringify({ uiReviewed: catalog.progress.uiSourceReviewed, particlesReviewed: catalog.progress.particlesSourceReviewed, cursor: catalog.reviewCursor }, null, 2));
