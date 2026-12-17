import { readFile, writeFile } from 'node:fs/promises';
const url = new URL('../component-research/reui/catalog.json', import.meta.url);
const catalog = JSON.parse(await readFile(url, 'utf8'));
const titles = [
  ['Section header and panel', 'Section title 2', 'frame-header-footer'],
  ['Two separated content panels under a section header', 'Separated panels', 'frame-separated-panels'],
  ['Two panels joined by shared borders', 'Stacked panels', 'frame-stacked'],
  ['Dense stacked panels with no outer padding', 'Dense stacked panels', 'frame-dense'],
  ['Expandable Start section with a rotating chevron', 'Collapsible panel', 'frame-collapsible'],
  ['Ghost frame with no outer border', 'Ghost variant', 'frame-ghost'],
  ['Compact inventory frame with header and one panel', 'Dense single panel', 'frame-dense'],
  ['Stacked three-panel server log', 'Three stacked panels', 'frame-stacked'],
  ['Extra-small spacing configuration panel', 'XS spacing', 'frame-spacing-xs'],
  ['Small spacing database overview panel', 'SM spacing', 'frame-spacing-sm'],
  ['Default spacing profile frame', 'Default spacing', 'frame-spacing-default'],
  ['Large spacing analytics panel', 'LG spacing', 'frame-spacing-lg'],
  ['Small-radius network diagnostics frame', 'Small frame radius', 'frame-radius-sm'],
  ['Medium-radius media library frame', 'Medium frame radius', 'frame-radius-md'],
  ['Large-radius team collaboration frame', 'Large frame radius', 'frame-radius-lg'],
  ['Default-radius user profile frame', 'Default frame radius', 'frame-radius-default'],
  ['2XL-radius creative portfolio frame', '2XL frame radius', 'frame-radius-2xl'],
  ['Two default-flow summary panels without header/footer', 'Two panels', 'frame-summary'],
  ['Two adjacent summary panels using stacked treatment', 'Stacked summary panels', 'frame-summary']
];
for (let n = 1; n <= titles.length; n++) {
  const [summary, label, tag] = titles[n - 1];
  const item = catalog.examples.find((example) => example.id === `frame/c-frame-${n}`);
  const variant = n === 6 ? 'variant="ghost" removes the outer frame border and uses frame-panel-radius = frame-radius - frame padding.'
    : n === 3 || n === 5 || n === 8 || n === 19 ? 'stacked joins adjacent panels into a segmented column, removes intervening gaps, clips adjoining corners and suppresses duplicate borders.'
    : n === 4 || n === 7 ? 'dense removes the frame padding and gap, pulls panels flush to the outer edge and aligns panel corners to the frame radius.'
    : n >= 9 && n <= 12 ? `spacing="${n === 9 ? 'xs' : n === 10 ? 'sm' : n === 11 ? 'default' : 'lg'}" sets panel/header/footer padding tokens; horizontal inset remains aligned across the bars and body.`
    : n >= 13 && n <= 17 ? `A local --frame-radius override demonstrates ${n === 13 ? 'sm' : n === 14 ? 'md' : n === 15 ? 'lg' : n === 16 ? 'the theme default' : '2xl'} corner rounding while retaining nested concentric panel corners.`
    : 'Uses the default bordered frame with theme-aligned radius, inset background panels and conventional header/body/footer composition.';
  Object.assign(item, {
    summary: `${summary}; ${variant}`,
    appearance: n === 5
      ? 'A single-row frame acts as a full-width collapsible trigger: “Start” is left aligned, a chevron sits at right, and explanatory run text appears in an inset panel below. Starts open.'
      : n === 18 || n === 19
        ? `A narrow ${n === 19 ? 'stacked' : 'separated'} two-section account/team summary, with two bordered panels and no frame header or footer. ${label}.`
        : `${label}: a muted rounded outer container wraps lightly raised, bordered inset panel(s), optional header title/description and optional footer copy. ${n === 1 ? 'Base text says “Section title 2” while Radix says “Section title”.' : ''}`,
    interactionAndMotion: n === 5
      ? 'Collapsible is uncontrolled with `defaultOpen`; clicking the full-width header toggles the panel. The chevron rotates 90 degrees over 200ms when the collapsible reports open; panel transition behavior comes from the shared Collapsible primitive. No reduced-motion override appears in this example.'
      : 'Static layout composition; no state or motion in the frame itself.',
    propsAndDefaults: n === 5 ? 'Frame `stacked`; Collapsible `defaultOpen`; standard FrameHeader/FrameTitle/FramePanel. No controlled open state or callbacks.'
      : n === 6 ? 'Frame `variant="ghost"`; panel border/background remain, only outer frame border drops.'
      : n === 3 || n === 8 || n === 19 ? 'Frame `stacked`; adjoining panels form one segmented group.'
      : n === 4 ? 'Frame `stacked dense`; dense removes outer padding while stacked merges panel edges.'
      : n === 7 ? 'Frame `dense`; width capped at max-w-sm.'
      : n >= 9 && n <= 12 ? `Frame spacing=${n === 9 ? 'xs' : n === 10 ? 'sm' : n === 11 ? 'default (implicit)' : 'lg'}.`
      : n >= 13 && n <= 17 ? `Frame uses --frame-radius=${n === 13 ? 'var(--radius-sm)' : n === 14 ? 'var(--radius-md)' : n === 15 ? 'var(--radius-lg)' : n === 16 ? 'theme default' : 'var(--radius-2xl)'}.`
      : 'Composable Frame, FrameHeader, FrameTitle, FrameDescription, FramePanel and FrameFooter; width is full or constrained by max-w utility.',
    dependenciesAndAssets: n === 5 ? 'ReUI Frame plus shadcn Collapsible and multi-icon placeholder; no remote assets.' : 'ReUI Frame compound components; no external assets or runtime dependencies beyond library styling.',
    limitations: n === 5 ? 'Only one trigger and one initially open disclosure; no independent control or persistence. Motion preference is delegated to Collapsible and not overridden here.'
      : n === 14 ? 'Footer claims 75% of 100GB, but no capacity meter or data is rendered; it is illustrative copy.'
      : n === 15 ? 'Footer says 3 members online, but no live presence is implemented.'
      : n === 10 ? '“Operational” status is static example text, not live telemetry.'
      : n === 1 ? 'Base and Radix preview copy differs (“Section title 2” vs “Section title”) although structure/behavior match.'
      : 'Theme appearance depends on the surrounding ReUI style tokens and CSS variables; examples are static and have no live data. FramePanel clips overflow and otherwise grows to fill unless `fit` is set.',
    flozioFit: n === 5 ? 'Could group a collapsible setup/initialization instruction in an internal workflow; replace the demo AI/run copy with a real action and keep the trigger keyboard-operable.'
      : 'Useful as a theme-aware nested surface for settings, report summaries, grouped metrics or account sections. Prefer restrained default or compact spacing for Flozio workflow surfaces; radius samples are design tokens, not separate interaction patterns.',
    tags: ['frame', 'layout', 'surface', tag, n === 5 ? 'collapsible' : 'static', 'source-reviewed', 'no-live-render'],
    sourceReview: 'complete',
    flavorComparison: 'complete'
  });
}
await writeFile(url, JSON.stringify(catalog, null, 2) + '\n');
console.log('Enriched ReUI Frame examples 1-19.');
