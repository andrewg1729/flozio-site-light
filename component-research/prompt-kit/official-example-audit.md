# Prompt Kit published example and variation audit

Pinned revision: `de80375967400aa0c6ebab9d3ba4f9258ab79fcc`. All 21 component docs pages and all 52 TSX example files imported by those pages were read from the isolated checkout. Their SHA-256 digests and byte lengths are in `catalog.json`. These are source comparisons, not live-render checks. Examples are demonstrations; canned content, timers, console handlers, and visual affordances are not production workflows.

The official component inventory exposes one React implementation per component. There is no second framework implementation or separate registry flavor in this pinned source. Variants below are the published modes, props, sizes, states, and example configurations that the source/docs actually expose.

## Example-by-example findings

### Prompt Input — 2 examples

- `prompt-input-basic.tsx`: controlled value, fake two-second wait, round submit control; its square “stop” affordance uses the same submit callback and does not cancel a request.
- `prompt-input-with-actions.tsx`: adds file chips, remove controls, attachment label/input, and fake two-second submit. It demonstrates composition; it performs no upload.

### Code Block — 6 examples

- `code-block-basic.tsx`, `code-block-css.tsx`, and `code-block-python.tsx` compare generic, CSS, and Python code presentation.
- `code-block-nord.tsx` is labeled Nord but does not pass the Nord theme prop, so the displayed theme follows the component default.
- `code-block-themed.tsx` supplies a theme explicitly; `code-block-with-header.tsx` adds a file/header row.
- The source supports language/theme/header/line-number choices; the pages do not constitute additional source flavors. See the six file hashes and prior per-example notes in `catalog.json` and `source-reviews.md`.

### Markdown — 2 examples

- `markdown-basic.tsx` demonstrates headings, lists, link, inline code, fenced JavaScript, and prose sizing with static content.
- `markdown-custom-components.tsx` overrides `h3`, anchors, blockquotes, and list items and toggles a local light/dark frame. Every anchor click is prevented and toggles the theme, regardless of its destination; the `#` link is illustrative.

### Message — 3 examples

- `message-basic.tsx` manually places a plain user bubble opposite an avatar-backed Markdown assistant message; role layout is caller-owned.
- `message-with-actions.tsx` adds Copy, Helpful, and Not helpful actions. Copy writes a fixed canned answer, changes the icon color for two seconds, and does not handle clipboard rejection; rating is local state only.
- `message-with-markdown.tsx` displays a remote GitHub avatar and Markdown headings, list, link, and code block. It adds no message state or actions.

### Chat Container — 2 examples

- `chat-with-custom-scroll.tsx` appends alternating canned messages; despite its name, it has no scroll button or custom-scroll control.
- `chat-basic.tsx` seeds a 400px conversation and appends a fixed assistant response one character every 30ms. The stream is simulated and the button is disabled during it.

### Scroll Button — 3 examples

- `scroll-button-basic.tsx` puts 20 static rows in Chat Container and positions the button over the list. It also wraps the chat primitive in another overflow container; `containerRef` is declared but never passed to the component.
- `scroll-button-custom.tsx` changes among default/outline/secondary button variants; it does not demonstrate a threshold change despite the page's broader customization copy.
- `scroll-button-with-chat.tsx` renders a four-message seeded chat and a 30ms character-by-character fake reply. It imports `ChatContainerScrollAnchor` but does not render it; content and scroll behavior rely on the dependency wrapper.

### Loader — 3 examples

- `loader-basic.tsx` lays out all 12 named loader variants.
- `loader-sizes.tsx` switches the same variants through sm/md/lg sizes.
- `loader-with-text.tsx` edits visible copy for text-blink, text-shimmer, and loading-dots. All demonstrations loop indefinitely; no example connects a loader to real operation state.

### Response Stream — 4 examples

- `response-stream-typewriter.tsx` uses a fixed string, typewriter mode, and speed 20.
- `response-stream-fade.tsx` uses fade mode and a 1,200ms fade duration; the component controls word segmentation and timing.
- `response-stream-with-markdown.tsx` streams fixed Markdown through `useTextStream`, auto-started from an effect, then renders the accumulating text as Markdown.
- `use-text-stream-example.tsx` renders hook segments directly and supplies its own global `fadeIn` keyframes and 2ms-per-segment delay. It is a custom-rendering example, not another component flavor.

### File Upload — 1 example

- `custom-file-upload.tsx` composes drag/drop, a prompt composer, removable filename chips, and a drop overlay. Accepted extensions are JPG/JPEG/PNG/PDF/DOCX. Submit only waits two seconds and clears state; it does not transfer files. The “Stop generation” label still calls the same submit handler and cannot cancel.

