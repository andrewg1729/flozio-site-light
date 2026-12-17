# Hirael source research

**Status: source-goal complete for the pinned public registry.** Official registry and showcase: [hirael.com](https://hirael.com/); public repository is MIT. Pinned checkout: `.component-lab-cache/hirael-source/` at `306000d7b017d766615beb85edbabd9adf146126`.

- [Catalog, hashes, flavors and exact cursor](catalog.json)
- [Direct source reviews](source-reviews.md)
- Repository metadata: `registry/hirael/registry-meta.ts`

The pinned source declares 305 registry entries: 101 standalone components, 184 blocks, 13 templates, and 7 hooks/utilities, plus three distribution-only records. All records and all 111 official demo slugs were directly reviewed; every published Base/Radix component and example flavor was compared. The repository is MIT and does not mark an item-level paid boundary. Scope is the public source registry at this revision. No runtime/browser checks were performed; catalog records remain `liveVerified: false`.

**Standout:** The source-grounded `upload-queue` combines bounded concurrent transport slots, per-file and aggregate progress, cancellation, retry and clear-finished controls. Its `upload(file, {signal, onProgress})` is a transport contract, not an uploader: Flozio would still need signed storage, server-side validation and safe error handling.

**Cursor:** Complete for the pinned revision. See `source-reviews.md` for item-by-item descriptions and `catalog.json` for source hashes, dependencies, flavor coverage, fit, tags and exact evidence status.



























