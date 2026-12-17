# Fumadocs direct source reviews

## Inventory and scope

The official UI navigation currently lists 13 component-page records, 8 layout pages, 2 shared layout configuration pages, and a Search UI subsystem; the overview also identifies default MDX Cards, Callouts, Code Blocks and Headings. These are represented as 25 research records in `catalog.json`. The actual component pages are documented by Fumadocs, a docs framework, rather than a shadcn-style third-party component registry. The public `fuma-nama/fumadocs` repository reports MIT. The docs say CLI can install components locally and support Base UI/Radix alternatives in some packages.

The current shell cannot reach github.com (`git clone` failed at network connection). This prevents pinning the repository revision, inspecting component implementation, recording payload hashes and making source-grounded completion claims. The online docs support an inventory and first-pass description only. Live verification: 0.

## Documentation observations (not source reviews)

- Accordion is based on Base UI; docs reference a Radix package counterpart. It supports deep linking by accordion id; the title is the default value.
- Auto Type Table is server-only and depends on TypeScript compiler/file-system access; docs warn against serverless runtime rendering.
- Banner has default/rainbow styling, layout adjustment, and persisted dismissal when given an id.
- Code Block is build-time MDX/Shiki; Dynamic Code Block is a client-side alternative with lazy language/theme loading and an RSC counterpart.
- Files composes nested File/Folder entries and can parse fenced syntax through remark-mdx-files.
- GitHub Info takes a repository owner/name and optional access token.
- Graph View needs extracted link references and a graph object from the caller.
- Inline TOC can expand/collapse from supplied TOC items. Steps can be composed with components or utility classes.
- Tabs is Base UI-backed and supports persistence/shared values; docs warn that deriving values from child index can break if children change.
- Layout pages document Docs, Flux, Glass, Home, Notebook, Spacious, Docs Page and Root Provider.

No record below is source-reviewed yet. Continue with official repository source and pinned revision before accepting these behaviors as verified.


## Accordion (accordion)

Compound FAQ disclosure group: Accordions applies the card/border treatment, supports title/value and deep-link open by hash, copies a shareable hash link, and wraps each panel in a content region. Base UI implementation holds the current selection in local state and uses `hiddenUntilFound`; Radix uses a string-or-array value, single mode is collapsible, and panel has no hiddenUntilFound prop.

**Flavor comparison:** Base UI and Radix flavors share the same API-level purpose, card framing, deep-link behavior and copy-link button. Base UI forwards `defaultValue` but then controls Root through its own value state initialized once; Radix explicitly handles `type` single/multiple and initializes state to matching string/array shape. Panel hiddenUntilFound is Base-only. Underlying primitives and keyboard behavior come from their respective primitive packages.

**Source files and SHA-256:** packages/base-ui/src/components/accordion.tsx â€” f68705f1516b58d0925b044dd81b12693e2cfabb0a3e539c3f92e3792e49bf32; packages/radix-ui/src/components/accordion.tsx â€” 8a9a2724f9904bc743d3f2ed07e069cf5613890307e51e14e3044e3e235992b7; packages/base-ui/src/components/ui/accordion.tsx â€” 7d20ed859f3287640bd00ea40849a586c76d33e43e9b3e3e2b47f839192af033; packages/radix-ui/src/components/ui/accordion.tsx â€” c6a9be2befb18410b394ab91316e308bf2dd0aa152369688bc24e61f8d50b302

**Flozio fit:** Could adapt as FAQ or grouped help answers. It is semantically useful, but keep the Fumadocs theme classes and copy-link behavior only if they fit the site.

## Auto Type Table (auto-type-table)

Async server component calls a configured TypeScript generator to extract object properties, renders simplified/full types and JSDoc tags into TypeTable rows, and delegates markdown/type formatting to customizable async renderers. It supports path/name, inline type, generator options and custom Shiki/highlighter render paths.

**Flavor comparison:** Two input routes are documented: source-file path+export name, or inline type expression (multiline requires name/export syntax). Renderers/highlighter can override defaults. This is a build/server-side API reference generator, not a runtime browser widget; it renders an array of tables from generated outputs.

**Source files and SHA-256:** packages/typescript/src/ui/auto-type-table.tsx â€” d58845dee702b9230ab5f397cf7e1f6ba8ea19a865cc8db4fc37adecffdcaf19; packages/typescript/src/lib/type-table.ts â€” efa6daefb533238f33a6ff617f09af218fd2d51e3d4a95c46e2b6c29919d3eaf; packages/base-ui/src/components/type-table.tsx â€” 9e790106ce90a04a56c2e4c2a33d05ebcff75938eb23bcc13d1afb93f99105b4

