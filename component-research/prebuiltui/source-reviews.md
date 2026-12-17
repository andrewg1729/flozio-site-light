# PrebuiltUI source review

Pinned repository: prebuiltui/prebuiltui at e6bf1133d86dd677eff542791be8574a6aae62d6. Its MIT-licensed tree contains two component directories and four source files. JSX implementations and HTML examples are hashed in catalog.json; README and license hashes are retained there. No npm manifest or shared component API exists in this checkout; examples are copy-paste Tailwind HTML/JSX.

## Source-reviewed repository items

- Glowing Button with Hover Effect: compact dark rounded control in a translucent frame. A blurred white circle rises slightly on hover; frame scales to 1.05 with 300ms transition. No props, action handler, focus styling, touch alternative, or reduced-motion support. HTML/JSX equivalent. Visual reference only, not a functioning action.
- Blog Card Component: three horizontal static article cards below centered heading/copy. Each has remote Unsplash image, title and category; cards lift slightly on hover. HTML/JSX equivalent. No responsive breakpoints, links, props or data model; titles duplicate, image alts empty, Poppins injected globally, images remote. Treat as a layout reference and rebuild responsively.

## Website inventory and license boundary

Current official site advertises 435+ components and lists categories with dynamic View Code/playground controls, but code snippets are absent from pinned repository and unavailable through the current retrieval tools. Direct workspace network retrieval failed. Exact site scope, variants, per-item free/paid boundary and unreviewed count remain unknown; no behavior is inferred for inaccessible items. The current site license states free snippets can be used in end products but forbids standalone source redistribution and use as core of competing component libraries/marketplaces. Only two MIT repository examples are source-reviewed. Live verification 0.
