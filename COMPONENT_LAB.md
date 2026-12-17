# Component Lab

The lab catalogs components to support Flozio's component research. The default
method is direct, pinned-source analysis in Codex: understand the structure,
appearance, motion, triggers, props, assets, dependencies, flavor differences,
limits, and likely Flozio use from code and official examples. Use official
screenshots/video or existing captures as visual evidence when available. Do not
use Mercury or another external model for analysis unless the user explicitly
asks, and do not run lengthy browser verification by default. Keep source
inference distinct from live observations.

Magic UI's docs app can still be run locally when a targeted preview is useful;
browser interaction is optional for the user's source-first completion goal.

On a fresh checkout, run `npm run setup:component-lab` once. This clones the
official Magic UI repository into the ignored `.magicui-source/` directory and
installs the docs app's dependencies. Then run `npm run dev`; it starts Flozio
on port 38471 and Magic UI docs on port 38472. Open
`http://localhost:38471/component-lab.html`.

The docs app is a local research dependency. Its examples are third-party
content and do not represent Flozio's product or shipped features. Read
[`COMPONENT_REVIEW_PROCESS.md`](COMPONENT_REVIEW_PROCESS.md) for the source-first
workflow and per-library statuses. A local preview can answer a specific source
question but is not required for every item. Check each library's license
before storing or committing source; Aceternity source stays in an ignored
local workspace. After setup, run
`npm run prepare:aceternity-preview -- tracing-beam` to create the isolated
Aceternity app and import the first native preview. Then restart `npm run dev`;
the preview runs at `http://localhost:38473` and shows the imported implementation
source in a collapsible panel. The app reuses installed research dependencies
through an ignored local link, so it does not change Flozio's homepage package.
The generator is the starter for per-item previews, not evidence that all
Aceternity entries have been reviewed.
