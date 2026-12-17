# Agent Elements source reviews

Evidence pinned to commit `b04b36cb6381a1dd1a0e86cc7c90564ddcd56d37`. Reviews describe source-inferred output and interaction; no live rendering is claimed.

## agent-chat

- **Appearance/use:** full-height chat composition joining MessageList, InputBar, empty state, streamed tool rendering, optional suggestions and pending clarifying-question UI. In centered-empty mode, input and optional suggestion chips sit centered; otherwise history and composer stack.
- **Motion/trigger:** content and layout respond to `messages`, AI SDK `status`, error, question tool outputs, attachments and send/stop callbacks. Empty suggestion click prefills draft; question answer calls `questionTool.onAnswer`; slots replace InputBar and user/tool renderers.
- **API/dependencies:** requires UIMessage[], onSend, ChatStatus, onStop; optional error, slot/class overrides, toolRenderers, attachment state callbacks, copy/scroll/image preview controls, suggestions, emptyStatePosition and questionTool config. React 19, AI SDK `ai`, child components, `cn`.
- **Limits:** error is appended as a synthetic assistant error tool part; caller must ensure stable messages and backend semantics. Composer `onSend` shape is simplified role/content, while AI SDK v5 `sendMessage` expects its own adapter. Dense API couples chat, question and attachment systems; no backend/auth is included.
- **Flozio fit:** a coherent assistant/support chat surface for real product workflows; strong candidate for an AI help surface after connecting actual transport and reviewing the full tool-state contract.

## message-list

- **Appearance/use:** scrollable conversation organized into user/assistant turns; user messages align right, assistant content renders markdown/tool cards, timestamps and copy toolbars appear contextually, plus a reserved breathing-space region while waiting.
- **Motion/trigger:** follows newest content when at bottom, stops auto-follow when user scrolls upward, uses ResizeObserver for content/container changes, makes two RAF follow-up scrolls after new user messages, shows planning spinner during response gap, and normalizes legacy content/text into AI SDK parts.
- **API/dependencies:** messages/status plus optional copy-toolbar, initial top/bottom scroll, image preview, slots, per-user classes, custom tool renderers. Depends on UserMessage, Markdown, ErrorMessage, tool renderer, SpiralLoader and AI SDK types.
- **Limits:** browser-only ResizeObserver/clipboard usage requires client execution. Internal copy button is removed from tab order and calls clipboard without catching rejection; timestamps use fixed en-US formatting; layout reserves at least 24vh after assistant activity. Tool part normalization is specialized to selected AI SDK shapes.
- **Flozio fit:** complete transcript shell with robust scroll-follow behavior; use with compatible UIMessage transport and review keyboard access to copy controls.

## input-bar

- **Appearance/use:** rounded multiline message composer with optional staged image/file chips, info banner, question prompt, suggestion chips, left/right action slots, attachment and send/stop controls. Textarea auto-resizes up to 120px.
- **Motion/trigger:** Enter sends and Shift+Enter inserts newline; streaming/submitted status turns send affordance into stop. Suggestions prefill/focus caret; drag-over changes ring; staged images can open lightbox. Optional typing animation replaces textarea with revealed text and cursor.
- **API/dependencies:** controlled or internal `value`, onChange, onSend, status, onStop, placeholder, disabled/autofocus, attachment callbacks/files/images, paste, suggestions, typing animation, infoBar actions, questionBar navigation/submission, left/right actions and preview toggle.
- **Limits:** attachment position/preview style are internal constants (left/thumbnail), not configurable through props despite internal config type. SendButton is a div inside another clickable div, not a semantic button or keyboard action. Question submission dismisses by ID and does not auto-reset internal index when question set changes. Info bar close state persists across prop changes. Caller owns upload and submit behavior.
- **Flozio fit:** polished core composer for assistant/chat experiences; fix send/stop semantics to actual buttons and expose the currently internal attachment layout settings if customization is needed.

## suggestions

- **Appearance/use:** wrapping row of compact outline chips with optional leading icon, label and per-item styling.
- **Motion/trigger:** chip click calls onSelect(item); disabled state follows disabled prop and suppresses pointer interaction.
- **API/dependencies:** items of id/label/optional value/icon/className; required onSelect; optional disabled/container/item class; ReactNode icons and local cn.
- **Limits:** no keyboard navigation beyond native button order; no selected/pressed state or empty-state wrapper. Duplicate IDs produce duplicate React keys.
- **Flozio fit:** useful starter prompts or action shortcuts under an empty chat; ensure labels are concise and provide real selection behavior.