**Flozio fit:** Useful for an internal developer portal that documents a real Flozio SDK/API. It has little value in customer-facing marketing pages.

## Banner (banner)

Sticky top announcement strip with normal secondary surface or a 20-second animated rainbow-gradient treatment, optional layout-height CSS update, and an optional close action when id is supplied. A base32 id scopes localStorage persistence; a tiny inline script applies a root class before hydration to hide an already-dismissed banner.

**Flavor comparison:** Base UI and Radix source share the visual behavior, props and persistence strategy; only imports/component styling utilities differ. `variant` is normal/rainbow; rainbowColors is customizable; `changeLayout` defaults true; `height` defaults 3rem. With no id there is no close control or persisted state.

**Source files and SHA-256:** packages/base-ui/src/components/banner.tsx â€” 9705d13522ae854d3b92b17cd35755fd8b2de815942649e802619b14dde331a7; packages/radix-ui/src/components/banner.tsx â€” bc7110eb7d41697508b809bb02d246cfeb5fce35ad0630c8b9460a08ce52fad9

**Flozio fit:** Potentially useful for Flozio product announcements or an in-app notice, after removing Fumadocs CSS coupling and reviewing CSP/storage behavior.

## Code Block (codeblock)

Figure-like syntax-highlighted code shell with optional title/icon, copy action, tab grouping, scrollable pre viewport, line-number styling and customizable Actions. Copy reads rendered pre text, replaces `.nd-copy-ignore` nodes with newlines, then writes to clipboard. The RSC helper highlights code to HAST and converts it to JSX; the client wrapper provides toolbar behavior.

**Flavor comparison:** Two independent primitive flavors (Base UI and Radix UI) plus client and server code rendering entrypoints. Build-time MDX/Shiki remains the intended path; `keepBackground`, title, icon, line numbers, custom action slot, and copy enable/disable alter presentation. A string icon is interpreted as raw HTML and inserted with dangerouslySetInnerHTML, so do not pass untrusted strings.

**Source files and SHA-256:** packages/base-ui/src/components/codeblock.tsx â€” 3ffc080964a50a4bb5cd64ef71cbaf30872c80a6919ccf1fdf1e888abeef4187; packages/base-ui/src/components/codeblock.rsc.tsx â€” a0ca96aa870c4f403bd9018e81a1daec1e32497217fdda67d54a111a6960b513; packages/radix-ui/src/components/codeblock.tsx â€” 8e2e756bafd90a96f163e8ee1e025158153801de489b91522e173f66e96e326b; packages/radix-ui/src/components/codeblock.rsc.tsx â€” a0ca96aa870c4f403bd9018e81a1daec1e32497217fdda67d54a111a6960b513

**Flozio fit:** Useful in Flozio developer documentation/tutorials, not as a decorative site block. Keep code copy and syntax semantics; replace Fumadocs-specific tokens and inspect any raw icon input.

## Code Block (Dynamic) (dynamic-codeblock)

Client component accepts code/lang and a Shiki highlighter, lazily loads a language, converts highlighted HAST to React elements and wraps output in CodeBlock. It uses React Suspense, can emit a plain code placeholder while language loads, supports custom render components, and has a server-codeblock counterpart.

**Flavor comparison:** Base UI and Radix flavors share the dynamic core but render through their matching codeblock primitives. The package wrapper supplies default GitHub light/dark themes; consumers can inject highlighter/options, codeblock props, own pre/code renderers and control suspense wrapping. Language loading is memoized per highlighter/language; initial highlighter/options are captured once in a ref.

**Source files and SHA-256:** packages/base-ui/src/components/dynamic-codeblock.tsx â€” 6e07b8418399189665aaf95b7c74c2179ba1686357b84eb5cc6cf597c46c5d74; packages/base-ui/src/components/dynamic-codeblock.core.tsx â€” f0011b7aeb0adb93d802907ea5b0fdb6cf8b4b6dcc7da15fbbfde26006ad6d29; packages/radix-ui/src/components/dynamic-codeblock.tsx â€” 6e07b8418399189665aaf95b7c74c2179ba1686357b84eb5cc6cf597c46c5d74; packages/radix-ui/src/components/dynamic-codeblock.core.tsx â€” f0011b7aeb0adb93d802907ea5b0fdb6cf8b4b6dcc7da15fbbfde26006ad6d29

**Flozio fit:** Useful for a real interactive code sample in Flozio developer docs. Avoid on content pages that do not need client-side highlighting.

## Files (files)

Nested file/folder tree: Files is a bordered card, File draws an icon/name row, Folder is a controlled-by-local-state disclosure with open/closed icons and indented children. Folder accepts defaultOpen and disabled; File supports a custom icon. Styling is static apart from open/close state.

