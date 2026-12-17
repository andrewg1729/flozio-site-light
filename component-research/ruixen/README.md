# Ruixen UI source research

This is the evidence manifest for the Ruixen UI review. Follow the source-first process in `COMPONENT_REVIEW_PROCESS.md`; do not send source or analysis to Mercury or another model provider unless the user explicitly asks. Do not add lengthy browser checks. Assume the library's polished components render and work on mobile, and label all behavior/appearance claims as source-derived unless they were actually observed.

## Pinned source

- Official site: https://ruixen.com/
- Official repository: https://github.com/ruixenui/ruixen.com
- Public registry: https://ruixen.com/registry.json
- Isolated checkout: `.component-lab-cache/ruixen-source/` (gitignored; never copy vendor source into tracked Flozio files)
- Source license: MIT (`LICENSE.md` in the pinned checkout)
- Free scope: public `registry:ui` records and the public `registry:block` records. Pro-only catalog items are out of scope. Registry examples are attached to the component they demonstrate, not counted as separate components.
- Registry flavors: Radix + Tailwind 4, Radix + Tailwind 3, Base UI + Tailwind 4, Base UI + Tailwind 3. Compare behavior-bearing source and generated files in each; do not infer parity solely from matching component names.

`catalog.json` pins the source revision, source and example hashes, public docs routes, package dependencies, and per-flavor registry artifact hashes. Its counts are the machine-readable registry count, not Ruixen's marketing claim or the count of category landing pages. Each item remains pending until its source, example, props, behavior, fit, tags, and every published flavor have direct review notes.

## Review status

Source-goal complete against the pinned public MIT registry: 212/212 UI records and all 848/848 UI flavor artifacts have direct source reviews; 2/2 public blocks have direct source reviews. The blocks each have one published implementation rather than the four generated UI flavors. The manifest includes 211 attached examples. The four-flavor comparison confirms seven Tailwind 3 source transforms and 17 injected Base UI wrapper/support files across 44 items; their behavior and per-item mappings are detailed in [`flavor-wrapper-audit.md`](flavor-wrapper-audit.md). No item is live-verified; appearance and behavior claims are source-derived unless explicitly labeled otherwise. See [`source-reviews.md`](source-reviews.md) for per-item notes and flavor comparisons. Paid-only items are out of scope; the source record is the pinned registry snapshot.

## Standout

`Halo Reel` (`halo-reel`) is a motion-led image gallery: cards orbit an ellipse, changing scale and stacking order with depth; it auto-advances, pauses on hover/drag, supports pointer drag and arrow keys, and disables autoplay under reduced motion. The source-backed Flozio fit is a selected-work or product-gallery section with a real, varied image set; avoid it for screenshots people need to read because autoplay, cropping and repeated slides compete with inspection.


























