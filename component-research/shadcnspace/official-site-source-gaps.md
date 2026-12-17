# ShadcnSpace current official examples missing from pinned source

Checked 2026-10-28 against official category pages and pinned GitHub registry/source commit `cb1197f3d4cae3f544cfe3176ccb2dc33d77f1d1`.

These records are visible on current category pages and have no matching published item in the pinned `registry.json`. Official `origin/main` was fetched on 2026-10-28 and resolves to the same pinned revision, so these records are also absent from the current upstream registry. The page copy below identifies what the official example presents; it is **not a source-grounded behavior review**. No implementation behavior, props, accessibility, dependency, or Flozio fit is inferred. No Pro label was visible for these items on their category page, but item-level entitlement was not established by the pricing page.

The official current registry lists the recovered records. On 2026-10-28, 15 payloads previously missing from the pinned checkout were retrieved directly from their official `/r/<id>.json` endpoints and reviewed; details and hashes are in [recovered-current-free-reviews.md](recovered-current-free-reviews.md). One free record, `button-36`, returned HTTP 404 from the official payload endpoint and is absent from the pinned checkout. It remains source-unavailable; its title/description are not used to infer implementation behavior or fit.


## Other open crosswalks

- Input Group: current page lists four examples; 03 and 04 are explicitly Pro, and the two free examples (01 and 02) match pinned source. See the family audit in `catalog.json`.
- Navbar: the official block page lists 13 items (01 free and 02–13 Pro), matching the one pinned free block. The `/components` index separately advertises 17 Navbar entries; four are not accounted for by that page or pinned registry.
- Card current IDs 16, 18–21, 23–24 match pinned Card source by title after the page's ID shift; Card 14 and 22 are explicitly Pro. The detailed mapping is stored in `catalog.json`.
- Categories not yet checked at individual-item level remain unresolved even where public totals happen to match a pinned count. Do not treat numerical equality as proof of exact free-set mapping.
- Per-item Base UI/Radix flavor mapping remains open. Pinned shared controls use Base UI; shared form and code-dialog modules also import `radix-ui`. This does not prove that every component has two published implementations.

| `animated-beam-05` — name only known from changelog | The Oct 20 changelog lists Animated Beam 01–05. The current Animated Beam category page lists only 01–04. | The category page says the collection is free and open source; item 05 is not shown there. | Missing from current category page and pinned registry; direct registry endpoint was inaccessible through the available web tool. Treat as an inventory discrepancy, not a reviewed component. |
- The Oct 20 changelog lists `animated-beam-05`, while the current category page and pinned registry contain only 01–04. This is an inventory discrepancy; no behavior or variant details are inferred.

## Navbar index entries not available from the pinned source

The current `/components` index advertises Navbar 17. The official Navbar block page contains 13 entries: 01 is Free and 02–13 carry Pro labels. The Oct 20 changelog lists the four additional examples, `navbar-14` through `navbar-17`; their official `/preview/navbar-14` through `/preview/navbar-17` URLs returned cache-miss through the available web tool. No source for them is in pinned registry commit `cb1197f3d4cae3f544cfe3176ccb2dc33d77f1d1`. Their access tier and implementation remain unknown; no behavior is inferred.

## Remaining current source gaps

The current official registry contains 561 free records. Direct source review is complete for 542. Eighteen records remain partial because source files for shared implementations are missing: nine Attachment examples depend on the Attachment core, eight Bubble examples depend on the Bubble core, and Waitlist 01 imports `src/components/shadcn-space/blocks/waitlist-01/animated-gradient-background.tsx`, which is absent from the official registry payload and pinned checkout. Their dependency behavior cannot be fully reviewed without those files.

The sole fully unavailable current free payload is `button-36`: `https://shadcnspace.com/r/button-36.json` returned HTTP 404 on 2026-10-28; it is also absent from pinned commit `cb1197f3d4cae3f544cfe3176ccb2dc33d77f1d1`. Its source status and evidence are recorded in `catalog.json`; no behavior is inferred from the listing text.

Historical pinned-source completion is 504/504, and live verification remains 0. These gaps keep the current free scope incomplete for the user?s source-review goals.