**Flavor comparison:** Base UI and Radix wrappers use equivalent component shape and rely on the matching Collapsible primitive. Folder starts from defaultOpen only; no controlled `open` or persistence prop is exposed. Fenced `files` syntax comes from a separate remark plugin, not this React tree component.

**Source files and SHA-256:** packages/base-ui/src/components/files.tsx â€” 6f06ef9ea869543faec99ce8cc01914794056cf1603820b79ebcda270eae558e; packages/radix-ui/src/components/files.tsx â€” 6f06ef9ea869543faec99ce8cc01914794056cf1603820b79ebcda270eae558e

**Flozio fit:** Good for source layout, setup steps, or showing where a Flozio integration lives; does not browse a real filesystem.

## GitHub Info (github-info)

Server component fetches GitHub repo metadata (`stargazers_count`, `forks_count`) and renders an external owner/repo link with GitHub mark, compact star/fork counts and optional locale formatting. Supports token, baseUrl and fetchOptions; default Next fetch revalidation is 60 seconds. A module-level promise cache deduplicates identical option sets during process lifetime.

**Flavor comparison:** Base UI and Radix source are visually/functionally equivalent; dependency styling differs. The data is live remote API state, token is optional, and consumers can change baseUrl or request options. Rejected fetch promises remain in the module cache until process restart; GitHub rate limits/auth and stale 60-second cache matter.

**Source files and SHA-256:** packages/base-ui/src/components/github-info.tsx â€” 20b513e8f847bb79b2ce9342aa05e991a3ec0d5f43d7933988d7726467709096; packages/radix-ui/src/components/github-info.tsx â€” 20b513e8f847bb79b2ce9342aa05e991a3ec0d5f43d7933988d7726467709096

**Flozio fit:** A developer docs repository badge can help show source/project metadata, but it is not suitable as customer proof or an unverified Flozio metric.

## Graph View (graph-view)

Client force-directed 2D graph in a fixed 600px bordered canvas region. Nodes render as canvas circles with text; hover highlights node/neighbors/links and shows a description tooltip, click navigates to node URL, drag repositions nodes and wheel/gesture zoom is enabled. It clones graph data and derives neighbor arrays, with lazy-loaded react-force-graph-2d and d3 forces.

**Flavor comparison:** One documented flavor in the docs app, not a Base/Radix package component. Caller must build `{nodes,links}` with url/text and optional description; there are no style/height controls. It is DOM-canvas navigation, not an animated marketing chart.

**Source files and SHA-256:** apps/docs/components/graph-view.tsx â€” b55e66aefb7d63478e11ac9a8569cd5b4e527fadb0d7f7efccbdff289aeb6e26; packages/core/src/page-tree/definitions.ts â€” 3f6c8044209fab9d1b4cb4491df0a10bcf1faaf1b7eb4fe0418d977da01e52c0; packages/core/src/toc.tsx â€” c40d4da47a882ee945731526f91247e9acec7c60942d7fb051c069d6e41cdac1

**Flozio fit:** Potentially useful for a complex Flozio docs/help knowledge graph, but the fixed 600px height and force layout make it inappropriate for simple landing sections.

## Zoomable Image (zoomable-image)

ImageZoom wraps the framework Image with zoom affordance and optional caption. Inside Lightbox, registered images open in a modal dialog gallery with image counter, horizontal snap scrolling, keyboard arrows, close button, caption, focus restoration and view-transition morph; outside Lightbox it delegates to react-medium-image-zoom. Reduced-motion preference skips view transitions.

**Flavor comparison:** Two primitive package variants share the gallery logic. Single-image default uses react-medium-image-zoom with rmiz options; Lightbox context switches to registered multi-image gallery. Custom children, zoomInProps, caption, and rmiz are exposed. Gallery collects only currently visible images and sorts by document order; no carousel arrows are rendered on narrow viewports, while swipe/snap remains.

**Source files and SHA-256:** packages/base-ui/src/components/image-zoom.tsx â€” f595e9f5704b547684e4b5e04e668eaa2e56f567d413303d7a0e8e0adc19d2c7; packages/base-ui/src/components/image-zoom.css â€” 612bdaa8da2a2ec268b7c97af3e27faaed424c19cb609474c4af273aecd35c5d; packages/radix-ui/src/components/image-zoom.tsx â€” f595e9f5704b547684e4b5e04e668eaa2e56f567d413303d7a0e8e0adc19d2c7; packages/radix-ui/src/components/image-zoom.css â€” 612bdaa8da2a2ec268b7c97af3e27faaed424c19cb609474c4af273aecd35c5d

**Flozio fit:** Useful in product documentation for detailed screenshots, diagrams or asset previews; captions and full-screen focus behavior are valuable for a real image gallery.

