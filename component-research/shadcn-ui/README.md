# shadcn/ui source research

**Status:** source-goal complete for the pinned scope. The inventory has 477 unique registry records: 65 UI components, 312 examples, 30 blocks and 70 chart examples. All 477 have direct source notes, including the recovered four-base implementations for nine blocks and the three-base preview gallery. All eight published visual style sheets were compared at rule level. Catalog records hold per-file hashes; detailed findings are in `source-reviews.md` and `visual-style-comparison.md`. Live verification: 0.

- Official site: https://ui.shadcn.com/
- Repository: https://github.com/shadcn-ui/ui
- License: MIT, pinned repository revision `96da9cc7f1aa10580a3741664e2a77c721206c00`.
- Isolated ignored checkout: `.component-lab-cache/shadcn-ui-source/`.
- `catalog.json` records unique registry names, categories, manifest hashes, per-file source hashes, and flavor membership.

## Scope and variation

The current v4 source has four implementation bases (`new-york-v4` legacy, Radix, Base UI, and React Aria) and eight visual styles: Vega, Nova, Maia, Lyra, Mira, Luma, Sera, and Rhea. Per-basis registry counts differ, so comparisons follow actual item membership. The eight generated CSS outputs were recovered in the isolated checkout and compared; see `visual-style-comparison.md` and `scope.visualStyleSources` in `catalog.json` for evidence and hashes.

All 477 unique source records (1,413 file hashes) are source-reviewed. All eight visual styles are source-compared at their generated CSS rule layer. Live browser verification is 0 and tracked separately; it is not required for the user's source-goal completion.

## Cursor

All source-goal work for this pinned inventory is complete; `catalog.json` cursor is at index 477 and `status` is `source-complete`. No live browser audit was performed or required by current user methodology.

































































