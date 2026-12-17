# BG.Ibelick source reviews

## Shared implementation behavior

Evidence: pinned official repository revision [`e4dbb135364867f9cb5b3f3bd4a98a493f49cf5f`](https://github.com/ibelick/background-snippets/tree/e4dbb135364867f9cb5b3f3bd4a98a493f49cf5f), including `app/components/background.tsx`, `app/components/playground.tsx`, and `app/page.tsx`. Exact SHA-256 hashes are recorded in the catalog. No `LICENSE` file or package-level license declaration exists at this revision; licensing remains unresolved, so these snippets are research references rather than cleared source for reuse.

The 22 options are presentational React functions that return `div` layers with Tailwind arbitrary background, mask, blur, positioning, and size utilities. None accepts props, stores state, registers events, or animates. There is no reduced-motion handling because the backgrounds are static. Several variants require an ancestor with a definite height (`h-full`); others explicitly size to viewport (`h-screen w-screen`). No image assets or extra UI dependencies are used by the snippets. Their palette and contrast are fixed in class strings; host theme support is not intrinsic to every variant.

The gallery wraps each background with a Preview action and a copy action. Selecting a preview puts its child into a fixed full-screen layer and switches the page theme to the option's `light`/`dark` setting; Reset clears the preview and returns to light. Copy serializes the React child with `renderToString`, writes it to `navigator.clipboard`, and shows a Sonner success toast. Clipboard errors are not handled in the visible wrapper source. The page grids preview cards responsively at 1/2/4 columns. These gallery interactions are not behaviors of the individual background snippets.

## Individual options

All entries are static and prop-free; “motion” is none and “interaction” is none. Fit is conditional: only use as a low-contrast, content-supporting backdrop in a Flozio section whose actual content needs it. Reject use as proof of product functionality or as a full-page visual layer without a specific design need. The pinned source hash is in the manifest; license permission is unresolved.

### Light gradients

- **Background Light Gradient 1** (`bg-light-gradient-1`): white canvas with a 6rem × 4rem faint orthogonal grid and a large lavender radial glow anchored near the upper-right. The glow is the differentiator; avoid behind small text because the blur can lower local contrast. Tags: `background`, `light`, `grid`, `lavender-glow`, `static`, `conditional-section-backdrop`.
- **Background Light Gradient 2** (`bg-light-gradient-2`): full-viewport white radial wash with a translucent pink/lilac lobe, rotated 180 degrees. Static, no grid. Candidate only for a quiet section transition; check viewport sizing inside nested layouts. Tags: `background`, `light`, `pink`, `radial-glow`, `viewport-sized`, `static`.
- **Background Light Gradient 3** (`bg-light-gradient-3`): white viewport with a thin, centered-at-top cyan radial wash fading completely to white. Most restrained gradient option; conditional behind a real product preview. Tags: `background`, `light`, `cyan`, `top-radial`, `subtle`, `static`.
- **Background Light Gradient 4** (`bg-light-gradient-4`): white full-height host with a 500px purple circle partly offset beyond the top-right and blurred 80px. Fixed 50% opacity. Conditional for a contained hero backdrop; the 500px fixed circle can crop differently on narrow hosts. Tags: `background`, `light`, `purple`, `blurred-orb`, `cropped`, `static`.
- **Background Light Gradient 5** (`bg-light-gradient-5`): white viewport with a centered upper-edge lavender radial gradient, broader and less localized than Light Gradient 3. Static. Tags: `background`, `light`, `lavender`, `top-radial`, `viewport-sized`, `static`.
- **Background Light Gradient 6** (`bg-light-gradient-6`): white base transitioning through a broad top-centered radial field to saturated violet at the outer edge. Stronger color framing than the other light presets; reject behind primary copy. Tags: `background`, `light`, `violet-edge`, `radial-gradient`, `high-color`, `static`.

### Light grids and grid gradients

- **Background Light Grid** (`bg-light-grid`): white base with a repeating 16px-spaced grid of small pale gray dots. Static, absolute full-size layer. Tags: `background`, `light`, `dot-grid`, `16px-spacing`, `static`.
- **Background Light Grid 2** (`bg-light-grid-2`): white host with the same 16px dot grid, masked to a centered ellipse that fades at its edge. Static; mask support is required. Tags: `background`, `light`, `dot-grid`, `elliptical-mask`, `fade-edge`, `static`.
- **Background Light Grid 3** (`bg-light-grid-3`): white base with a very low-opacity 14px × 24px orthogonal grid. Static and full-size. Tags: `background`, `light`, `line-grid`, `low-contrast`, `static`.
- **Background Light Grid 4** (`bg-light-grid-4`): white base with a more widely spaced 6rem × 4rem grid in light gray. Static. Tags: `background`, `light`, `line-grid`, `wide-spacing`, `static`.
- **Background Light Grid 5** (`bg-light-grid-5`): white base with a 14px × 24px medium-faint line grid, masked by a broad ellipse centered near the top. The visible grid fades toward the host edges. Tags: `background`, `light`, `line-grid`, `elliptical-mask`, `static`.
- **Background Light Grid Gradient 1** (`bg-light-grid-gradient-1`): very faint 14px × 24px grid plus a centered 310px fuchsia blur at the top, 20% opacity before blur. Static; glow is fixed size. Tags: `background`, `light`, `grid`, `fuchsia-glow`, `blur`, `static`.
- **Background Light Grid Gradient 2** (`bg-light-grid-gradient-2`): 6rem × 4rem pale grid with a 500px cyan radial glow centered around the upper-middle. Static, fixed-size glow can extend beyond a narrow host. Tags: `background`, `light`, `grid`, `cyan-glow`, `wide-spacing`, `static`.

### Dark gradients

- **Background Dark Gradient** (`bg-dark-gradient-1`): near-black center with saturated violet at the outer portion of a large top-centered radial gradient. Static full-size layer; strong saturated framing. Tags: `background`, `dark`, `violet`, `radial-gradient`, `static`.
- **Background Dark Gradient 2** (`bg-dark-gradient-2`): neutral-950 base with a muted purple-blue glow near the top center fading transparent. Static viewport layer; restrained dark treatment. Tags: `background`, `dark`, `purple-blue`, `top-glow`, `static`.
- **Background Dark Gradient 3** (`bg-dark-gradient-3`): neutral-900 base with a full-layer fuchsia fill blurred to 100px at 20% opacity. Static; broad colored fog, no grid. Tags: `background`, `dark`, `fuchsia`, `blur`, `static`.
- **Background Dark Gradient 4** (`bg-dark-gradient-4`): slate-950 base with a centered gray radial glow around the upper-middle, fading transparent. Static. Tags: `background`, `dark`, `gray-glow`, `radial`, `static`.
- **Background Dark Gradient 5** (`bg-dark-gradient-5`): slate-950 base with two large, partly off-canvas magenta radial circles at left and right, each fading transparent. Static symmetric edge glow; fixed 500px circles can dominate narrow viewports. Tags: `background`, `dark`, `magenta`, `dual-orb`, `cropped`, `static`.

### Dark grids and grid gradient

- **Background Dark Grid** (`bg-dark-grid-1`): black base with a repeating 20px dot grid in low-contrast blue-black/white. Static viewport layer. Tags: `background`, `dark`, `dot-grid`, `20px-spacing`, `static`.
- **Background Dark Grid 2** (`bg-dark-grid-2`): slate-950 base with a 14px × 24px gray line grid. Static. Tags: `background`, `dark`, `line-grid`, `14x24-spacing`, `static`.
- **Background Dark Grid 3** (`bg-dark-grid-3`): same slate-950 and 14px × 24px line grid as Dark Grid 2, with an elliptical top-centered mask that fades at the boundary. Static; materially differs only in masked visibility. Tags: `background`, `dark`, `line-grid`, `elliptical-mask`, `static`.
- **Background Dark Grid Gradient 1** (`bg-dark-grid-gradient-1`): black base with a mixed low-contrast 14px × 24px grid and a huge 1000px radial light-to-black field centered toward the top. Static; the broad center glow creates more depth than either grid-only variant. Tags: `background`, `dark`, `line-grid`, `radial-light`, `large-fixed-layer`, `static`.

## Coverage and limits

The pinned source export includes 22 named options. Their differences are CSS composition and theme assignment, not behavior/API flavors. The public gallery exposes 22 preview/copy controls; the repository README's count of 20 is stale. `playground.tsx` renders each background in a 300px-minimum card, allows a preview action to set a full-screen page preview and light/dark theme, and serializes the React child to HTML for clipboard copy. `page.tsx` resets preview/theme and responsively lays out the gallery at 1/2/4 columns. These wrapper interactions are gallery behavior, not snippet behavior. No code was executed and no live rendering is claimed. The exact commit and file hashes are pinned, but no repository license file or package license declaration was found; do not use the source in a Flozio implementation until permission is clarified.