## Inline TOC (inline-toc)

A bordered collapsible table-of-contents card. It displays child label or translated fallback, chevron rotates on open, and nested anchor rows indent by heading depth. Items must be supplied from a Fumadocs TOC; links use each item URL.

**Flavor comparison:** Base UI and Radix use their respective Collapsible primitive with the same public items, open/defaultOpen/disabled props. It is useful inside MDX or DocsPage. It does not derive TOC headings on its own.

**Source files and SHA-256:** packages/base-ui/src/components/inline-toc.tsx â€” f809dd3abb36dd183dac6757ea8389664954195c2f96552c90e5a4ce8945cca1; packages/radix-ui/src/components/inline-toc.tsx â€” eafe7353181cf9333517cc4c7c8387cc4bd4bb1afdc16523c4ebccb2bc7ff73d

**Flozio fit:** Useful for long Flozio help articles or technical guides; avoid on short sales pages where the extra control adds noise.

## Steps (steps)

Two thin wrappers add `fd-steps` and `fd-step` classes around instructional content. Numbering, connector line and visual marker are supplied by Fumadocs CSS rather than runtime JS; the equivalent class utilities can be applied directly to containers/headings.

**Flavor comparison:** Base UI and Radix package versions are identical simple wrappers with no interactive state or props beyond children. Source also supports utility-only composition; in that flavor only class markup is needed.

**Source files and SHA-256:** packages/base-ui/src/components/steps.tsx â€” 4f6c7fdae64335ac3d911a3a9255ce9f317d4fe8a035c6f84f680284aedf4572; packages/radix-ui/src/components/steps.tsx â€” 4f6c7fdae64335ac3d911a3a9255ce9f317d4fe8a035c6f84f680284aedf4572

**Flozio fit:** A good structure for setup/onboarding instructions or a chronological Flozio workflow; numbered styling should be adapted to Flozio tokens.

## Tabs (tabs)

Compound tab system with horizontal scrollable list, active underline, MDX-friendly `items`+Tab mode, optional label, default index, shared-value group, session/local persistence, URL hash sync, deep-link-to-panel handling, and optional keep-mounted panels inherited from primitive. Click/keyboard switching uses Base UI or Radix Tabs primitive.

**Flavor comparison:** Both package flavors expose shared value/persist/updateAnchor and equivalent docs composition; Base UI uses `@base-ui/react/tabs`, Radix package uses Radix Tabs. When using `items`, missing Tab values are derived from child registration order; explicit stable values are safer when children can change. Whitespace value normalization lowercases and replaces only the first whitespace occurrence.

**Source files and SHA-256:** packages/base-ui/src/components/tabs.tsx â€” c7bdf76b85538be4046591fda4867542f0285732d113f059fb663cdc670802c5; packages/base-ui/src/components/ui/tabs.tsx â€” 1aab50dcea34abb248bb1eb86564306c2da17eadc3f25223a03877f3ab210fbc; packages/radix-ui/src/components/tabs.tsx â€” c9cf842daf30b98653cc5437a8801af483a9cc62a56b8b4d1dd3b26f0da7b7a5; packages/radix-ui/src/components/ui/tabs.tsx â€” 59f1d1d9ce82e612eab43aac15df3b96e0204ff11ba187e21bc2bf46a083b12c

**Flozio fit:** Useful for side-by-side plans, code languages, workflows or feature variants where comparison is real. Keep keyboard semantics and stable values; avoid tabs used only to hide important page content.

## Type Table (type-table)

Expandable API reference table: compact rows show prop name/required marker and type; each row expands into description, full type, default, parameter list and return value. Optional id adds a deep-link target that automatically opens that row on hash load; open updates the URL hash. Responsive container hides the type column below the configured breakpoint.

**Flavor comparison:** Base UI and Radix variants use their corresponding Collapsible primitive and maintain the same table content model. Optional row metadata disappears when undefined; deprecated props strike through. The display is intended for API docs and does not infer schema itself; AutoTypeTable is a separate generator that feeds it.

**Source files and SHA-256:** packages/base-ui/src/components/type-table.tsx â€” 9e790106ce90a04a56c2e4c2a33d05ebcff75938eb23bcc13d1afb93f99105b4; packages/radix-ui/src/components/type-table.tsx â€” 88bab763e961402eb41c17271dc16fae43740ef04afa66a9f49df0d8310d33e7

**Flozio fit:** Useful in a real Flozio SDK/API reference or technical configuration guide; not a customer-facing pricing table.


Direct source review cursor: 13/25 records reviewed. Next: Layout Links. Live verification: 0.


## Layout Links (layout-links)