## model-picker

- **Appearance/use:** compact inline selected model label/version and chevron opens a top-aligned popover with full model list and checkmark on the active option. Also exports a read-only `ModelBadge` appearance.
- **Motion/trigger:** controlled/uncontrolled selection; option click updates local state unless `value` is controlled, calls onChange and closes popover.
- **API/dependencies:** models `{id,name,version?}`, optional value/defaultValue/onChange/placeholder/className; `ModelBadge` accepts models/value/placeholder/className. Uses Base UI-backed local Popover and Tabler icons.
- **Limits:** empty models array falls back to placeholder display; selected value absent from options displays first model but selection state remains unmatched. ModelBadge is not interactive and doesn’t expose the full selected model description. Need inspect shared Popover for keyboard semantics before production.
- **Flozio fit:** useful model switcher in a multi-model AI product; pair with clear capability/cost metadata outside this narrow control.

## mode-selector

- **Appearance/use:** compact selected mode with optional icon; one mode renders a noninteractive trigger, multiple modes open a top-aligned menu showing label, optional description and checkmark.
- **Motion/trigger:** controlled/uncontrolled value; selecting a mode calls onChange and closes popover; empty array returns null.
- **API/dependencies:** modes `{id,label,icon?,description?}`, optional value/defaultValue/onChange/className; uses local Popover and Tabler icons.
- **Limits:** when one mode exists, still emits a button with pointer-events disabled rather than plain text; there is no built-in disabled prop. Popover keyboard behavior is shared implementation and must be confirmed there.
- **Flozio fit:** compact agent/plan mode selection where descriptions clarify behavior; avoid hiding materially different permissions behind terse labels.

## user-message

- **Appearance/use:** right-aligned user bubble with text, optional image thumbnails/lightbox and non-image file chips; supports AI SDK parts plus legacy experimental_attachments.
- **Motion/trigger:** click on image opens ImageLightbox when enabled; attachments are extracted from image, data-image and file parts. Text parts concatenate without a separator.
- **API/dependencies:** UIMessage, className, enableImagePreview default true; uses FileAttachment, ImageLightbox and local cn.
- **Limits:** image thumbnail is a clickable div without button semantics; alt text is generic “attachment”, and `data-image` preview gets no file label. `experimental_attachments` support is legacy. URLs are rendered directly as img sources; validate/sanitize upstream.
- **Flozio fit:** clear compact treatment for submitted user content and attachments; upgrade keyboard activation and meaningful image alt/caption behavior.

## error-message

- **Appearance/use:** simple left-aligned red-tinted bordered panel with title and message.
- **Motion/trigger:** static; no state or callbacks.
- **API/dependencies:** required message, optional title default “Something went wrong” and className; React and cn.
- **Limits:** no `role=alert`/live region, retry/dismiss affordance, or error-code detail. Caller controls safe error text.
- **Flozio fit:** small inline error presentation when paired with an accessible announcement and a contextual retry path where useful.

## markdown

- **Appearance/use:** stream-rendered markdown with styled headings, paragraphs, lists, links, quotes, tables and syntax-highlighted code blocks.
- **Motion/trigger:** Streamdown parses streaming content; preprocessing repairs numbered-list line breaks and maps unknown code-fence labels to text. External http/mailto links open a new tab with noopener/noreferrer.
- **API/dependencies:** content, className; declares textContrast normal/high but implementation does not destructure or use it. Depends on streamdown, @streamdown/code and theme tokens.
- **Limits:** link component trusts href supplied by parser and external URL detection only checks `http`/`mailto`; URL sanitation relies on upstream Streamdown. Missing href degrades to span. Advertised textContrast prop is inert. Code language allowlist is narrow.
- **Flozio fit:** valuable answer renderer for assistant output; keep library parser sanitization current and remove or implement the unused contrast option.

## send-button

