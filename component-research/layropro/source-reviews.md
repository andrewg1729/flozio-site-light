# LayroPro direct source reviews

## Inventory and access record — 2026-10-28

The official Layro MCP `list_categories` and `get_component` tools returned the current inventory: 233 records across 15 categories, 80 marked free and 153 marked Pro. All 233 metadata records were retrieved successfully and are retained in `official-metadata.json`; `catalog.json` records item versions, declared source paths and line counts, dependencies, props, variants, usage metadata and access labels. The first free item in current MCP inventory order is `chat-message`.

No implementation source has been retrieved or analyzed. The MCP server’s instructions require the developer’s CLI token from a free Layro account for `get_component_code`; the workspace has no `LAYRO_KEY`. No source/download call was attempted. Pro components remain outside the free scope. The official license page could not be retrieved, so the license remains unverified. Older search-indexed HTML showed 65/45 or 89/53/36 counts; those crawled pages are stale relative to the live official MCP response and are retained only as a note, not used for the denominator.

The catalog is at direct source review, index 0 (`chat-message`). Source hashes, flavor comparisons, source-derived behavior/limits, Flozio-fit judgments and searchable research tags remain pending. Live verification: 0.