Shared layout navigation model supports main, icon, button, menu and custom link rows, with menu/nav visibility, external links and active matching. `githubUrl` adds a default GitHub icon link. `useLinkItems` divides items into nav and menu groups and shared options feed nav title, theme switch, search trigger, language selector and custom slots.

**Flavor comparison:** Base UI and Radix exports provide parallel layout config APIs. Visual primitives differ by underlying package; links and route matching are shared concepts. Link types are data/config, not a rendered standalone nav bar.

**Source files and SHA-256:** packages/base-ui/src/layouts/shared/index.tsx â€” 81e70bddc13b7c224d9749e2c6d708cfa7701c4a8716b096ee059649eee1427b; packages/radix-ui/src/layouts/shared/index.tsx â€” 5697c1667895c3c29c3e8817c459122656be4f2e679d068562d31c1b4457fd7b

**Flozio fit:** Useful as a data model for a Flozio docs/product navigation with explicit nav-vs-menu grouping; adapt names, layout and link rules.

## Navbar (navbar)

Home layout navigation primitives: menu item, animated menu content panel with adaptive anchor width and directional slide/fade, trigger styled as a nav item, and link cards. Header supplies mobile navigation and shared theme/search controls. Source ties these components to Fumadocs link data and fixed theme tokens.

**Flavor comparison:** Base UI uses `@base-ui/react/navigation-menu`; Radix uses `@radix-ui/react-navigation-menu` and state selectors differ. Both implement the same menu/card idea. This is a set of composable menu parts, not a complete independent header; requires the matching HomeLayout context/styles.

**Source files and SHA-256:** packages/base-ui/src/layouts/home/navbar.tsx â€” 5653065f4bdff19d4d0e6f317894c950a2619d84c80e4c294497107255c0dee9; packages/radix-ui/src/layouts/home/navbar.tsx â€” 4a60bcb80a09295fbd935efc6a9852b0390e6ddfaca57421de2f98267a1ee867; packages/base-ui/src/layouts/home/slots/header.tsx â€” 7d66422ed9f9bc61fc3d2ac68999426b44c2ca911da101aac4f145dc86e73f22; packages/radix-ui/src/layouts/home/slots/header.tsx â€” d46aecbc1c52b6e0059625dab6a3ebcdb1577c359aaa7b774f0e324afff67596

**Flozio fit:** A strong reference for a docs/product mega-menu with grouped link cards. Extract only if Flozio needs this information architecture, and replace Fumadocs class tokens.

## Docs Layout (docs-layout)

Full documentation shell driven by a PageTree: configurable navbar, sidebar/tree, nested page navigation, section tabs, header/content containers, optional slots and optional AI chat. Source composes link items and page tree with sidebar provider and shared slots; AI chat mounts on first open and docks at wide widths/floats on smaller widths.

**Flavor comparison:** Base UI and Radix implementations offer equivalent docs hierarchy and layout slots, while sidebar/dialog primitives and data attributes differ. Tab positions/modes and sidebar props are configurable; default tabs derive from root folders. This is an application shell with many dependencies and CSS variables, not a drop-in landing-page section.

**Source files and SHA-256:** packages/base-ui/src/layouts/docs/index.tsx â€” d803c40e5b435aa1974dad8e62950b33bb1e6d41acf3989c4210f71f49586069; packages/base-ui/src/layouts/docs/client.tsx â€” cfdf8f6a0a3cb018c5cb9386598732654bd18630bd75484959be8e70097da44d; packages/radix-ui/src/layouts/docs/index.tsx â€” d803c40e5b435aa1974dad8e62950b33bb1e6d41acf3989c4210f71f49586069; packages/radix-ui/src/layouts/docs/client.tsx â€” 91c97c364a0f60af2865ccfb3a1838ae6d2399b18767af2b100e17bdd7bb8b93

**Flozio fit:** Useful as the structural reference for a Flozio help center or developer docs. Avoid importing the whole shell into the marketing homepage.

## Flux Layout (flux-layout)

Minimal docs shell built from shared navigation configuration, page-tree context, sidebar/provider and a compact content container. It exposes replaceable slots and nav/link controls while minimizing header/sidebar visual density; source still requires a docs PageTree.

**Flavor comparison:** Base UI and Radix have corresponding layout implementations and same broad slot model. Primitive menu/sidebar internals differ; visual minimalism is the flavor distinction from the fuller Docs shell, not a simpler standalone component.

**Source files and SHA-256:** packages/base-ui/src/layouts/flux/index.tsx â€” 679748b0d3593678333bc3b4db904ef6bf74de552acb308fbed5aaa529c19412; packages/radix-ui/src/layouts/flux/index.tsx â€” e9f3cfa0f68decc3b372e100ae3392c6df2a7a67bf607a4c20d07372f5706b64; packages/base-ui/src/layouts/flux/slots/container.tsx â€” ad6abb903f7a6744147928e793d7e0cd3fcdb95165e014b04558791a49e31fcf; packages/radix-ui/src/layouts/flux/slots/container.tsx â€” ad6abb903f7a6744147928e793d7e0cd3fcdb95165e014b04558791a49e31fcf