- **Appearance/use:** 28px circle showing arrow-up for idle/typing and filled stop glyph during streaming; typing uses accent fill, idle muted.
- **Motion/trigger:** purely visual by `state` (`idle`/`typing`/`streaming`); no click handler.
- **API/dependencies:** required state; Tabler icons and cn.
- **Limits:** root is a div, not an interactive element, and has no accessible name. It must be wrapped by a real button with proper disabled/stop semantics; current InputBar wrapper is also a div.
- **Flozio fit:** visual icon for a semantic composer button after markup/keyboard behavior is corrected.

## attachment-button

- **Appearance/use:** 28px round hover surface with plus or paperclip glyph; supports caller-supplied ReactNode icon.
- **Motion/trigger:** click delegates to optional onClick; hover background transition only.
- **API/dependencies:** optional onClick; icon preset `plus` default/`paperclip` or custom node; memoized, Tabler icons.
- **Limits:** fixed accessible name “Attach” even with a custom icon or different action; no disabled prop and no focus-visible class evident in component.
- **Flozio fit:** small attach affordance in an input toolbar; allow caller-provided accessible label and disabled state.

## file-attachment

- **Appearance/use:** compact file chip with type icon/name/size, or square image-only thumbnail; hover reveals optional remove button. Image can open fullscreen image lightbox.
- **Motion/trigger:** hover state controls remove visibility; click image opens lightbox; remove click stops propagation then calls onRemove.
- **API/dependencies:** id, filename, optional bytes/isImage/url/onRemove/className; display chip/image-only, image preview on by default; ImageLightbox and Tabler file icons.
- **Limits:** remove button has no aria-label; visual hover is the only reveal condition, hiding remove on touch/nonpointer hover. Image preview uses clickable div. File sizes above MB show one decimal only and very large values remain MB. No MIME-safe preview verification beyond caller isImage.
- **Flozio fit:** useful staged upload metadata; expose remove access on keyboard/touch, label the control and wire files to real upload state.

## text-shimmer

- **Appearance/use:** generic text element with moving shimmer class, defaulting to paragraph; intended for active status labels and skeleton-like text emphasis.
- **Motion/trigger:** CSS animation loops infinitely; duration and delay are set inline; spread controls CSS custom property in pixels.
- **API/dependencies:** children, polymorphic `as`, className, duration 2s, spread 100px, delay 0; shared CSS variables/classes.
- **Limits:** no reduced-motion handling or pause prop; animation only works when consuming stylesheet defines `an-text-shimmer` contract. `as` is permissive and not typed to element-specific props.
- **Flozio fit:** short nonessential pending labels; pair with explicit status semantics and provide a static reduced-motion style.

## spiral-loader

- **Appearance/use:** tiny two-speed spiral Lottie indicator that alternates fast and slow animation phases; size defaults to 16px and theme inversion adapts the asset.
- **Motion/trigger:** after client mount, cycles fast animation four times then slow twice indefinitely; refs stop/play the two Lottie instances at phase changes.
- **API/dependencies:** optional numeric size/className; inline animation data, dynamically imported lottie-react (SSR off) and next-themes.
- **Limits:** renders nothing before mount and is purely decorative without status text/ARIA; infinite animation ignores reduced-motion and visibility. Size has no unit/positive guard. Theme is inverted for any non-dark resolved theme, including unresolved.
- **Flozio fit:** small pending indicator alongside an accessible textual status; use a static icon when motion is reduced.

## bash-tool

- **Appearance/use:** compact terminal card with running/finished command label, summarized command title, monospace command/output and optional approval footer.
- **Motion/trigger:** shimmer and spinner while normalized tool state is animating; `useToolComplete` marks completion after supplied step duration. Output appears only after completion and is clipped to 80px.
- **API/dependencies:** registry item accepts AI SDK tool `part`; also exports `BashToolTerminalCard` with TimelineStep, StepState, onComplete and optional approval. Uses status adapters, TextShimmer and approval footer.
- **Limits:** `part` typed any; command summary takes only first token from up to four pipe-separated segments and can mislead on shell syntax. Exported prop version requires the host to supply tool state/duration correctly. No output expansion or copy control.
- **Flozio fit:** readable audit card for a coding agent’s shell actions; use only in developer-facing agent UI, with full command available and real approval wiring for risky actions.

## edit-tool

