# Airbnb visx source research

- Official entry: https://visx.airbnb.tech/
- Repository: https://github.com/airbnb/visx
- Pinned source: `v4.0.0`, commit `78839796081beb0370fc928cc922b21908bbabaf` (MIT)
- Status: source-goal complete: **179/179 public React component exports**, **46/46 official gallery examples**, and **18/18 scoped support APIs** reviewed from pinned source. All 39 package directories were inventoried. Searchable records include props/defaults, appearance, motion/interaction, dependencies/assets, limitations, variants, Flozio fit and tags.
- Live verification: 0. Visual and behavior statements are source inference from official source/examples and source-hosted assets, not live browser observations.
- Scope: exported React UI components and all official gallery examples are itemized. Demo, vendor, mock-data, and umbrella namespaces are separately classified. Relevant public hooks/helpers are reviewed separately; low-level scale/curve/event/math exports are utilities rather than visual components.
- Catalog: [`catalog.json`](catalog.json); direct analysis: [`source-reviews.md`](source-reviews.md).

**Standout:** `EditableAnnotation` composes a chart subject, label and connector with independently draggable subject/label handles. The official example snaps the subject to the nearest datum and flips the label offset to keep it in chart bounds. It is a useful interaction pattern for a future genuine chart editor, but needs keyboard-accessible editing and durable state before product use.
