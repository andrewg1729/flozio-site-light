# LNDev Square research

- Official entry: https://square.lndevui.com/
- Official source repository: https://github.com/ln-dev7/square-ui
- Pinned revision: `8985cb634cc10d57988a187441ae9c971ed890ed` (2026-09-16; `update plausible again`)
- License: custom LNDev UI license in the source repository. A valid copy is required for use; redistribution of components/templates or derivatives as standalone resources is prohibited. No source code is copied into tracked Flozio files.
- Inventory: repository README declares 20 free template families, each with Radix and Base UI variants (40 free flavor records), plus 20 Pro families. Current official homepage counters conflict with the repository inventory: it reports 19 premium and 0 free while visibly listing 31 cards. See `catalog.json` for the exact discrepancy and source links.
- Status: source-goal complete: all 40/40 free flavor records across 20 families have direct source reviews and flavor comparisons; 20 Pro records are metadata-only/paid; live verification 0.
- Exact cursor in README inventory order: all free source items complete (0-based nextIndex 40). Browser/live verification remains 0 and is separate from source-goal completion.
- Standout: Calendar implements a seven-column, 24-hour week grid with event cards positioned by local time, synchronized vertical scrolling and a current-time line updated each minute. The mock events repeat by weekday rather than honoring their calendar dates, so the interaction model is useful for a real scheduling workflow but the fixtures are not.
See [`catalog.json`](catalog.json) for machine-readable records and [`source-reviews.md`](source-reviews.md) for direct source analysis. Source review does not imply live runtime verification.