- **Appearance/use:** file change card with extension icon, created/edited status, unified old/new code diff, optional +/- line stats, expandable clipping and approval footer.
- **Motion/trigger:** pending state shimmers; theme class mutation is observed to switch GitHub light/dark diff theme; optional collapse caps body at 260px and toggles with a fade control.
- **API/dependencies:** registry `part`, optional isCollapsible; exported `EditToolDiffCard` accepts TimelineStep/StepState/completion, input/output and approval. Uses @pierre/diffs, status adapters and FileExtIcon.
- **Limits:** diff input is inferred from tool payload fields (`old_string`/`new_string`, `old_content`/`content`) then fallback diff lines; incomplete tool output may show partial/unfaithful context. Diff theme observer is local and global DOM-class based. Collapse button’s icon is visually hidden until hover though button remains present.
- **Flozio fit:** high-value review UI for code-edit agent workflows; preserve patch context, actual approval state, and file path before treating this as a trustworthy change summary.

## search-tool

- **Appearance/use:** collapsible search summary with query header and scrollable list of source/title/date rows; while searching, row shimmers and expandable results affordance appears only after results exist.
- **Motion/trigger:** tool-step completion timing flows through `useToolComplete`; expand/collapse delegated to ToolRowBase. Results normalize only objects with string `source`, `title`, and `date`.
- **API/dependencies:** accepts tool part, optional typed results and defaultOpen; internal `SearchGroupRich` supports multiple steps/states and completion callback. Sources render as source label/date; results are not links.
- **Limits:** malformed partial results are silently discarded; no destination URL/citation, so rows only summarize. Internal registry tool renderer passes a no-op completion callback. Search result keys are array indexes.
- **Flozio fit:** compact search trace for agent transparency, but add real source links/citations and keyboard-accessible result navigation for customer use.

## todo-tool

- **Appearance/use:** assistant todo list with empty circular, in-progress arrow or completed check glyph; completed text is struck through.
- **Motion/trigger:** shimmer during streamed input/empty state; compares oldTodos and newTodos to classify creation, one status change, or multiple changes, but all final branches render the full new list.
- **API/dependencies:** AI tool part and optional chatStatus; expects `input.todos` or output newTodos plus output oldTodos; item has content/status/optional activeForm.
- **Limits:** detects status changes by array index only (not task identity/content), so reorder/addition may be mislabeled; caller must provide coherent old/new arrays. Status glyphs are divs, with meaning conveyed visually and text but no list/status semantics.
- **Flozio fit:** useful visible plan progress for a multi-step assistant workflow; provide stable task IDs, accessible list/status semantics, and avoid presenting model-generated todos as persisted tasks unless saved.

## plan-tool

- **Appearance/use:** expandable plan document card with generated filename/title, markdown summary clipped at about 94px, “Read detailed plan” and optional approve action.
- **Motion/trigger:** starts collapsed; toggle expands; approval changes local label to Approved and calls optional input callback. Uses tool status and markdown rendering.
- **API/dependencies:** part with input.plan (id/title/summary), optional onApprove/approveLabel/approved; chatStatus; plan filename from id or `plan-working.md`.
- **Limits:** approval is optimistic local state and does not await/confirm server outcome; button disappears once approved. When summary is absent, shows a no-summary message plus footer. Plan body has no editing, rejection or persistence; local approved state is not synchronized/reset when tool ID changes.
- **Flozio fit:** good review/approve checkpoint for an agent’s proposed plan; connect to explicit durable approval state and show failure/cancel path.

## tool-group

- **Appearance/use:** expandable task/agent run card with status title, concise description or nested tool counts, elapsed time, and a progressively revealed nested activity list with fade mask/scroll cap.
- **Motion/trigger:** running elapsed clock updates every second from supplied start time; while pending, nested tools reveal one every 450ms and scroll follows newest; opens after a short delay unless user toggles, then closes on completion. Summarizes file/search/command counts.
- **API/dependencies:** AI part, nested tools, chatStatus, complete/shimmer/interrupted labels, maxVisibleTools=5, defaultOpen and showElapsed=true; dispatches child items through tool registry.
- **Limits:** count summaries only recognize specific exact tool type strings; other activity disappears from counts. Start time assumes epoch milliseconds. Initial auto-open timer and interval are cleaned up; interaction state is local and resets when run completes. Nested tool rows are summaries, not necessarily full specialized cards.
- **Flozio fit:** helpful transparency for long delegated tasks; show only meaningful child events and preserve the user’s manual expansion choice while work continues.