**Flozio fit:** Good reference for a focused technical knowledge base or support area. Its minimal treatment could inform Flozio documentation, not product marketing.

## Glass Layout (glass-layout)

Docs shell with floating/translucent header and sidebar over a grid that reserves main and side columns. It provides drawer behavior, tabs, shared nav, page-tree context, optional AI chat, and replaceable header/sidebar slots. The fixed main width and CSS custom properties organize left/right rails.

**Flavor comparison:** Base UI and Radix versions retain the same floating glass layout concept and replaceable slots while using their own drawer, focus and menu primitives. The docs page still has a dedicated content wrapper; glass styling is layout-specific.

**Source files and SHA-256:** packages/base-ui/src/layouts/glass/index.tsx â€” fdb7ff11be7772dc211865513eb5f8409c38e6f539102b04a03cdf5394918b61; packages/radix-ui/src/layouts/glass/index.tsx â€” 30c4001c53062cc202a3cca828d475cf79053f964dba1df2f4f24f827f62ecbf; packages/base-ui/src/layouts/glass/layout-tabs.tsx â€” 80b61116f38ed7b42228f67d40837f6d4c69d801188ebf4286f0f0c53be6c36e; packages/radix-ui/src/layouts/glass/layout-tabs.tsx â€” ff5a3abd3d2133dedce36133370c9c6b0ab3c652e32789501f364594297cf4ba

**Flozio fit:** Use as a visual reference for a documentation surface with contextual rails. Avoid translucency over complex Flozio product screens if it reduces readability.

## Home Layout (home-layout)

Shared non-doc page shell that composes a replaceable container and header/navigation, with links, title, search/theme slots and optional hover-to-open mobile navigation. Navigation can be disabled or custom-rendered. It forwards remaining props to the main container.

**Flavor comparison:** Base UI and Radix home shells share layout slots, route-aware links and menu design, but use matching primitive packages. This is the shared top-level layout for non-doc pages; NavbarMenu parts are separate exports.

**Source files and SHA-256:** packages/base-ui/src/layouts/home/index.tsx â€” 426652850b105e49e144e4474468edf33f190d6c91bb9974e27765866e35f00a; packages/base-ui/src/layouts/home/navbar.tsx â€” 5653065f4bdff19d4d0e6f317894c950a2619d84c80e4c294497107255c0dee9; packages/radix-ui/src/layouts/home/index.tsx â€” b2a9664c823ee9f22a5df88a4f51b312873f121d56fc2bd741d520ade9fda019; packages/radix-ui/src/layouts/home/navbar.tsx â€” 4a60bcb80a09295fbd935efc6a9852b0390e6ddfaca57421de2f98267a1ee867

**Flozio fit:** Could inform a Flozio documentation home or product subsite that shares docs navigation. Treat as a page shell rather than a copyable hero section.

## Notebook Layout (notebook-layout)

Compact docs shell variant with page-tree navigation, section tabs, shared layout options and replaceable header/sidebar/container/page slots. Source positions navigation in a tighter notebook-like treatment and includes responsive sidebar handling.

**Flavor comparison:** Base UI and Radix versions share the compact layout objective and configurable tabs/slots but differ in primitive internals. Compare with Docs (more conventional) and Spacious (more breathing room); all require the framework PageTree and package styles.

**Source files and SHA-256:** packages/base-ui/src/layouts/notebook/index.tsx â€” 27a7f7f56a189203881a6804ac4c2aebdcd51d419db07dfc2578919bb7549706; packages/base-ui/src/layouts/notebook/client.tsx â€” f1c46c5b93efd48c9215eb55993900090fd049fa017f504dba0ae9ed532c4ce1; packages/radix-ui/src/layouts/notebook/index.tsx â€” 3676aa71d37dd23f189041fa9f4738f0c3f97d27af17ea7b32f7caac69d396d6; packages/radix-ui/src/layouts/notebook/client.tsx â€” f1c46c5b93efd48c9215eb55993900090fd049fa017f504dba0ae9ed532c4ce1

**Flozio fit:** Useful reference for dense Flozio product documentation where readers need persistent navigation and high content density.

## Spacious Layout (spacious-layout)

Roomier docs shell with page tree, header, sidebar and dedicated page action slot; CSS grid gives more space to document content and action rail. It can add AI chat and customize shared slots/tabs.

