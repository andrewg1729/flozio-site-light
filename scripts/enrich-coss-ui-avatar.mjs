import fs from 'node:fs';
const path = 'component-research/coss-ui/catalog.json';
const catalog = JSON.parse(fs.readFileSync(path, 'utf8'));
const component = catalog.sharedComponents.find((entry) => entry.name === 'avatar');
if (!component) throw new Error('Missing avatar');
Object.assign(component, {
  sourceReview: 'complete',
  evidence: 'source-reviewed; not live-verified',
  appearance: 'Circular, clipped avatar frame defaults to 32px, with image cover and initials/icon fallback centered over a muted surface. A single inherited --avatar-size controls frame, type scale and group geometry. Groups overlap members and use an inline SVG mask to cut a crescent/outline where CSS mask-composite subtraction is supported; topmost chooses which end stays in front. Count bubble is another avatar fallback. Optional badges/indicators are composed by consumers.',
  behavior: 'Base UI Avatar controls image loading/error states and fallback visibility. Image is invisible until loaded; fallback remains for loading/error/no image and is removed after successful load unless consumer configures keepMounted. Fallback supports delay. Root passes Base UI props, including render for semantic button/anchor. Group itself is a CSS div; topmost defaults first, with first/last stacking and RTL-aware cut position. No motion or reduced-motion behavior is defined.',
  configuration: 'Root, Image and Fallback forward Base UI props. Image supports keepMounted=false, loading callbacks, alt/src; Fallback delay defaults 0. Group accepts div props plus topmost="first"|"last" (default first); style/className and inherited CSS properties set size, gap, overlap/nudge. GroupCount wraps children in Avatar + Fallback. Docs caution that direct size-* changes the box only; use --avatar-size to update text and group math too.',
  dependencies: ['@base-ui/react', 'local cn utility', 'Tailwind mask-composite support for cutout treatment', 'CSS data URI used as mask'],
  limitations: 'Fallback-only avatars rendered as interactive elements need aria-label; image alt should identify the person/content accurately. Group cutout relies on mask-composite support and has a different fallback geometry otherwise. External Unsplash photos in examples are demo assets. This component does not supply presence state, badge semantics or member data.',
  flozioFit: 'conditional',
  fitRationale: 'Useful for real member identity and presence in a collaboration/workspace surface if Flozio exposes that workflow. Avoid fabricated teams, identities or activity status; homepage use needs a real user/team feature.',
  tags: ['avatar', 'profile-image', 'initials-fallback', 'image-loading', 'image-error', 'avatar-group', 'overlap', 'presence-indicator', 'badge', 'tooltip', 'accessible-link', 'interactive-avatar', 'member-list', 'identity']
});

