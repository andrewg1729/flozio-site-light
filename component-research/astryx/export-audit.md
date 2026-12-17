# Astryx public export reconciliation

Pinned manifest: Astryx v0.7.5, commit `776dfd37e4de643cff05503b9eada1c31cbad7c9`.

## Stable Core component denominator

The pinned CLI discovery implementation scans documented component source files, honors hidden docs/components, groups entries from docs metadata, and merges family-member docs. A source-derived reproduction yields **173 CLI-listed Core entries**. All 173 map to catalog records; 170 are visual/control components and three are nonvisual providers (`InternationalizationProvider`, `MediaTheme`, `Theme`), mapped to the shared i18n/theme support records. Core is MIT at this revision, so this list has no paid tier. The per-entry group, catalog mapping and source-algorithm hashes are in [published-component-inventory.json](published-component-inventory.json). This was derived from pinned source, not a live CLI invocation.

## Core package

`packages/core/package.json` publishes 162 export keys. Of these, 155 have source conditions. Filtering to direct top-level uppercase API subpaths yields 107 public modules; all 107 map to source files in the catalog. Source-path mapping is complete at the module level, but symbol-level reconciliation, examples, flavors, theme targets, and paid/unreleased tiers still need comparison.

Direct module export coverage:

| Export | Source path | Scope |
| --- | --- | --- |
| `./BaseProps` | `packages/core/src/BaseProps.ts` | Reviewed: selected React DOM prop allowlist with StyleX/data-* additions |
| `./InteractiveRoleContext` | `packages/core/src/InteractiveRoleContext/index.ts` | Reviewed: role override context and central resolver contract |
| `./Overlay` | `packages/core/src/Overlay/index.ts` | Reviewed above: overlay and hook APIs; OverlayRegion is not exported in this pin |
| `./Popover` | `packages/core/src/Popover/index.ts` | `Popover` record added; aliased by Layer. Covers anchored/bottom-sheet/adaptive and trigger modes |
| `./Table` | `packages/core/src/Table/index.ts` | Table root/compound parts and all 12 plugin implementation/story flavors are source-reviewed; arbitrary plugin cross-products are not guaranteed, with published compositions documented |
| `./Thumbnail` | `packages/core/src/Thumbnail/index.ts` | Reviewed: image, upload, remove and disabled variants |
| `./Toast` | `packages/core/src/Toast/index.ts` | `Toast`/`ToastViewport` records added; review hook/API collision and export crosswalk remains |
| `./ToggleButton` | `packages/core/src/ToggleButton/index.ts` | Reviewed: toggle and controlled single/multiple group APIs |
| `./Tokenizer` | `packages/core/src/Tokenizer/index.ts` | Reviewed: multi-select chips/search/overflow; experimental sheet excluded from stable flavors |
| `./Toolbar` | `packages/core/src/Toolbar/index.ts` | Reviewed: slots, size cascade, edge compensation and roving keyboard behavior |
| `./VisuallyHidden` | `packages/core/src/VisuallyHidden/index.ts` | Supporting accessibility utility now source-reviewed |

All 107 direct module exports have at least one matching pinned source path in the current source-reviewed component catalog. The remaining core audit is symbol-level: a package subpath can export multiple components, hooks, helpers and types, and a source file can serve several catalog records. The previously uncovered modules (BaseProps, InteractiveRoleContext, Overlay, Thumbnail, ToggleButton, Tokenizer and Toolbar) are now mapped and reviewed.

The 48 remaining source subpaths are classified below. None is a new standalone visual component, but public support APIs and Markdown extension surfaces still need function-level fit/usage notes; style files, locale payloads, and language payloads do not each count as UI components.

| Kind | Export paths | Classification |
| --- | --- | --- |
| Theme tokens and syntax support (4) | `theme/tokens`, `theme/tokens.stylex`, `theme/dataTokens.stylex`, `theme/syntax` | Public design-token/theme and code-syntax support APIs; record as shared infrastructure, not individual visuals. |
| Component style modules (16) | `DateInput/tokens.stylex`, `Icon/IconSize.stylex`, `Indicator/indicator.markers.stylex`, `Layer/layerAnimations.stylex`, `Layer/layerTextReset.stylex`, `Layer/layerViewportInset.stylex`, `Layout/container.stylex`, `Layout/edgeCompensation.stylex`, `Layout/padding.stylex`, `NavItem/navItemStyles.stylex`, `Selector/selectorPresentation.stylex`, `Stack/stack.stylex`, `Stack/stackItem.stylex`, `Text/text.stylex`, `utils/focusOutline.stylex`, `utils/interactionOverlay.stylex` | Source-exported StyleX implementation/style modules. Not standalone components, but verify intentional public-consumer contract against source/docs before marking excluded. |
| General support entrypoints (5) | `hooks`, `i18n`, `theme`, `utils`, `naming` | `i18n`, `naming`, and all 54 `hooks` export groups have source-reviewed/owner-linked records; standalone hook details are in `source-reviews.md`. core `theme` provider/token APIs are source-reviewed in `source-reviews.md`; eight theme packages remain for flavor comparison. General `utils` now have a source-reviewed support record; the general utility export barrel is reconciled. |
| Markdown extension APIs (5) | `Markdown/plugins`, `Markdown/plugin-renderer`, `Markdown/parser`, `Markdown/utils`, `Markdown/remark` | Public authoring/rendering/parser/remark extension surfaces; source-reviewed in `support:markdown-api` with full source/example/limit analysis, not standalone visuals. |
| Component-specific helper APIs (6) | `Calendar/utils`, `PowerSearch/utils`, `Resizable/utils`, `Selector/utils`, `Table/utils`, `Typeahead/utils` | All six barrels and their behavior-bearing implementations have been checked and attached to their owning family records: PlainDate date aliases; PowerSearch filter-value formatting; Resizable percent/pixel sizing; Selector option normalization/flattening; Table width helpers; Typeahead static substring source. |
| Syntax language payloads (9) | `CodeBlock/languages/dockerfile`, `CodeBlock/languages/graphql`, `CodeBlock/languages/java`, `CodeBlock/languages/lua`, `CodeBlock/languages/objective-c`, `CodeBlock/languages/powershell`, `CodeBlock/languages/ruby`, `CodeBlock/languages/thrift`, `CodeBlock/languages/toml` | Individual grammar/language registration payloads. These extend CodeBlock language support; not visual components. |
| Locale glob (1) | `locales/*.generated.js` | Generated translation-data modules. Locale content is data support; actual shipped locale set and coverage should be cross-checked with i18n inventory. |
| Internal hooks (2) | `internal/touch`, `internal/tokenizer-presentation` | Explicitly named internal policy/helpers. Exclude from user-facing inventory; inspect only where component behavior depends on them. |

