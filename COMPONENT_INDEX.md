# Component index

`component-index.jsonl` is the generated cross-library search index. The authoritative analysis remains in each `component-research/<library>/catalog.json` and its linked review files; do not hand-edit the generated index.

## Refresh and search

From the repository root:

```sh
node scripts/build-component-index.mjs
node scripts/search-component-index.mjs security --limit 5
```

Search defaults to records explicitly marked source-reviewed and omits explicit `reject` fits and paid/unavailable entries. Add `--all` to include them. Narrow results with `--fit candidate`, `--kind block`, or `--library <slug>`. Use `--json` for structured output. Search uses lexical matching and ranks exact names/tags and fit notes higher; it is a shortlist, not an automatic design decision. Open each linked research note and judge the content, visual role, limitations, and fit for the actual page before choosing.

## Recommendation answers in chat

When asked for component recommendations for a page or section, search this index, open the local source-review notes for the strongest matches, and return a short ranked shortlist. Every recommendation must include:

- Component name and library.
- A specific reason it fits the requested page and a relevant limitation or adaptation note.
- A clickable direct official component/docs/preview link when the catalog has one. If it only has a library homepage, label it clearly as the library site; do not present it as a direct component link.
- A clickable official source/repository link when available, and a local link to the component's detailed research notes.

Do not return bare names or claim the lexical ranking is a quality judgment. If the component-specific page link is missing from the index, inspect the catalog or review notes for it; if none is recorded, provide the official library link and say the direct link is unavailable.

`component-index-summary.json` reports per-library index coverage and generation counts. These are **record counts**, not unique component counts: the catalogs include components, blocks, examples, primitives, support APIs, and some overlapping inventory views. The reviewed/live counters only count item records with an explicit per-record flag; library-level counts are not copied onto every item. Do not use these totals as a component count.

## Indexed fields

Each JSONL row carries the library and source revision/license, item name/type/category, existing tags, explicit source-review and live-verification state, appearance and behavior notes, Flozio fit, limitations, dependencies, props, variants, direct component URL when present, up to five source-file references, and a local review link. Fields absent from a source catalog remain empty or `unspecified`; the generator does not infer component behavior or promote a library-level completion status to every item.

The builder merges duplicate rows with the same normalized library/item/type key and retains the contributing catalog collection names. Review inconsistent tags and inventory IDs in the underlying library catalog rather than patching the generated file.
