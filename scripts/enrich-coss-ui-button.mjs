import fs from 'node:fs';
const path = 'component-research/coss-ui/catalog.json';
const catalog = JSON.parse(fs.readFileSync(path, 'utf8'));
const component = catalog.sharedComponents.find((entry) => entry.name === 'button');
if (!component) throw new Error('Missing button');
Object.assign(component, {
  sourceReview: 'complete', evidence: 'source-reviewed; not live-verified',
  appearance: 'Rounded interactive control with border, compact icon sizing, visible focus ring and subtle shadows. Seven variants: primary, destructive, destructive-outline, ghost, link, outline and secondary. Ten size presets: xs/sm/default/lg/xl plus five icon sizes. Responsive dimensions/type scale slightly between mobile and sm+. Coarse-pointer hit target is at least 44px.',
  behavior: 'Built from Base UI useRender + mergeProps and CVA; defaults to native button with type=button and supports `render` for links/custom elements. `loading` inserts centered Spinner, sets data-loading and aria-disabled, forces native disabled, and makes existing label text transparent to preserve width. Disabled/loading block pointer. Hover/pressed/focus states style only; no custom press logic. Spinner is CSS animate-spin; no reduced-motion branch in button/spinner source.',
  configuration: 'variant default|destructive|destructive-outline|ghost|link|outline|secondary; size default|icon|icon-lg|icon-sm|icon-xl|icon-xs|lg|sm|xl|xs; loading=false; native button/useRender props. A consumer who uses render should account for link/button semantics and loading/disabled behavior on the rendered element.',
  dependencies: ['@base-ui/react/use-render', '@base-ui/react/merge-props', 'class-variance-authority', 'local Spinner', 'local cn utility', 'theme tokens'],
  limitations: 'Use correct native semantics for actions vs navigation. loading inserts an animated spinner but does not provide a reduced-motion branch. Render prop may create an anchor where native disabled has no effect; do not treat disabled/loading as guaranteed navigation prevention on anchors. Decorative docs samples include fake actions/counts/social logins. Particle 40 simulates report generation/progress/errors and does not download a report.',
  flozioFit: 'candidate',
  fitRationale: 'Core action primitive for truthful Flozio workflows when label, action, loading and disabled states reflect real app state; do not use demo counts, social providers or fake progress as product claims.',
  tags: ['button', 'primary-action', 'secondary-action', 'destructive-action', 'link-button', 'icon-button', 'loading-state', 'disabled-state', 'keyboard-focus', 'touch-target', 'hover', 'pressed', 'motion', 'status-feedback']
});
const rows = {
  1:['Primary filled Button label.','Baseline.',['button','primary']],
  2:['Outline button.','Outline variant.',['button','outline']],
  3:['Secondary filled button.','Secondary variant.',['button','secondary']],
  4:['Destructive Delete button.','Destructive variant.',['button','destructive','delete']],
  5:['Destructive outline Delete button.','Outlined destructive treatment.',['button','destructive','outline']],
  6:['Ghost button.','Ghost variant.',['button','ghost']],
  7:['Underlined link-style button.','Link variant but remains native button with no action.',['button','link-style']],
  8:['Extra-small button.','size xs.',['button','extra-small']],
  9:['Small button.','size sm.',['button','small']],
  10:['Large button.','size lg.',['button','large']],
  11:['Extra-large button.','size xl.',['button','extra-large']],
  12:['Disabled primary button.','Native disabled prop.',['button','disabled']],
  13:['Square plus icon-only button with aria-label Add.','Icon size.',['button','icon-only','accessible-name']],
  14:['Smaller plus icon-only button.','icon-sm.',['button','icon-only','small']],
  15:['Larger plus icon-only button.','icon-lg.',['button','icon-only','large']],
  16:['Download icon and Download text.','Primary action with decorative icon.',['button','icon-and-label','download']],
  17:['Button styled control rendered as Next Link to /.','render prop; placeholder navigation.',['button','link','render-prop']],
  18:['Disabled button with spinner icon and Loading... text manually composed.','Manual loading appearance; disabled native button, no loading prop.',['button','manual-spinner','disabled']],
  19:['Ghost Show more/Show less control with down/up chevron.','Click toggles local label/icon state; it does not expand content.',['button','toggle-label','chevron']],
  20:['Link-style Go back with left chevron.','No handler or destination despite directional copy.',['button','link-style','back']],
  21:['Wide left-aligned Talent Agency card/button with subtitle and right chevron.','Chevron shifts 2px on hover; button has no action handler.',['button','card-action','hover-motion']],
  22:['Four outline icon buttons arranged as directional camera-pad around a central dot.','Accessible names for up/left/right/down; buttons have no handlers.',['button','icon-pad','directional-control']],
  23:['Outline Like button plus divider and static count 86.','Counter is static; no click handler.',['button','count','like']],
  24:['Four outline icon buttons with Google/Facebook/X/GitHub brand icons.','Accessible login names but no auth handlers. Uses Remix icons.',['button','social-login','icon-only']],
  26:['Star button toggles Star/Starred, star fill and count 729/730.','Local boolean; fictional count increment.',['button','toggle','star','count']],
  27:['Joined QR icon button, divider and Sign in button.','Composes Group; QR action has no handler.',['button','grouped-actions','icon-only']],
  28:['Pill button with small avatar and @georgelucas.','Composes Avatar and remote demo portrait; no handler.',['button','avatar','pill','identity']],
  29:['Full pill-shaped Pill Button.','Rounded-full class.',['button','pill-shape']],
  30:['Get Started with right arrow.','Arrow moves 2px on hover; no handler.',['button','arrow','hover-motion','cta']],
  31:['Outline Print with printer icon and Command+P keycap.','Kbd composition is informational; no click/shortcut wiring.',['button','keyboard-shortcut','print']],
  32:['Outline Messages button with nested outlined badge count 18.','Count is static.',['button','badge','count']],
  33:['Ghost Cancel beside primary Save.','Action pair; neither has handler.',['button','action-pair','cancel-save']],
  34:['Outline Online with green dot that pings indefinitely.','CSS animate-ping loop; decorative aria-hidden dot. No reduced-motion override.',['button','presence','ping-loop','motion']],
  35:['Outline square clipboard icon toggles Copy to clipboard/Copied label for accessible name.','Uses clipboard API and shared hook; resets after default 2s on success.',['button','clipboard','copy-state','timeout']],
  36:['Outline Copy text/icon changes to Copied/check.','Same clipboard hook; 2s reset after successful write.',['button','clipboard','copy-state','timeout']],
  37:['Circular outline plus icon button rotates to 135deg when pressed.','aria-pressed state; 500ms custom overshooting cubic-bezier rotation.',['button','toggle','icon-motion','rotation']],
  38:['Three stacked outline social login buttons, each with brand icon and text.','No auth handlers. Uses Remix icons.',['button','social-login','stacked']],
  39:['Outline hamburger icon morphs into crossed lines.','aria-pressed; three SVG strokes translate/rotate over 300ms custom easings. No reduced-motion override.',['button','menu-toggle','hamburger-morph','motion']],
  40:['Download button becomes grouped generation status with spinner, randomized numeric progress and cancel tooltip/button.','Local fake task runs 4s; random failure probability 20%, progress random increments every 300ms caps at 99, AbortController cancellation and toast outcomes; not an actual download. Status is aria-live polite.',['button','async-status','fake-progress','cancel','toast','spinner']],
  41:['Submit button with built-in loading spinner after click.','loading prop disables button and restores after 1s timeout; no actual submit.',['button','loading-prop','spinner','disabled']]
};
for (const [numberText, [look, delta, tags]] of Object.entries(rows)) {
  const number = Number(numberText);
  const name = `p-button-${number}`;
  const item = catalog.particles.find((entry) => entry.name === name);
  if (!item) throw new Error(`Missing ${name}`);
  const motion = [21,30].includes(number)
    ? 'CSS chevron translate of 2px on button hover.'
    : number === 34
      ? 'Infinite CSS ping loop on decorative status dot; no reduced-motion override.'
      : number === 37
        ? 'Click toggles aria-pressed; plus glyph rotates 135deg over 500ms with overshooting cubic-bezier.'
        : number === 39
          ? 'Click toggles aria-pressed; three line paths translate/rotate into hamburger/X over 300ms with custom easings; no reduced-motion override.'
          : [35,36].includes(number)
            ? 'Successful clipboard write switches copy icon/text to check/Copied for 2s, then resets; hook logs errors to console.'
            : number === 40
              ? 'Simulated progress updates at 300ms intervals, caps at 99%, ends after 4s with random 20% failure, or can be aborted. Spinner rotates; toast/status change. No real download/network request.'
              : number === 41
                ? 'Click starts one-second local loading state; built-in loading spinner rotates and button is disabled.'
                : number === 19 || number === 26
                  ? 'Click toggles local state and changes label/icon (plus count for star); no content expansion or server persistence.'
                  : 'Static button presentation; no source-defined state or custom motion.';
  let limitation = 'Sample text/actions/counts/providers are illustrative and are not wired to a Flozio operation.';
  if (number === 17) limitation = 'The sample link targets /; render-prop anchor is not natively disabled during loading. Use a real destination.';
  if (number === 19) limitation = 'Only label/icon changes; no associated content is expanded/collapsed.';
  if ([22,24,27,33,38].includes(number)) limitation = 'Buttons are visual controls without handlers; do not imply camera movement, auth, QR action or form submission.';
  if ([23,26,32].includes(number)) limitation = 'Counts are static or local demo values, not backed by a service.';
  if ([34,37,39].includes(number)) limitation = 'Motion has no reduced-motion override; avoid continuous or decorative motion where it adds no meaning.';
  if ([35,36].includes(number)) limitation = 'Requires secure-context clipboard permission; clipboard failures only log to console and no user-visible error is provided.';
  if (number === 40) limitation = 'Entire report generation, progress, failure and cancellation flow is simulated; it never creates/downloads a report. Random progress/failure must not be presented as real system state.';
  if (number === 41) limitation = 'One-second loading timeout is demo state only; connect to real asynchronous work.';
  Object.assign(item, {
    sourceReview: 'complete', evidence: 'direct source review; not live-verified', appearance: look,
    variantComparison: delta, motionAndInteraction: motion,
    dependenciesAndAssets: item.registryDependencies,
    limitations: limitation,
    flozioFit: [1,2,3,5,6,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,27,29,30,31,33,35,36,37,39,41].includes(number) ? 'candidate' : 'conditional',
    fitRationale: number === 40
      ? 'The pattern of accessible progress plus cancel can fit real report generation only after replacing the fake task with actual backend progress/cancellation.'
      : [34,37,39].includes(number)
        ? 'Use only when the state change is real and meaningful; honor reduced-motion preference for custom animation.'
        : 'Use for a real Flozio action/navigation with truthful state and a matching semantic button/link; remove the demo action/copy where it is not real.',
    tags
  });
}
catalog.progress.uiSourceReviewed = 8;
catalog.progress.particlesSourceReviewed = 117;
catalog.reviewCursor = { phase: 'shared-component-source-review', nextItem: 'checkbox', particlePhase: 'particle-source-review', nextParticle: 'p-checkbox-1', legacyPhase: 'legacy-origin-review', nextLegacyOrigin: 'accordion' };
fs.writeFileSync(path, `${JSON.stringify(catalog, null, 2)}\n`);
console.log(JSON.stringify({ uiReviewed: catalog.progress.uiSourceReviewed, particlesReviewed: catalog.progress.particlesSourceReviewed, cursor: catalog.reviewCursor }, null, 2));