**Flavor comparison:** Base UI and Radix flavors share page structure and spacious layout intent; primitive behavior differs. It complements Notebookâ€™s compact density and Docsâ€™ conventional shell. It is a page layout requiring Fumadocs tree, tokens and CSS variables.

**Source files and SHA-256:** packages/base-ui/src/layouts/spacious/index.tsx â€” a1906ddbe4d8e7ee7f8207eeb7809764bcccc007e299f6ee5e1f4e343f2bf040; packages/base-ui/src/layouts/spacious/slots/actions.tsx â€” e38af14682310e88d156c545a42e4aa069c9206077b8a4e7f12b5eaaf851bf72; packages/radix-ui/src/layouts/docs/index.tsx â€” d803c40e5b435aa1974dad8e62950b33bb1e6d41acf3989c4210f71f49586069

**Flozio fit:** Reference for long-form Flozio help and technical content where readable line lengths and side actions matter.

## Docs Page (docs-page)

Article-level wrapper for a docs page, not the overall layout. It composes a semantic article/container with optional breadcrumb, footer, inline TOC and TOC popover slots; `full` expands content to available space. TOC context coordinates current heading state with table-of-contents controls.

**Flavor comparison:** Base UI and Radix pages share semantic composition/options, with package-specific TOC popover and styling internals. The wrapper is intended under DocsLayout/related layout; individual slots can replace defaults or disable breadcrumb/footer/TOC.

**Source files and SHA-256:** packages/base-ui/src/layouts/docs/page/index.tsx â€” dec7ff89d8d997c3bcf498d3114c3058b056f63714977220a11029e2b2681a01; packages/base-ui/src/layouts/docs/page/slots/container.tsx â€” 8f5fc650409888bfc6fe593e2769b5ff5d67f05779b7ef8459a46364926c101e; packages/radix-ui/src/layouts/docs/page/index.tsx â€” dec7ff89d8d997c3bcf498d3114c3058b056f63714977220a11029e2b2681a01; packages/radix-ui/src/layouts/docs/page/slots/container.tsx â€” 8f5fc650409888bfc6fe593e2769b5ff5d67f05779b7ef8459a46364926c101e

**Flozio fit:** Useful as a source model for a structured Flozio guide article with breadcrumb, content and TOC. Avoid its docs-specific CSS variables outside a matching shell.

## Root Provider (root-provider)

Framework root context wrapper for direction, optional next-themes provider, i18n provider and lazy search provider. Theme defaults to system and supports light/dark hotkey (default d) with reduced interruption while typing/dialog open and a View Transition when supported. Search defaults enabled and defaults to Ctrl/Cmd+K; Next provider injects framework Link/Image overrides.

**Flavor comparison:** Base UI and Radix variants swap direction/dialog primitive providers and keep the same broad options. Framework-specific wrappers exist for Next/Astro/Vite adapters; Astro wrapper preserves theme across client route swaps. Theme and search can be disabled; custom SearchDialog and hotkey options are exposed.

**Source files and SHA-256:** packages/base-ui/src/provider/base.tsx â€” cac328e78653445c799d406b1353ca8fa96c4053ff85af9c01cf6cd29bf5ea3d; packages/base-ui/src/provider/next.tsx â€” 0f4956ee18a986a1eb8f225fb5ca127c3c8bfc18bc5d24deef0f71cc0c1e4318; packages/radix-ui/src/provider/base.tsx â€” f63141e004f3ee703e2c7ee6647019e51dba6e3d96eb7ec2d7cf10675191f4f8; packages/radix-ui/src/provider/next.tsx â€” 0f4956ee18a986a1eb8f225fb5ca127c3c8bfc18bc5d24deef0f71cc0c1e4318

**Flozio fit:** Only relevant if Flozio adopts Fumadocs UI in a separate developer/help site. It is infrastructure context, not a site visual element.

## Search UI (search-ui)

Search subsystem is provider + trigger + modal dialog + backend adapter. The shared dialog handles query input, highlighted results, active item, keyboard selection, tags, custom action rows and navigation; default adapter uses Fumadocs search endpoint (or a legacy static Orama client), with Algolia and Orama Cloud adapters also exported. Provider supplies Ctrl/Cmd+K, quick links, custom SearchDialog and options.

**Flavor comparison:** Backend flavors are fetch/default, legacy static, Algolia, Orama Cloud, or custom SearchDialog. The Base UI and Radix packages have parallel dialog implementations using different primitive packages. Search data/indexing is external to the view; API credentials, backend and locale must be supplied appropriately.