## subagent-tool

- **Appearance/use:** task/subagent row with pending/completed/interrupted label, current nested activity detail and elapsed time; child events can expand into a list capped at 120px while running.
- **Motion/trigger:** elapsed time updates each second from startedAt; active child summary follows the last nested tool; status changes to completed/interrupted based on AI tool state.
- **API/dependencies:** part, optional nestedTools and chatStatus; uses shared toolRegistry, GenericTool and ToolRowBase.
- **Limits:** unlike ToolGroup, no progressive child reveal or user-controlled default-open prop; child list may be long after completion. Unknown nested types become generic labels. It is descriptive UI and does not launch an agent itself.
- **Flozio fit:** compact delegation status in an agent activity timeline; use ToolGroup when users need richer expansion and include actual agent identity/context.

## question-tool

- **Appearance/use:** question card with single/multi choice rows or text entry, step counter/navigation, custom answer field, skip/submit actions and a compact completed-answer summary.
- **Motion/trigger:** option selection updates state; single-choice replaces prior selection, multi-choice toggles; custom entry is included as a selected custom option; submit emits typed answer; optional external navigation controls steps.
- **API/dependencies:** question config supports single/multi/text, title/description/options, allowCustom, min/max, placeholder; answers use selectedIds/text or skip. Props carry index/count, callback labels/navigation and AI tool state/output.
- **Limits:** selected options are native buttons but omit aria-pressed/selected state; custom input/textareas have no explicit labels. QuestionTool completion count is based on local answers while its `output.answer` only represents a single answer; multiple-question completion can appear inconsistent unless caller updates the tool part. `onSkip` and `onSubmit` are both called for skip.
- **Flozio fit:** strong clarifying-question flow for onboarding/configuration, provided answers are actually persisted and selection/field labels are made accessible.

## mcp-tool

- **Appearance/use:** tool activity row names an MCP action, summarizes up to two prioritized arguments, then can expand to a syntax-highlighted text/JSON result clipped at 3,000 characters.
- **Motion/trigger:** title changes through “Preparing”/active/completed verbs based on state; ToolRowBase handles expand/collapse; MCP text blocks are concatenated then JSON-parsed if possible.
- **API/dependencies:** AI part plus required `mcpInfo` (server/tool display names), chatStatus/defaultOpen; imports Streamdown code plugin and local row. `unwrapMcpOutput` is exported for custom renderers.
- **Limits:** assumes output content is safe to render through Streamdown; only previews first 3,000 chars and no explicit error details beyond status. Argument display order is heuristic and sensitive values may be exposed unless caller filters them. Some completed verbs are colloquial (“Got”).
- **Flozio fit:** useful for tool transparency with readable outputs; redact secrets/private fields before display and preserve attribution to server/action.

## generic-tool

- **Appearance/use:** simple one-line status row with optional icon, shimmer/complete label and optional detail; supports either a TimelineStep-driven row or a reusable title/subtitle/isPending presentation.
- **Motion/trigger:** pending state uses ToolRowBase shimmer and duration-based completion for the TimelineStep form; reusable GenericTool is status-driven.
- **API/dependencies:** GenericToolRow accepts step/state/onComplete; GenericTool accepts icon/title/subtitle/isPending (declares isError but does not use it). Used for known registry and fallback tool types.
- **Limits:** `isError` prop is ignored, so failures can look completed; no action/output disclosure. Generic fallback is intentionally low-information.
- **Flozio fit:** concise timeline fallback for low-risk internal actions; display failure status distinctly and use specialized cards for actions requiring review.

## thinking-tool

- **Appearance/use:** collapsible “Thinking/Thought” row with optional scrollable thought content capped at 175px.
- **Motion/trigger:** state maps to pending/completed; optional external expansion control can control state, otherwise ToolRowBase manages defaultOpen. Legacy TimelineStep duration uses completion hook.
- **API/dependencies:** either AI tool `part` or external step+state+onComplete; optional defaultOpen/expanded/onToggleExpand.
- **Limits:** displays `thoughtContent` directly; exposing internal reasoning may be unsuitable for a product and should be controlled by the model/runtime policy. Row is not an actual reasoning engine; only renders supplied content.
- **Flozio fit:** generally omit raw hidden reasoning from customer UI; a concise rationale or progress summary is safer and more useful.
