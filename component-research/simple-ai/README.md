# Simple AI

- Official site: https://www.simple-ai.dev/
- Official source: https://github.com/Alwurts/simple-ai
- Pinned revision: `fa8c45ff020019afe74f1819e40fcde5cf44693c` (2026-10-26)
- License: MIT (copyright 2025 Alwurts); free registry entries currently ship without an authentication token.
- Status: six current public registry entries source-reviewed. Four docs-visible components lack implementation payloads in the pinned/current free registry; three old routes redirect; Starter is a template. Live verification: 0.
- Source checkout: `.component-lab-cache/simple-ai-source/` (ignored, isolated; source is not copied into tracked research).
- Exact cursor: six current public registry entries are source-reviewed. The current docs navigation also exposes four component pages without implementation payloads; three legacy routes redirect to Chat Input; Starter is a template link. These are recorded source-missing/redirect/out-of-scope, not inferred. Evidence and links in `source-reviews.md`.
- Standout: the Chat Page composes a full-screen conversation, working-chat input with file attachments and member mentions, tool approval rows, reasoning/work summaries, and a resizable file side panel. Its browser and terminal tabs are explicit placeholders, and its transport/messages are mocked. Flozio fit is conditional for an assistant/help workspace once a real transport, truthful data, persistence, and security boundaries replace the gallery fixtures.
- Read [catalog.json](catalog.json) for record-level provenance and [source-reviews.md](source-reviews.md) for direct source analysis.