### JSX Preview — 2 examples

- `jsx-preview-basic.tsx` renders a static JSX string containing a mock card; its links/buttons have no actions.
- `jsx-preview-streaming.tsx` reveals that same string from empty to full one character every 1ms, then clears the streaming flag. No user control or safety boundary is shown for rendering generated JSX; treat parser input as trusted/validated content.

### Tool — 2 examples

- `tool-basic.tsx` shows one completed mock web-search tool result with two canned links/snippets.
- `tool-states.tsx` compares `input-streaming`, `input-available`, `output-available`, and `output-error` with fake file, API, database, and email payloads. This is a state gallery; it executes no tool.

### Source — 2 examples

- `source-basic.tsx` shows five external citations with favicon enabled, long title/description data, and domain-derived labels.
- `source-custom.tsx` compares numeric, short text, full-domain labels, class overrides, and optional favicon. The URLs/content are fixtures; links open externally according to the component source.

### Image — 1 example

- `image-basic.tsx` renders a 96px rounded base64 SVG typing icon and also passes an empty `Uint8Array`; this demonstrates inline media input without a network asset, not upload behavior.

### Steps — 4 examples

- `steps-basic.tsx` is an open, static list of six agent-run labels.
- `steps-icon-swap.tsx` supplies a Hammer icon and custom connector bar.
- `steps-with-loader.tsx` places an indefinitely shimmering loader in the trigger and static step labels below.
- `steps-with-source.tsx` embeds citation cards between static progress labels. None is linked to a real operation or streaming state.

### System Message — 3 examples

- `system-message-basic.tsx` compares the default outlined action notice with `fill` enabled.
- `system-message-variants.tsx` compares filled action, warning, and error palettes.
- `system-message-with-cta.tsx` supplies an icon and requests an outline CTA; the implementation hardcodes the Button variant, so the declared CTA `variant` is not honored. The example omits a callback and the notice has no live-region role.

### Chain of Thought — 2 examples

- `chain-of-thought-basic.tsx` shows three static disclosure steps with list-like content.
- `chain-of-thought-advanced.tsx` replaces default icons and embeds SQL/JavaScript code blocks in a three-stage mock analysis.
- These are fabricated private-style reasoning traces, not live model state. Do not expose hidden model chain-of-thought in Flozio; only consider user-safe, auditable progress summaries.

### Text Shimmer — 3 examples

- `text-shimmer-basic.tsx` uses default duration/spread.
- `text-shimmer-custom-duration.tsx` compares 2s and 6s loops.
- `text-shimmer-custom-spread.tsx` compares spread 5 and 40 (the component clamps spread to 5–45). These are indefinite visual loops with no operation state.

### Thinking Bar — 1 example

- `thinking-bar-interactive.tsx` supplies “Deep reasoning in progress,” “Skip thinking,” and click callbacks that only call `console.log`; it does not stop or expand a process.

### Feedback Bar — 1 example

- `feedback-bar-basic.tsx` renders title and info icon and wires all three actions to console logging. No rating persists and no confirmation is shown.

### Prompt Suggestion — 3 examples

- `prompt-suggestion-basic.tsx` places five query chips above a controlled composer; selecting one fills the text and submit only logs/clears it.
- `prompt-suggestion-highlight.tsx` renders eight “how to” rows with a highlighted matching substring and no click behavior.
- `prompt-suggestion-variants.tsx` switches from four category chips to four category-specific prompts. Its textarea handler repeats Enter submission already supplied by PromptInput, so pressing Enter can invoke the example's send callback twice. Category/prompt data are static.

### Reasoning — 2 examples

- `reasoning-basic.tsx` simulates a six-point color-analysis text stream at 30ms per character.
- `reasoning-markdown.tsx` simulates Markdown reasoning at 20ms per character. Neither is generated model output; the async loops have no cancellation path if the view unmounts.
- Do not use these examples to justify showing private model reasoning. Prefer user-visible progress summaries and explicit controls.

## Coverage and cursor

- 21/21 component source files, 21/21 docs pages, and 52/52 imported example files have pinned-checkout SHA-256/byte records in `catalog.json`.
- All 21 components have at least one published example. The first 13 examples for Prompt Input, Code Block, Loader, and Chat Container had already been compared; the remaining 39 have now been compared above.
- Two additional public primitives (`chatbot`, `tool-calling`) are full app examples, separate from the 21-component denominator; their source/API/demo files are covered in `primitive-audit.md`.
- No live rendering was performed. Source and docs evidence are distinct from live verification.