const notes = {
  1:['Circular user portrait with two-letter fallback.','Image plus initials fallback.', ['avatar','image','initials-fallback']],
  2:['Initials-only circular fallback.','No image request.', ['avatar','initials-fallback','no-image']],
  3:['Two rows of five sizes, first with images and second fallback-only, 16–48px.','Sets inherited --avatar-size at each instance, keeping text and frame in sync.', ['avatar','size-scale','image','fallback']],
  4:['Three 32px portrait frames: rounded-md, rounded-xl and circular.','Shape comparison.', ['avatar','shape-variants','square','rounded','circle']],
  5:['Three overlapping circular member photos followed by +2 count bubble.','Default first avatar remains topmost; group overlap and CSS mask define cutout.', ['avatar-group','overlap','overflow-count']],
  6:['User icon within circular fallback.','Icon instead of initials.', ['avatar','icon-fallback']],
  7:['Photo with green lower-right dot and sr-only Online label.','Static online indicator; no live status source.', ['avatar','presence','online','status']],
  8:['Photo with muted lower-right dot and sr-only Offline label.','Static offline indicator.', ['avatar','presence','offline','status']],
  9:['Rounded-square photo with online dot at upper-right.','Changes frame and indicator placement.', ['avatar','rounded-square','presence','online']],
  10:['Circular avatar with small numeric 6 badge at upper-right.','Composes shared Badge.', ['avatar','count-badge','badge']],
  11:['Rounded-square avatar with upper-right numeric badge.','Shape and badge inset differ from p-avatar-10.', ['avatar','rounded-square','count-badge']],
  12:['Circular photo with custom verified seal/check SVG at upper-right; accessible text Verified.','Hand-authored decorative SVG overlay, static.', ['avatar','verified-badge','svg']],
  13:['Three tightly overlapping 24px portraits.','Group size set to --spacing(6).', ['avatar-group','small','overlap']],
  14:['Three larger 48px portraits.','Group size set to --spacing(12).', ['avatar-group','large','overlap']],
  15:['Three 32px portraits with last item set as topmost.','topmost="last" changes stacking and cut direction.', ['avatar-group','topmost-last','overlap']],
  16:['Three portraits, +2 count avatar and last-item stacking.','Combines topmost last with overflow count.', ['avatar-group','topmost-last','overflow-count']],
  17:['Clickable portrait rendered as native button with explicit aria-label and focus outline.','Uses Base UI render prop; button action is illustrative and has no handler.', ['avatar','interactive','button','keyboard-focus']],
  18:['Clickable portrait rendered as anchor to #people with explicit aria-label/focus outline.','Uses render prop to render anchor; target is demo fragment.', ['avatar','interactive','link','keyboard-focus']],
  19:['Three vertically stacked member rows with 40px portraits, names and roles; third uses initials fallback only.','Responsive truncation; maps local demo data.', ['avatar','member-list','identity','role','fallback']],
  20:['Portrait acts as tooltip trigger with person name in popup.','Composes Tooltip; image/fallback content slotted into rendered Avatar trigger.', ['avatar','tooltip','identity']],
  21:['Overlapping group with per-member tooltips and +2 count avatar.','Composes Tooltip for each mapped avatar; count item has no tooltip.', ['avatar-group','tooltip','overflow-count']]
};
for (const [numberText, [look, delta, tags]] of Object.entries(notes)) {
  const number = Number(numberText);
  const name = `p-avatar-${number}`;
  const item = catalog.particles.find((entry) => entry.name === name);
  if (!item) throw new Error(`Missing ${name}`);
  Object.assign(item, {
    sourceReview: 'complete',
    evidence: 'direct source review; not live-verified',
    appearance: look,
    variantComparison: delta,
    motionAndInteraction: 'No source-defined animation. Base UI swaps image/fallback according to image loading status. p-avatar-17 and 18 are focusable button/anchor renderings; tooltip examples use the tooltip primitive interaction. All presence dots/badges are static demo markup.',
    dependenciesAndAssets: item.registryDependencies,
    limitations: 'Portrait URLs, names, roles, presence and verification are demo content. Use accurate user-provided/authorized images and real presence/verification data. Interactive fallback-only avatars need an accessible name; mask-based group cutouts depend on CSS feature support.',
    flozioFit: 'conditional',
    fitRationale: 'Only for real member identities in a shipped collaboration/workspace surface; do not invent Flozio people, online state or verification.',
    tags
  });
}
catalog.progress.uiSourceReviewed = 5;
catalog.progress.particlesSourceReviewed = 50;
catalog.reviewCursor = { phase: 'shared-component-source-review', nextItem: 'badge', particlePhase: 'particle-source-review', nextParticle: 'p-badge-1', legacyPhase: 'legacy-origin-review', nextLegacyOrigin: 'accordion' };
fs.writeFileSync(path, `${JSON.stringify(catalog, null, 2)}\n`);
console.log(JSON.stringify({ uiReviewed: catalog.progress.uiSourceReviewed, particlesReviewed: catalog.progress.particlesSourceReviewed, cursor: catalog.reviewCursor }, null, 2));
