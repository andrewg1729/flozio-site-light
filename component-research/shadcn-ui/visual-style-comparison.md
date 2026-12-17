# shadcn/ui visual style comparison

**Evidence:** all eight pinned generated style sheets under `.component-lab-cache/shadcn-ui-source/apps/v4/registry/styles/`, at repository revision `96da9cc7f1aa10580a3741664e2a77c721206c00`. This is CSS source comparison, not live screenshot comparison. Exact file hashes, byte sizes, and selector counts are in `catalog.json`.

## Scope and method

The style sheets provide the visual skin for the same Radix, Base UI, and React Aria component bases; they do not add independent component behavior or change a component's data/interaction logic. I compared all named `.cn-*` selector rules across the eight sheets, including control states, dimensions, colors, typography, borders, shadows, and open/closed animation classes. The selector union contains 444 distinct rules. Per-style rule counts range from 435 to 441. Style sheets have small intentional rule omissions (for example, some style variants omit accordion wrappers, inline input-group addon selectors, or one aria tabs selector); consult the exact style file for those cases.

## Style profiles

| Style | Source-grounded visual signature |
|---|---|
| Vega | Neutral/familiar baseline. Cards use 12px radius, 24px standard padding and subtle shadow; dialogs use 24px padding and medium rounded corners; conventional bordered input and button shapes. |
| Nova | Compact spacing while retaining rounded corners. Cards/dialogs use 16px padding, dialogs have tighter gaps and narrower maximum width; inputs are 32px high. |
| Maia | Rounded and generous. Cards use 16px radius and 24px spacing; inputs/buttons use pill-like 32px radius; dialogs have 32px radius and generous content spacing. |
| Lyra | Sharp and compact typographic treatment. Square corners, smaller 12px/relaxed text, tight card/dialog spacing, square inputs and buttons; accordion groups include sharp edges. |
| Mira | Compact interface. Smaller 12px text and controls, 28px inputs, smaller calendar cells, 16px card spacing and tighter dialog geometry; modest rounded corners. |
| Luma | Soft/fluid. Large 32px-style card/dialog radii, soft surface treatment and stronger diffuse shadows; inputs are soft/transparent, while switch/slider shapes are rounded. |
| Sera | Editorial/typographic. Square card/dialog geometry, 32px card spacing, uppercase tracked semibold buttons, underlined transparent inputs, stronger font hierarchy, and accent side rules on alerts. |
| Rhea | Luma-like with tighter dimensions. Cards/dialogs retain soft surfaces and rounded corners capped at 24px; 20px card spacing, 32px inputs, 32px buttons, and a more compact switch/slider treatment. |

## Shared and variable behavior styling

- All styles keep semantic data-state-driven open/closed transitions for dialogs, alerts, menus, and accordion content. Shared CSS uses fade/zoom entry/exit patterns and accordion down/up keyframes; duration and surrounding surface treatment can vary. These are primitive-level CSS transitions, not new component logic.
- Focus-visible and invalid states exist throughout. Ring thickness/intensity varies: Vega/Nova/Maia generally use stronger `ring/50` focus outlines, while Mira/Luma/Sera/Rhea generally use lower-intensity `ring/30`; Lyra uses thin 1px focus rings for its compact controls. Sera's underlined input uses bottom-border focus/error states instead of a full outline.
- Shape, density and font scale are system-wide, so a card/example assembled from the same primitives inherits the chosen style. Vega, Nova, Maia, Lyra and Mira vary common card/dialog/form sizing; Luma and Rhea add softer surfaces; Sera changes hierarchy and rules. The same visual style can still look different where a block has explicit utility overrides or flavor-specific primitive markup.
- CSS is mostly visual. It does not alter callbacks, values, defaults, form persistence, keyboard model or component data. Source behavior stays determined by the selected base (Radix, Base UI, React Aria) and by each component implementation.

## Application to the catalog

All 477 source records belong to the pinned v4 registry snapshot; style CSS is applied at the primitive class layer. Style applicability is therefore system-wide for records that consume those primitives, while the concrete differences are represented by each `.cn-*` rule. The 65 UI primitive families are the direct style surface; examples, charts, blocks, and preview cards inherit style changes from the primitives they import. The CSS classes present in each style file are the coverage boundary; there are no per-example behavioral style variants beyond source-authored utility overrides. The generated styles have now been read and compared at rule level. No live visual captures were made, per the source-first methodology.
