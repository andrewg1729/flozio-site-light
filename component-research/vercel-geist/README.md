# Vercel Geist research

**Status:** source-goal blocked at the official component implementation boundary. The current official documentation lists 76 components, but Vercel staff explicitly says the Geist components are not open-source packages and are intended for Vercel-owned UIs. There is no official source repository, package license, or supported installation route for these component implementations in the reviewed sources. Do not infer implementation behavior from the demos or treat a similarly named third-party library as equivalent.

## Scope and evidence

- Official entry: <https://vercel.com/geist/introduction>
- Official component inventory: 76 entries; see `catalog.json`.
- Direct implementation source reviewed: 0/76.
- Official documentation pages inspected in detail: Button, Address Input, Context Card, and Progress; the docs describe examples and intended use, not implementation source.
- Live behavior verification: 0. Reading public docs is not a live interaction check.
- License/source: no public license or official component source repo was established. Geist fonts are a separate resource and do not make the component implementations open source.
- `geist-org/geist-ui` is a separate, archived library; it is not the source of the current `vercel.com/geist` pages and is not substituted.

## Cursor

Source review cannot begin for the official components without a public official implementation source and license. The 76 names are preserved as an official documentation inventory only. 72 entries are manifest-only; four pages have documentation-level notes in `source-reviews.md`. No component is marked source-reviewed. Resume if Vercel publishes source or provides an accessible package/license.

## Standout documentation pattern

The official Context Card guidance describes a floating entity preview that opens on hover or keyboard focus, has a roughly 150 ms entry delay, closes on cursor exit/blur, and supports Escape returning focus to its trigger. The page frames it for compact metadata attached to a user, deployment, project, or API key; it distinguishes a one-line tooltip from a full drawer/detail page. This is a documentation-level fit for compact deployment or integration previews in Flozio. Implementation behavior remains unverified because source is unavailable.
