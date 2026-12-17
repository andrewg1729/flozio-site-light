# BG.Ibelick / Background Snippets

- Official site: https://bg.ibelick.com/
- Public source repository: https://github.com/ibelick/background-snippets
- Review date: 2026-11-01. Pinned official repository commit `e4dbb135364867f9cb5b3f3bd4a98a493f49cf5f`; reviewed `app/components/background.tsx`, `app/components/playground.tsx`, `app/page.tsx`, and supporting metadata/styles.
- Inventory: 22 background snippet records in the current source export. The repository README says 20, so it is stale relative to its 22 exported options and 22 visible preview controls.
- Direct findings: all 22 source options were inspected. They are static CSS/Tailwind background layers; none implements its own animation, input, state, or reduced-motion branch. The site-level card wrapper handles preview selection and HTML copying.
- Status: source-goal complete for 22/22 static snippets. Source revision and SHA-256 hashes are pinned in the manifest; official gallery usage and each CSS composition are reviewed. The repository has no `LICENSE` file or package license declaration, so reuse permission remains unresolved. Treat the catalog as research and do not copy the source into Flozio until licensing is clarified.
- Live verification: 0. Appearance and behavior notes are inferred from source.
- Standout: Light Grid Gradient 2 overlays a soft cyan radial glow near the top of a large-spaced neutral grid; it can add restrained depth behind a product preview when contrast and content readability stay clear.
- Dependencies: snippet markup uses React and Tailwind utilities; the gallery also uses Next.js, Lucide React, Sonner, and its local button component.
- Detailed records: [source reviews](source-reviews.md); [manifest](catalog.json).
