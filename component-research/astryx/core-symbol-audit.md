# Astryx core symbol audit

Pinned source: `@astryxdesign/core` 0.7.5, commit `776dfd37e4de643cff05503b9eada1c31cbad7c9`.

The package has 107 top-level uppercase direct export modules. Each now has at least one matching source path represented in the catalog. A pinned barrel audit now finds 0 unmapped modules and 0 unclassified runtime symbols after explicit classification of 23 intentional aliases, contexts/providers and constants. The earlier conservative scan initially found 73 uppercase names without an exact catalog ID/name match; after excluding TypeScript type exports and names suffixed as props/options/context-value types, 36 runtime names remained for manual classification. Source records have since been added for Popover, Toast/Viewport, VisuallyHidden and Table parts. This triage count is not a count of missing UI components because most unmatched names resolve to aliases or support APIs.

## Source-reviewed gaps added

| API | Classification | Record |
| --- | --- | --- |
| `Popover` (also re-exported by `Layer`) | Anchored popover, bottom-sheet and adaptive surface with automatic or render-prop trigger wiring | `core:Popover` |
| `Toast` | Inverted notification card with type, duration, pause, swipe and dismissal variants | `core:Toast` |
| `ToastViewport` | App notification stack/announcement/modal-outlet provider | `core:ToastViewport` |
| `VisuallyHidden` | Accessibility utility for invisible names and live-region content | `core:VisuallyHidden` |
| Table compound parts | `Table`, `TableRow`, `TableCell`, `TableHeaderCell`, `TableHeader`, `TableBody`, `TableFooter`, `TableSelectionToolbar`, `TableContext` | Component records added for the root and public parts. Table is now source-reviewed for the stable API; arbitrary plugin cross-products are not claimed compatible. |

## Runtime symbols classified against source

| Family | Symbols | What needs checking |
| --- | --- | --- |
| Table visual family | `Table`, `TableRow`, `TableCell`, `TableHeaderCell`, `TableHeader`, `TableBody`, `TableFooter`, `TableSelectionToolbar` | Records exist for the root and public parts. The root is source-reviewed for the stable API; all 12 plugin implementations and authored stories are documented in `table-source-review.md`. |
| Breadcrumb aliases | `BreadcrumbMenuItem`, `BreadcrumbMenuDivider`, `BreadcrumbMenuGroup`, `BreadcrumbMenuCheckboxItem`, `BreadcrumbMenuRadioGroup`, `BreadcrumbMenuRadioItem`, `BreadcrumbMenuSubMenu` | Direct aliases of the matching DropdownMenu primitives, confirmed in the Breadcrumbs barrel and composed examples. Added to the `Breadcrumbs` record as an alias flavor; no second implementation or invented behavior. |
| Component contexts/providers | `AppShellMobileContext`, `DropdownMenuContext`, `FormLayoutContext`, `LayerDepthProvider`, `LayerContext`, `LayoutAreaContext`, `LayoutDividerContext`, `NavHeadingMenuContext`, `NavHeadingCloseContext`, `SizeProvider`, `TableContext`, `TopNavRenderContext` | Classified as shared state/layout infrastructure, not visual components. Their exact responsibilities and consumer families are recorded in the table below; source hashes are already present on the owning component/family records. |
| Shared implementation exports | `SYNC_TOKENIZE_THRESHOLD`, `TOKEN_TYPES`, `EDGE_COMP_ATTR`, `DEFAULT_MIN_COLUMN_WIDTH` | Classified as support constants: tokenizer async threshold; built-in syntax-token registry; passive `data-astryx-edge-comp` marker used by container-owned negative-margin styles; and Table's 120px fallback minimum for proportional columns. They are not visual items. |
| Export aliases | `Layer.Popover` and `Popover.Popover` | Same implementation; one catalog record covers both paths. |

Other uppercase names from the first scan are compile-time types and should not become visual-component records; their types/defaults belong on the component or support record they configure.

## Context/provider ownership

| Export | Source-grounded role | Owning catalog coverage |
| --- | --- | --- |
| `AppShellMobileContext` | Internal AppShell mobile breakpoint/drawer state, including generated drawer ID and open/close callbacks; `useAppShellMobile` is the consumer hook | `AppShell`, `MobileNav`, `MobileNavToggle` |
| `DropdownMenuContext` | Public compound-item contract for menu size/close and optional drill-in stack; hook returns null outside a menu | `DropdownMenu` family and `useDropdownMenuContext` |
| `FormLayoutContext` | Inherited direction and form-wide optionality default used by fields to arrange themselves and avoid redundant indicators | `FormLayout`, `FieldLabel` |
| `LayerContext` | `LayerProvider` configuration for app-declared viewport insets and Toast viewport settings; `useLayerContext` reports null without provider | `LayerProvider`, `useLayer`, `ToastViewport` |
| `LayerDepthProvider` | DOM-free depth boundary; increments React-tree nesting so portaled/same-commit layers dismiss in correct nesting order | Layer provider/dismissal records |
| `LayoutAreaContext` / `LayoutDividerContext` | Internal slot identity and inherited divider defaults that Layout parts use for semantics, spacing, and edge placement | `Layout` and its slot parts |
| `NavHeadingMenuContext` / `NavHeadingCloseContext` | Menu size and dismiss callback for NavHeadingMenu children; hook consumers are included in the context-hooks record | `NavHeadingMenu`, `NavHeadingMenuItem`, `NavMenuContextHooks` |
| `SizeProvider` | Generic inherited sm/md/lg default; explicit child size wins, then context, then component default | `SizeContext` plus size-consuming family records |
| `TableContext` | Density/divider/striping/hover values used by Table parts and plugin support | `core:TableContext`, `core:Table` |
| `TopNavRenderContext` | Internal `default`/`mobile-bar`/`drawer` render mode used when AppShell places TopNav in desktop, mobile bar and drawer locations | `TopNav` family and `AppShell` |

## Next cursor

The stable Table API is source-reviewed; its authored compositions and unsupported combinatorial assumptions are explicit in `table-source-review.md`. Contexts, aliases, and the four runtime constants from the manual 23-name triage are classified against owning records. General hooks, core theme/token, general utils, and all five Markdown support subpaths now have source-reviewed/owner-linked records. The stable Core denominator is reconciled at 170 visual/control components plus three nonvisual provider entries from the pinned CLI discovery source; all 173 map to catalog records. The CLI example cursor is closed at 669/669. Next: finish source-flavor and Storybook crosswalk by direct Core module, then reconcile nested support routes and any remaining package-specific example gaps. Source evidence remains distinct from runtime/browser verification.
