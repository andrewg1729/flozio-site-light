# 8bit CNLibs research

## Scope and source status

The official site describes an 8-bit-styled shadcn UI library with components copied or installed through the shadcn CLI. Its official installation guide says each item uses `https://8bit.cnlibs.com/r/{name}.json` and each component docs page has a Manual tab containing source. The public monorepo is `ekmas/cnlibs`, whose README identifies `apps/8bit` as one of its distinct libraries and reports an MIT repository license.

The site links a distinct monorepo from `8bitcn` (`TheOrcDev/8bitcn-ui`). Similar visual direction does not establish identical source, inventory, or behavior; no 8bitcn research was reused.

The official GitHub `registry.json` is accessible and exposes 57 current registry item names, source paths, and dependency metadata. This establishes the official inventory denominator, but the file contains registry metadata rather than component implementation code. Attempts to retrieve the linked GitHub source blobs and official `r/*.json` payloads failed in this environment. The 21st directory's 40 names are discovery-only and do not replace the official 57-item list. No individual component implementation has been source-reviewed and no component behavior is asserted. The mutable `main` branch was not pinned, so this is a current inventory snapshot rather than a reproducible source revision.

## Resume cursor

Obtain a pinned checkout of `ekmas/cnlibs` or retrieve all 57 official registry payloads and component Manual sources; establish the 8bit app's license and free boundary; reconcile variants; then review each free implementation and its behavior-bearing dependencies/styles. Current official registry inventory: 57; source-reviewed: 0; live-verified: 0.
