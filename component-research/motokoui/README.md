# Motoko UI

- Official site: https://www.motokoui.com/
- Public source repository: https://github.com/motoko-ui/motokoui
- Pinned revision: `be95b4e59d600c0052751f41b92a359127663fb9`
- License: MIT (`LICENSE` in the pinned repository).
- Status: **source-goal complete** for all 18 public free registry UI items.
- Reviewed: 18/18 implementation files, 18/18 exact generated registry payloads, 18/18 published demos, and all 13 individual component docs pages that exist. Five components have no dedicated MDX page; their implementation, registry payload, and demo were reviewed directly.
- Live verification: 0. Appearance and movement are source-inferred; no browser observation is claimed.
- Scope notes: these are React/Tailwind shadcn copy-source registry items. They are not an independently versioned packaged library. Shared `utils` is a registry dependency, not an additional UI component.

Read [source-reviews.md](source-reviews.md) for the deep component-by-component assessment. [catalog.json](catalog.json) is the searchable manifest with props/defaults, dependency lists, variants, Flozio fit, tags, explicit limitations, per-item cursor, and SHA-256/byte counts for evidence files.

**Standout:** Letter Morph fuses whole words through an SVG alpha-threshold filter, cycling through the supplied labels with a gooey crossfade. It could add a restrained changing descriptor to a short Flozio hero headline; its continuous loop and live announcements make it unsuitable for important instructions or data labels.