**Source files and SHA-256:** packages/base-ui/src/contexts/search.tsx â€” 8ebab681e4678b9b1a7e7d48bac9de28ab65c48d6a0f0da424830783a48222eb; packages/base-ui/src/components/dialog/search.tsx â€” e2fcd1e86b1d333375ece64244ce722b7530114c98b72b33c8b34a5ada9ce6ca; packages/base-ui/src/components/dialog/search-default.tsx â€” d42f880e2c29230e8e5bebeabce24a0e3cb0b75e4292ff74df75b6944e56e498; packages/base-ui/src/components/dialog/search-algolia.tsx â€” b52d4990a832d99ea40baae054ff24c2746f3b0b56734df2004c8ff940515344; packages/base-ui/src/components/dialog/search-orama.tsx â€” 96f82589248e73d98ed51b8452574ee6fdabbe15fa8509d51e13d0b57aff1929; packages/radix-ui/src/contexts/search.tsx â€” bd3609f1ecd69b85fa7ecf12081cde54c21aff02c385dd6fb368b3b5ead74424; packages/radix-ui/src/components/dialog/search.tsx â€” d4d25b24c74b068f9d06ec38f69e622521ce0182925b82d1a55b4e4aa90aaf7e; packages/radix-ui/src/components/dialog/search-default.tsx â€” 76f4901f888f8e6b4d190c3ef95ad4febcf91c6d5e8a7e60547f9e517b3384f9; packages/radix-ui/src/components/dialog/search-algolia.tsx â€” b52d4990a832d99ea40baae054ff24c2746f3b0b56734df2004c8ff940515344; packages/radix-ui/src/components/dialog/search-orama.tsx â€” 96f82589248e73d98ed51b8452574ee6fdabbe15fa8509d51e13d0b57aff1929

**Flozio fit:** A polished search dialog could serve Flozio docs/help with a large knowledge base. Not suitable without actual indexed Flozio content and a selected backend.

## Default MDX Components (default-mdx-components)

Default MDX renderer maps native tags to Fumadocs components: internal Link, responsive framework Image, scrollable table wrapper, anchor-copy headings, Cards/Card, Callout variants and CodeBlock/Pre with code tabs. Card can be a link or static tile; Callout supports info/warning/error/success/idea styles, optional icon/title; headings show copy-anchor control on hover when id exists.

**Flavor comparison:** Base UI and Radix versions expose equivalent default mapping and visual roles with different primitives. Server MDX helper adds createRelativeLink to resolve page-relative hrefs; client export intentionally throws for that server-only helper. Callout `warn` aliases warning; MDX defaults do not load Tabs unless consumer adds their tab components.

**Source files and SHA-256:** packages/base-ui/src/mdx.tsx â€” 9d007d5c9be846aa3851f27fe40b82db789677699eff4628fc50e1d72be82f3a; packages/base-ui/src/mdx.server.tsx â€” c7dbf0b03f603045d70d6b66eb8d25c29a2e9bb6958207d413a5e08ce3da24fa; packages/base-ui/src/components/card.tsx â€” e6c0025ab2a48b78a67c6ecb4a79614b5d9eea577642799b9a370383b73da49c; packages/base-ui/src/components/callout.tsx â€” 168e9423da26ec74d9e8b08ada5d6f328cddb992578af4ef780ff1537386f779; packages/base-ui/src/components/heading.tsx â€” fe779edabeafd67e6ebba7f91b82ab7b92db5b97f5c05ae7d53f4425bb2d4b2d; packages/base-ui/src/components/codeblock.tsx â€” 3ffc080964a50a4bb5cd64ef71cbaf30872c80a6919ccf1fdf1e888abeef4187; packages/radix-ui/src/mdx.tsx â€” 9d007d5c9be846aa3851f27fe40b82db789677699eff4628fc50e1d72be82f3a; packages/radix-ui/src/mdx.server.tsx â€” c7dbf0b03f603045d70d6b66eb8d25c29a2e9bb6958207d413a5e08ce3da24fa; packages/radix-ui/src/components/card.tsx â€” e6c0025ab2a48b78a67c6ecb4a79614b5d9eea577642799b9a370383b73da49c; packages/radix-ui/src/components/callout.tsx â€” 92a593b990240f9593a7dbd83322bac2ab7133979bbb11858e6f1088636f759c; packages/radix-ui/src/components/heading.tsx â€” fe779edabeafd67e6ebba7f91b82ab7b92db5b97f5c05ae7d53f4425bb2d4b2d; packages/radix-ui/src/components/codeblock.tsx â€” 8e2e756bafd90a96f163e8ee1e025158153801de489b91522e173f66e96e326b

**Flozio fit:** These are practical building blocks for Flozio developer/support content. Card and callout patterns may transfer selectively; retain heading anchors and meaningful callout semantics.


Direct source review complete: 25/25 documented UI records reviewed. Live verification: 0.