The grouped counts are audited against the actual export list: theme 4 + styles 16 + general support 5 + Markdown 5 + component helpers 6 + language payloads 9 + locale glob 1 + internal 2 = 48.

## Other packages and themes

| Package | Manifest state at pin | Completion status |
| --- | --- | --- |
| `@astryxdesign/core` | Stable `0.7.5`, MIT | Component export reconciliation in progress |
| `@astryxdesign/charts` | `0.1.9`, private/canary-only, MIT; config-model charts with D3 and 12 mark factories | Chart root, all 12 factories, five chrome APIs, theme colors, formatters, scale helpers and context hook now have source-reviewed records with pinned source/example hashes; continue remaining public symbol and authored example crosswalk |
| `@astryxdesign/lab` | `0.1.9`, private/canary-only, MIT; docs call components experimental and not production-hardened | Export families enumerated; per-family sources/examples remain; separate from stable free denominator |
| `@astryxdesign/native` | `0.1.0`, private/canary-only, MIT; 16 native additions targeting iOS, Android, macOS and Windows | Generation contract/list inspected; compare platform-specific generated output; not a web flavor |
| `@astryxdesign/richtext` | Stable `0.7.5`, MIT; editor/view and Markdown serializers/extensions; Lexical peers optional | RichTextEditor/RichTextView have source records with Storybook/source hashes; toolbar, autolink, serializer/extension helpers and Markdown plugin variants remain |
| `@astryxdesign/vega` | `0.1.3`, private/canary-only, MIT; Vega/Vega-Lite adapter | Rendering lifecycle, schema branches, README and all located Storybook examples are source-reviewed and hash-pinned; package has no CLI component template; separate from config-model charts |
| `@astryxdesign/themes` | Eight packages: butter, chocolate, gothic, matcha, neutral, probe, stone and y2k | Full inventory enumerated; compare token coverage, typography/motion adaptations, component overrides, icons/fonts and dependencies |

Build and CLI packages are tooling and do not count as UI component sets, though their published examples/templates remain evidence for component usage.

## Official package docs reconciliation

The pinned package trees contain 286 `.doc.mjs` modules under core, charts, lab, richtext, and Vega. All 286 now have an exact catalog-owner link and pinned file hash; the 56 previously unlinked modules were added to [package-docs-crosswalk.md](package-docs-crosswalk.md). That crosswalk records whether a doc is hidden from the overview and its example/prop-group counts. The 15 public Table hooks are linked to the Table family record and their contracts are compared against the implementations and published Table stories in [table-source-review.md](table-source-review.md). The remaining open work is the support-hook docs' completeness comparison against the 54-group export inventory and explicit module-level example/flavor closure where existing family reviews do not already provide it. Two CLI docs modules (`field-reference` and `icon-set-files`) could not be imported by the inventory script because the checkout lacks the CLI's `jiti` dependency; their source files remain readable and must be reconciled from source rather than treating import failure as unavailable source.

## CLI component example inventory

The pinned CLI component template directory contains 669 `.doc.mjs` example descriptors and 669 paired TS/TSX implementations across 166 family directories. The exact source/hash/owner manifest is [cli-example-manifest.json](cli-example-manifest.json). Before the explicit example audit, 268 pairs had both files linked from catalog records, 160 had only one side linked, and 241 had neither linked; hash linkage is not treated as proof of a deep flavor comparison. The manifest currently records 669/669 explicitly source-audited examples, with no pending example cursor. All 669 pairs now have explicit source notes and paired pinned hashes in the manifest. This closes the CLI-pair review pass; it does not by itself prove the stable free component denominator or all module-level flavor coverage, which remain in the next crosswalk.

## Next source work

1. Finish the source-flavor and authored Storybook crosswalk by direct module; the 669/669 CLI pair pass and stable 170-component denominator are complete.
2. Reconcile nested style/language/locale routes and document stable versus canary/native support boundaries.
3. Audit any remaining package-specific source/example gaps; keep stable web, canary, native-only and experimental surfaces distinct.

All counts above come from the pinned package manifests and current catalog files. Hook API mapping is complete at 54/54 export groups; all five Markdown support subpaths have source-reviewed records. No browser render or theme preview was performed.




