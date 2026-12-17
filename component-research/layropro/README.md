# LayroPro source research

- Official entry: https://layropro.com/
- Status: current official MCP inventory reconciled; direct source review access-blocked (user has no Layro account/token)
- Scope: 233 records; 80 free, 153 Pro. License remains unverified.
- Exact source-review cursor: `chat-message` (first free record in current official MCP inventory); none source-reviewed
- Catalog: `catalog.json`
- Per-item metadata: `official-metadata.json`
- Evidence notes: `source-reviews.md`

Follow [COMPONENT_REVIEW_PROCESS.md](../../COMPONENT_REVIEW_PROCESS.md). Keep source-first analysis, source/license/hash records, all free components and flavors, limitations, useful Flozio contexts and searchable tags in this library folder. Do not claim live verification unless actually performed. Never use Mercury or another model for component analysis.

## Access and inventory evidence (2026-10-28)

The official MCP server at `https://layropro.com/api/mcp` returned a 15-category inventory and per-component metadata for **233 records: 80 free and 153 Pro**. `get_component` metadata includes item version, declared source paths/line count, dependencies, props, variants and usage example. The raw metadata snapshot is `official-metadata.json`; it is normalized into `catalog.json`. No implementation source has been retrieved, and every record remains `sourceReviewed: false`.

The current server instructions require a Layro CLI token from a free account for `get_component_code`; the user has no Layro account/token and none is configured in this workspace. Pro records are outside the free scope. The license page remains unverified. Older cached HTML exposed smaller counts (65/45 and 89/53/36); the live MCP inventory supersedes those stale page captures. No component source/download request has been made. The saved cursor remains `chat-message`; this library is incomplete until the access condition changes.
