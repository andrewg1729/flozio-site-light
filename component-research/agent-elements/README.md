# Agent Elements research

**Status:** source-goal complete for the pinned public free registry. 25/25 registry items directly reviewed; per-item notes record appearance, interaction/state triggers, props/dependencies, limits, Flozio fit, and searchable tags. Live verification: 0.

- Official site/docs: https://agent-elements.21st.dev/
- Repository: https://github.com/21st-dev/agent-elements
- License: MIT.
- Source revision: `b04b36cb6381a1dd1a0e86cc7c90564ddcd56d37`.
- Isolated ignored checkout: `.component-lab-cache/agent-elements-source/`.
- `catalog.json` stores all 25 official registry records, dependencies, generated registry file-content hashes, endpoint hashes, license/index hashes, tags, and status.
- `source-reviews.md` has detailed item-by-item findings. Flavors are prop/state variations described by each item; the pinned registry has no separate flavor endpoints.

## Coverage

The pinned `/r/index.json` contains 25 registry UI items. The repo README and some search snippets say 26, while the current docs page and registry index enumerate 25; the lower, source-proven 25-item set is cataloged, and the discrepancy is retained here. No paid items are listed in this registry. No live preview or responsive browser checks were performed.

## Standout

`AgentChat` composes the message timeline, streaming tool renderers, composer, attachments, starter prompts and pending clarifying questions into one product surface. Its source shows real extension points for slots and custom tool renderers, making it useful for a Flozio AI help or workflow assistant; it still requires a compatible AI SDK transport and careful keyboard/error/approval wiring. Source-grounded description, not a live rendering claim.
