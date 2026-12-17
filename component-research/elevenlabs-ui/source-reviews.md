# ElevenLabs UI source reviews

Pinned source: `3a28ebab197f8cfa599934f52db12ad1396e54f4`, MIT. Every claim below is based on the checked-in source and docs at that revision; no live rendering review is claimed.

## Orb (`orb`)

Source: `apps/www/registry/elevenlabs-ui/ui/orb.tsx`; docs: `apps/www/content/docs/components/orb.mdx`.

A caller-sized transparent Three.js canvas draws a radius-3.5 circle with 64 segments. Its custom fragment shader uses a Perlin texture, seven angular oval lobes, two noisy rings, and a radial dark-to-color-to-light palette. Dark mode inverts the luminance arrangement. `colors`, `agentState`, `volumeMode`, `seed`, and manual level inputs control the appearance and animation; defaults are pale blue colors, `agentState=null`, and `volumeMode="auto"`. Supplying a seed makes the angular offsets deterministic.

The render loop continuously advances the texture flow, ring noise, lobe geometry and color interpolation. Opacity eases in from zero. Input volume changes ring radius/opacity and lobe height; output volume changes flow distortion and speed. Automatic agent states synthesize motion envelopes: idle is subdued, listening emphasizes input, talking animates both channels, and thinking uses the generic active branch. These are visual presets, not microphone or agent-state detection. The component itself has no user interaction.

Implementation details and constraints:

- `getInputVolume` and `getOutputVolume`, refs, and manual levels are consulted only in `volumeMode="manual"`; the docs' audio-reactivity example passes getter functions while leaving the default mode at `auto`. Set manual mode to use live audio levels.
- `manualInRef` and `manualOutRef` are written by effects but not read by the frame loop; manual values are read directly in `useFrame`.
- The volume smoothing factor is fixed per frame, so the response changes with frame rate.
- Continuous WebGL work has no reduced-motion option, visibility pause, or static fallback. It requires WebGL, Three.js/R3F, GPU time, and the remote Perlin texture.
- The canvas does not provide an accessible textual status. Pair it with labeled state text or mark it decorative when appropriate.
- The component debounces canvas resizing (100 ms default) and requests WebGL context restoration after context loss.

Flozio fit: conditional. It can be a focused, expressive visualization for a voice-agent state or audio activity panel. Use it only when a live data source drives manual mode, pair it with explicit accessible status, and consider its continuous GPU/network cost. Do not use the synthetic presets as proof of a live connection.

## Orb Demo (`orb-demo`)

Source: `apps/www/registry/elevenlabs-ui/examples/orb-demo.tsx`.

The demo presents a card titled “Agent Orbs” with three color-pair orbs and shared Idle, Listening, and Talking buttons. The orbs continuously animate, but the buttons change simulated state only; there is no microphone, audio capture, or ElevenLabs agent connection. The active state button is disabled.

Two source issues matter when adapting it. First, the module-level `ORBS` array is mutated when `small=true`, so rendering the small version can affect later instances. Second, small mode retains the first orb, whose wrapper is hidden below the medium breakpoint, while the second orb is the mobile-visible one; the small demo can therefore show no orb on narrow screens. Flozio fit: conditional as a style/state showcase, after fixing the shared-array mutation and mobile visibility and making the simulated nature explicit.

## Cursor

Next item: `waveform` and `waveform-demo`; then proceed in registry order through all UI components and examples, flavors, blocks, hooks, shared library, and styles. See `catalog.json` for exact per-item progress.

## Waveform (`waveform`): seven exported flavors

Source: `apps/www/registry/elevenlabs-ui/ui/waveform.tsx`; docs: `apps/www/content/docs/components/waveform.mdx`.

The registry item exports seven distinct variants from one file: `Waveform`, `ScrollingWaveform`, `AudioScrubber`, `MicrophoneWaveform`, `StaticWaveform`, `LiveMicrophoneWaveform`, and `RecordingWaveform`. The shared visual is a centered row of amplitude bars on Canvas 2D. Defaults are 128px high, 4px bars, 2px gaps and rounded corners; edge fades are enabled. The base variant maps values to bar heights and opacity and redraws on size/prop changes. The static variant derives repeatable values from `bars` (40 default) and `seed` (42 default). The scrolling variant shifts a continuous train of synthetic or supplied values at 50px/s by default, with 60 bars.

AudioScrubber paints played progress and a vertical playhead over the bars; it maps mouse x position to `duration` (100 seconds by default), updates local progress and calls `onSeek`. MicrophoneWaveform requests `getUserMedia` while active, samples the analyser's frequency bins and mirrors a middle frequency range. With `processing=true` and `active=false`, it instead synthesizes a central, layered oscillating envelope. LiveMicrophoneWaveform records a MediaRecorder blob when playback is enabled, samples analyser averages into a bounded history (150 samples, 50ms cadence), and supports drag history scrubbing plus playback/short scrub sounds after recording. RecordingWaveform separately samples analyser averages at 50ms, returns the sample array through `onRecordingComplete`, and lets the user inspect the recorded history after stopping; it does not preserve encoded audio.

Source-level constraints:

- The docs' `AudioScrubber` looks like a slider but only handles mouse down/move/up. It has `tabIndex` and slider ARIA attributes without keyboard controls; `aria-valuenow` follows external `currentTime`, not the local position during drag. No pointer/touch handlers are present in these scrubbers.
- `AudioScrubber`'s missing-data fallback generates fresh random samples on each render. Out-of-range current time can place progress outside the track because the value is not clamped.
- Microphone variants need browser permission and supported Web Audio APIs. Their async permission/setup paths do not guard against a late `getUserMedia` resolution after deactivation/unmount.
- `MicrophoneWaveform`'s `processing` animation is synthesized decoration, not a signal-processing state. The idle fade animation's request id is not retained for cancellation.
- `ScrollingWaveform` chooses an internal random seed per mount; callers cannot set it. Its optional data values feed the incoming bar stream and are not a time-aligned media waveform.
- `LiveMicrophoneWaveform` depends on `MediaRecorder`, creates an `audio/webm` blob and decodes it for scrubbing; failures are logged to console. Its `playbackRate` affects playback, while the negative rate used for short scrub sounds is an internal effect.
- `RecordingWaveform`'s animation loop continues when idle, and its completion callback returns amplitude samples, not a playable recording. Its post-recording slider is likewise mouse-only.
- Canvas rendering needs a sized host, Canvas 2D, ResizeObserver and requestAnimationFrame. Animated flavors have no reduced-motion switch. Give the waveform an accessible textual status or mark it decorative.

Flozio fit: conditional. A source-backed waveform can clarify audio activity, recording, or media navigation in a voice/task timeline. Connect it to real signals or media time, avoid the synthetic scroller in status-bearing UI, and add keyboard/touch interaction and async microphone cleanup before production use.

## Waveform Demo (`waveform-demo`)

Source: `apps/www/registry/elevenlabs-ui/examples/waveform-demo.tsx`.

A bordered card labeled Waveform uses `ScrollingWaveform` at 80px height, 3px bars, 2px gaps and 30px/s, colored gray with fades. It has no audio input or controls despite descriptive copy calling it real-time audio visualization; the waveform is autogenerated. Treat it as illustrative motion only, never as a live activity signal.


## Live Waveform (`live-waveform`): static, scrolling and processing flavors

Source: `apps/www/registry/elevenlabs-ui/ui/live-waveform.tsx`; docs: `apps/www/content/docs/components/live-waveform.mdx`.

The component renders a Canvas 2D amplitude meter. `mode="static"` (default) mirrors a selected band of analyser frequency bins into symmetric bars; `mode="scrolling"` stores average volume samples and draws them right-to-left as a history strip. It requests microphone access only when `active=true`; `deviceId` narrows the request to an exact input device and enables echo cancellation, noise suppression and auto gain control. Defaults: 3px bars, 1px gap, 1.5px radius, 64px height, 256 FFT size, 0.8 smoothing, sensitivity 1, history 60, update rate 30ms. `processing=true` while inactive draws a synthetic multi-sine envelope and eases from prior captured values. Idle has a dotted baseline. The canvas is marked hidden from assistive tech while the host role=img exposes an aria-label for active/processing/idle.

The demo has explicit Start/Stop Listening and Start/Stop Processing controls plus a Static/Scrolling mode toggle. Listening requests microphone access; Processing is generated motion without audio. Styling uses an 80px waveform, 3px bars, 2px gaps, 120 history samples and gray bars.

Source constraints:

- The `getUserMedia` promise has no cancellation guard. If it resolves after the component becomes inactive or unmounts, it can assign an un-stopped stream and start setup after cleanup.
- If microphone acquisition succeeds but AudioContext/analyser setup throws, the catch invokes `onError` but leaves the acquired stream running. `onStreamReady` fires before analyser setup, so it does not guarantee the visualizer is initialized.
- `onStreamEnd` is called by effect cleanup, which also runs when dependency callbacks or device/audio props change; consumers can see an end callback during reinitialization.
- The main render loop keeps scheduling requestAnimationFrame even while idle and redraw is skipped. Processing and idle fades also do not retain their frame id for cancellation.
- Static mode uses two half-bars and may leave one slot unused when the available bar count is odd. Scrolling mode records a bounded volume history, not a playback timeline.
- Browser microphone permission, getUserMedia, AudioContext, ResizeObserver and Canvas 2D are required for live mode. There is no reduced-motion option.

Flozio fit: good with genuine session signals and visible state labels. It can show an honest mic-listening or audio-history strip for a live voice session. Keep processing clearly distinct as synthetic, and acquire the microphone only from a clear user action.

## Live Waveform Demo (`live-waveform-demo`)

Source: `apps/www/registry/elevenlabs-ui/examples/live-waveform-demo.tsx`.

The card's listening toggle activates microphone capture; its processing toggle disables listening and animates synthetic bars. A third control switches symmetric static bars to scrolling average-volume history. This is a strong example of explicit controls and state labeling, provided the processing mode stays identified as illustration.

## Shimmering Text (`shimmering-text`): viewport, immediate and one-shot flavors

Source: `apps/www/registry/elevenlabs-ui/ui/shimmering-text.tsx`; docs: `apps/www/content/docs/components/shimmering-text.mdx`.

The component renders an inline span with a text-clipped two-layer background: a steady muted base and a brighter horizontal gradient highlight. The sweep travels from `backgroundPosition: 100% center` to `0% center`. Theme defaults use `--muted-foreground` and `--foreground`; `color` and `shimmerColor` override those CSS variables. `spread` defaults to 2 and the code multiplies it by JavaScript `text.length` for the highlight width. Motion defaults to a 2-second linear sweep, 0 delay, infinite repeat and 0.5-second repeat pause; opacity fades from 0 to 1 over 0.3 seconds. `startOnView=true` gates animation on Motion's `useInView`; `once=true` makes that viewport observation one-shot. With `startOnView=false`, it starts immediately. `inViewMargin` is passed into the Motion hook.

There are no direct controls. This is a visual text treatment, not a status source. Source caveats: shimmer loops forever by default with no explicit reduced-motion/static prop; spread is based on UTF-16 string length rather than actual rendered width or grapheme count; and `useInView` is still invoked when its result is ignored by immediate mode. Use a calmer accessible equivalent for status content and honor the application's motion preference.

Flozio fit: conditional. A restrained shimmer can emphasize an actual visible generation/loading label. It should not imply work is happening when it is not, and long prose or critical status should not rely on the animation alone.

## Shimmering Text Demo (`shimmering-text-demo`)

Source: `apps/www/registry/elevenlabs-ui/examples/shimmering-text-demo.tsx`.

A bordered card contains a centered inset panel and cycles five phrases (“Agent is thinking…”, “Processing your request…”, and related copy). A 3-second interval advances the local array, while `AnimatePresence` in wait mode slides/fades each keyed phrase in and out over 0.3 seconds; the ShimmeringText child runs its independent default shimmer. Cleanup clears the interval.

The demo is a visual fixture, not a connected agent lifecycle. It has no controls and no `aria-live` announcement strategy; its status-like copy can mislead if shown as actual product state. Flozio fit: motion reference only after connecting the copy to real state and providing an accessible, reduced-motion presentation.

## Audio Player (`audio-player`): compound provider, progress, and speed controls

Source: `apps/www/registry/elevenlabs-ui/ui/audio-player.tsx`; docs: `apps/www/content/docs/components/audio-player.mdx`.

This single registry entry exports a compound player surface: `AudioPlayerProvider`, `AudioPlayerButton`, `AudioPlayerProgress`, `AudioPlayerTime`, `AudioPlayerDuration`, `AudioPlayerSpeed`, `AudioPlayerSpeedButtonGroup`, `useAudioPlayer`, and `useAudioPlayerTime`. The provider owns a hidden HTMLAudioElement and exposes typed item metadata (`id`, `src`, optional `data`), current item, time/duration, media error, playing/buffering state, playback rate, play/pause, seek, item selection and speed controls. The progress UI is a Radix slider with pointer-down pause and conditional resume. The speed dropdown defaults to 0.25–2x options; the quick button group defaults to 0.5/1/1.5/2x. Time displays format as m:ss or h:mm:ss.

The implementation polls the audio element on every animation frame, updating context state including current time. The seek slider inherits keyboard support from Radix and adds Space to toggle playback. The play button labels itself Play/Pause and overlays a loading indicator when the media element is buffering. The provider hardcodes `crossOrigin="anonymous"` on its hidden audio element.

Source constraints:

- The RAF poll is never gated by paused state or document visibility. `useAudioPlayerTime` consumers receive frame-rate updates; because the API object includes changing time-derived state, all context consumers can rerender at that rate too.
- `AudioPlayerButton` discards the promise returned by `player.play`; rejected play/autoplay promises are not handled there. Although `error` is exposed from the audio element, it is polled rather than surfaced as a dedicated error UI.
- Selecting a new `src` under an unchanged item id is ignored: `setActiveItem` returns early for the same id, and `play(item)` treats matching id as the active source.
- The progress slider resumes only on pointer-up; pointer cancellation is not given the matching resume path. It is disabled until duration is finite. Radix provides keyboard seek; Space toggles play/pause.
- `AudioPlayerSpeedButtonGroup` buttons do not set `type="button"`, so embedding the group inside a form may submit it.
- Media decoding, network, URL authorization and CORS govern actual playback. The source includes no playlist navigation, save state or transport-specific persistence.

Flozio fit: good when tied to actual generated speech, recordings or media attached to work. It can compose into a transcript detail or task activity panel. Replace the hosted demo URLs, handle rejected play promises, and avoid subscribing unrelated UI to frame-rate time updates.

## Audio Player Demo (`audio-player-demo`)

Source: `apps/www/registry/elevenlabs-ui/examples/audio-player-demo.tsx` and the exported `exampleTracks` list in the component file.

A responsive card places a scrollable list of ten numbered “II - 00” through “II - 09” tracks beside the player; it stacks on small screens and becomes a 180px-high side-by-side layout at `lg`. Selecting a row plays the remote ElevenLabs Google Cloud MP3; selecting the currently playing row pauses. The player displays selected title, play/pause, elapsed/duration, a seek bar and playback speed. The ten media URLs are remote demo assets, so the example is not self-contained and playback depends on network/CORS and asset availability. Its track list is local fixture state with no persistence, next/previous actions or Flozio data wiring.

## Message (`message`): sender and content variants

Source: `apps/www/registry/elevenlabs-ui/ui/message.tsx`; docs: `apps/www/content/docs/components/message.mdx`.

The file exports `Message`, `MessageContent`, and `MessageAvatar`. `Message` is a full-width aligned row keyed by required `from="user"|"assistant"`: users align right and assistants left. `MessageContent` has a `contained` default with padding/background (primary for user, secondary for assistant) and a `flat` variant that removes the assistant bubble while retaining a secondary user bubble. Together these yield four sender/style combinations. `MessageAvatar` wraps the shared Avatar with a 32px ring, image, and a fallback of the first two name characters or “ME”. The primitives forward their div/avatar attributes; no message semantics, timestamps, actions, streaming or scrolling are included.

Flozio fit: good primitive for a real chat, voice transcript, comments or activity thread. Add sender labels/semantic structure, grouping and lifecycle behavior around it. `MessageAvatar` forces image alt to empty and requires `src`; consumers need to provide accessible speaker naming at a higher level when identity matters.

## Message Demo (`message-demo`)

Source: `apps/www/registry/elevenlabs-ui/examples/message-demo.tsx`.

The max-400px transcript asks “How do I create an agent?” and streams a static account setup answer in 100ms tokens. A local timeout marks the response as streaming after 500ms; while true, a small Orb uses its simulated talking state. `Response` renders markdown/list/link content. The transcript has an overflow-y scroll region, but no auto-scroll-to-latest logic. All answer content and activity timing are local fixture behavior; it is not a model response or actual ElevenLabs session. No explicit live-region semantics are provided for the changing text. Flozio fit: interaction reference only after wiring real message/activity state and scroll/accessibility behavior.

## Conversation (`conversation`): scrolling log, empty state and latest button

Source: `apps/www/registry/elevenlabs-ui/ui/conversation.tsx`; docs: `apps/www/content/docs/components/conversation.mdx`.

Four exported pieces compose the shell. `Conversation` wraps `StickToBottom` from `use-stick-to-bottom`, adds a relative flexing overflow container, sets `role="log"`, and defaults both initial and resize behavior to smooth. `ConversationContent` wraps the library's content component with 16px padding. `ConversationEmptyState` centers an optional icon, title and description; custom children replace that default content. `ConversationScrollButton` reads `isAtBottom` and `scrollToBottom` from context and renders a floating round down-arrow button only when the user is away from the bottom.

The library provides smooth following/resize handling. This component has no message data management, composer, pagination, loading history, or custom motion. It is a useful scroll shell for a chat or transcript. Source constraint: the down-arrow button has no accessible label or hidden text, so consumers must supply one. The wrapper sets role=log but spreads caller props after it, so callers can override the role; verify live announcement behavior for the intended transcript. The scroll button also requires its context.

Flozio fit: good shell for a real conversation panel with follow-latest behavior and an explicit jump-to-latest action. Add input/history/persistence separately and name the icon-only control accessibly.

## Conversation Demo (`conversation-demo`)

Source: `apps/www/registry/elevenlabs-ui/examples/conversation-demo.tsx`.

A 400px card simulates six order-support messages. It starts after 1 second; user messages appear at 800ms intervals, assistant text streams token-by-token every 100ms, and an Orb marks the currently streaming assistant turn with a synthetic talking state. After completion, the assistant Orb is idle. The Conversation shell includes an empty state and conditional jump-to-bottom affordance; the source clears scheduled timers and intervals on unmount. No composer or user action is supplied.

The order number, order date, shipment status and shipping promise are fabricated demo copy. The empty state itself labels the exchange simulated. This is an interaction reference, not a live agent transcript; do not treat the facts or Orb state as Flozio product data. The scroll button is icon-only without an accessible name.

## Response (`response`)

Source: `apps/www/registry/elevenlabs-ui/ui/response.tsx`; docs: `apps/www/content/docs/components/response.mdx`.

A memoized wrapper around `Streamdown` that forwards its props, adds `size-full`, and removes top margin from the first child and bottom margin from the last child. Markdown parsing, streaming treatment and supported blocks come from the external `streamdown` dependency. The component owns no stream, loading or error state. The docs require adding Streamdown's distributed JS files to Tailwind v3 content or v4 `@source` scanning.

A source-level memo issue: the custom comparator checks only `children`. If `className` or another Streamdown prop changes while children remain equal, React skips the update and keeps old props. Flozio fit: good renderer for actual assistant markdown; audit dependency security for untrusted input, configure its styles, and handle its memo comparison and stream lifecycle.

## Response Demo (`response-demo`)

Source: `apps/www/registry/elevenlabs-ui/examples/response-demo.tsx`.

A padded, scrollable pane streams a hard-coded Markdown showcase every 100ms: headings, table, quote, inline/block code, and math. It is a local timer, not a model stream. The demo clears its interval on unmount but has no follow-to-bottom behavior, despite copy describing live scrolling, and no explicit announcement state. Treat it as a formatting reference only.

## Bar Visualizer (`bar-visualizer`): five voice states plus live/demo modes

Source: `apps/www/registry/elevenlabs-ui/ui/bar-visualizer.tsx`; docs: `apps/www/content/docs/components/bar-visualizer.mdx`.

The registry file includes `BarVisualizer`, `useAudioVolume`, `useMultibandVolume`, `useBarAnimator`, `AgentState`, and analyser option types. The visualizer defaults to 15 rounded bars, min/max heights 20/100%, muted rounded container and bottom alignment. Bar heights are clamped from volume × 100 + 5; bars have 8px min/12px max width and 6px gaps. Primary color marks active bars. `connecting` and `initializing` move two highlights inward; `listening` alternates a center highlight and none every 500ms; `thinking` uses a faster 150ms center pulse; `speaking` highlights all bars. `demo=true` adds random/noisy sine-derived bar levels for listening/speaking. In real mode, `useMultibandVolume` analyzes the passed MediaStream; `useAudioVolume` exposes a broader RMS-like level hook.

Source findings that affect adaptation:

- `loPass`/`hiPass` are used as indices into analyser frequency bins, not converted from hertz, despite the names/comments/docs suggesting frequency cutoffs. Their actual frequency varies with sample rate and FFT size.
- `demo=true` does not bypass `useMultibandVolume`; if a stream is also passed, it still creates an analyser and AudioContext while showing fake data.
- The hooks and state animator schedule requestAnimationFrame continuously, including static/single-sequence states; no reduced-motion or hidden-tab pause exists.
- The memo comparison omits ordinary forwarded props and event handlers, so changing an aria prop, title, or handler alone may not update the component.
- Bars have no textual agent state or explicit decorative accessibility marking. Supply a text label/state alongside them.

Flozio fit: good when a real MediaStream and application state machine drive it. It can show microphone or voice-agent state near call controls. Keep demo mode clearly illustrative and validate frequency-band units if bands must correspond to named audio ranges.

## Bar Visualizer Demo (`bar-visualizer-demo`)

Source: `apps/www/registry/elevenlabs-ui/examples/bar-visualizer-demo.tsx`.

A card starts in Listening state with `demo=true`, 20 bars, 15–90% heights and a 160px visualization area. Five buttons change the local state to Connecting, Initializing, Listening, Speaking or Thinking. There is no microphone/MediaStream: every level is synthetic. Use it to compare state animation vocabulary only; it is not evidence of live frequency data.

## Matrix (`matrix`): static, animated and VU dot-grid flavors

Source: `apps/www/registry/elevenlabs-ui/ui/matrix.tsx`; docs: `apps/www/content/docs/components/matrix.mdx`.

The component renders a requested rows×columns SVG grid of circular dots with radial active/inactive gradients. Defaults: 10px cells, 2px gaps, 12fps, autoplay and looping, currentColor for on and muted-foreground for off, brightness 1. `Frame` is a 2D brightness array; dimensions are padded/truncated to requested rows/columns. `pattern` is static and suppresses autoplay. `frames` animate through an elapsed-time accumulator and can stop at the last frame with `loop=false`; `onFrame` receives indices. `mode="vu"` converts normalized `levels` to seven-row columns. Presets include digits 0–9, two chevrons, a 12-frame loader, 16-frame pulse, 24-frame wave, and a snake traversal, plus the `vu()` helper.

Frame changes update dot opacity over 300ms; active dots also scale to 1.1 and use a blur glow. The component has an `ariaLabel`, role=img, and sets `aria-live=polite` for animated frames. That creates a serious source-level accessibility concern at higher frame rates. Other findings: all SVG gradient/filter IDs are fixed across instances, so multi-matrix layouts duplicate IDs; the “off” gradient references `--muted-foreground` directly, ignoring the `palette.off` value assigned as `--matrix-off`; no reduced-motion/pause prop exists; and VU values under 1/7 result in no lit cells due integer height flooring. Recreated `frames` identities reset playback.

Flozio fit: good for an intentional status/loading accent, retro dashboard element or real-level VU meter. Keep grids small, motion purposeful, and provide an overall accessible state rather than announcing each animated frame.

## Matrix Demo (`matrix-demo`)

Source: `apps/www/registry/elevenlabs-ui/examples/matrix-demo.tsx`.

Nine 7×7 matrices form a centered 3×3 composition. It loops through individual preset animations, a focused central twin-bar mark, expansion across the grid, a unified radial wave, collapse, and a burst back to individual sequences. Phase durations are 4s, 2s, 2.5s, 4s, 2.5s and 0.8s. Expansion/collapse use 2.5s requestAnimationFrame progress; unified wave changes every 50ms. The central mark is an ElevenLabs-like source fixture, not Flozio branding.

There are no controls or pause/reduced-motion option. Each tile has a generic “Matrix N” label and animated role=img live-region behavior, potentially producing excessive announcements across nine instances. Treat as a high-motion branded composition reference, not product behavior.

## Voice Picker (`voice-picker`): searchable catalog and preview flavors

Source: `apps/www/registry/elevenlabs-ui/ui/voice-picker.tsx`; docs: `apps/www/content/docs/components/voice-picker.mdx`.

The exported `VoicePicker` takes `ElevenLabs.Voice[]`, optional selected voice ID/callback, placeholder and controlled/uncontrolled popover state. The outline combobox trigger displays a selected voice name with an Orb. The popover contains a Command search/list; each row shows a voice Orb, name and accent/gender/age labels, plus a selection check. If `previewUrl` exists, clicking the Orb region plays or pauses that remote sample through a nested `AudioPlayerProvider`; its Orb switches to the synthetic talking preset during playback. It also exports `VoicePickerItem`.

Source mismatches and limitations:

- Although docs claim controlled and uncontrolled selected-value use, the component has no internal selected ID. Without `value` updated by the parent, selection does not persist or appear in the trigger.
- Search keyword extraction reads `labels.description` and `labels["use case"]`; the pinned example uses top-level `description`, `labels.descriptive`, and `labels.use_case`. Those example fields are not searchable. Name/accent/gender/age remain searchable.
- Preview is a hover/click `div`, not a keyboard-focusable button; there is no accessible play/pause label. Without a preview URL, the orb still looks clickable but does nothing.
- The selected trigger runs an Orb in `thinking` state continuously, which can imply work is happening and adds WebGL/RAF overhead. Each picker has a separate audio provider. Playback errors are not surfaced.
- Docs show snake_case SDK fields while component source accesses camelCase (`voiceId`, `previewUrl`). Check the actual SDK type/version rather than copying the docs sample verbatim.

Flozio fit: conditional. It can support a real voice/persona setup flow with searchable profiles and sample auditioning, after selection semantics, keyboard accessibility and honest preview state are fixed. Avoid an always-thinking ornament and show metadata from actual catalog records.

## Voice Picker Demo (`voice-picker-demo`)

Source: `apps/www/registry/elevenlabs-ui/examples/voice-picker-demo.tsx`.

A max-512px controlled picker begins with Rachel selected and popover closed. Three hard-coded premade voices use remote ElevenLabs MP3 preview URLs. Selecting a row updates local state and explicitly keeps the popover open; preview is a separate click on the Orb region. It does not fetch the catalog or call an API. The controlled demo masks the component's missing uncontrolled selected-value state. Remote assets depend on network/CORS; the pattern is a reference for auditioning authorized catalog voices, not a production catalog integration.

## Voice Button (`voice-button`): five states and two layouts

Source: `apps/www/registry/elevenlabs-ui/ui/voice-button.tsx`; docs: `apps/www/content/docs/components/voice-button.mdx`.

The controlled button has `idle`, `recording`, `processing`, `success` and `error` states. It supports standard/default, small, large and icon layouts, with optional label, trailing shortcut display or idle icon. A compact 96×20px LiveWaveform appears in recording, processing and temporary feedback states. Recording passes `active=true` to LiveWaveform, which requests microphone access and draws real input levels; processing/success show its synthetic processing animation. Success/error display a check/X overlay for 1500ms by default. The component itself only invokes `onClick` then `onPress`; parent code owns all state and audio workflow.

Key distinction: it is not a recorder and exposes no microphone stream, saved audio, transcription or LiveWaveform error/stream callbacks. Mic permission errors therefore do not reach the parent. The default aria-label is the static “Voice Button” (caller props can override it), not the visible label/current state. The displayed shortcut is not registered by this component. Despite docs promising automatic return to idle, the local feedback timer only hides the icon; it does not change controlled state. Parent must transition state itself.

Flozio fit: conditional as the stateful control for an actual press-to-speak flow, only after parent implements capture, error handling, state reset and accessible dynamic labeling. Do not represent the waveform as saved/processed audio.

## Voice Button Demo (`voice-button-demo`)

Source: `apps/www/registry/elevenlabs-ui/examples/voice-button-demo.tsx`.

A centered 180px “Voice” button shows a shortcut and locally cycles idle → recording → processing → success → idle. Recording activates actual mic visualization; no audio is captured or sent. Processing/success are timeouts and synthetic waveform. A window-level Alt+Space handler can trigger the action globally, including while focus is in a text field; the displayed Option+Space glyph is platform-specific. Nested timeouts are not canceled on unmount. This demonstrates states, not voice capture. Production adaptation needs scoped shortcut handling, timeout cleanup, stream/error handling and actual audio workflow.

## Conversation Bar (`conversation-bar`): connected voice controls and text fallback

Source: `apps/www/registry/elevenlabs-ui/ui/conversation-bar.tsx`; docs: `apps/www/content/docs/components/conversation-bar.mdx`.

This integration UI requires `@elevenlabs/react` conversation hooks and an enclosing `ConversationProvider`. It accepts an agent ID and composes a mic waveform/status panel, mute toggle, keyboard-composer disclosure, connect/end control, and expanding textarea/send action. `startSession` is called with WebRTC. Text changes send contextual updates while connected; Enter sends the message and clears the input, Shift+Enter preserves a newline. `onSendMessage` is the one implemented callback. Disconnected/error show a Customer Support placeholder; connected/unmuted displays live mic visualization; connecting displays synthetic processing motion.

Important source/docs mismatch: docs show `onConnect`, `onDisconnect`, `onError`, and `onMessage`, but those props are not declared or consumed. Only `onSendMessage` is supported. Other implementation risks: it calls getUserMedia before `startSession` but does not pass that stream to the hook (SDK may acquire another); unmount stops only the local stream and does not end the SDK session; startSession is not awaited so async failure escapes the catch; mic/start errors are logged only; and composer contextual updates fire every keystroke without debounce. The icon-only mic, keyboard, hangup and send controls have no explicit accessible labels; disclosure uses aria-pressed rather than aria-expanded. `connecting` can be ended; other SDK transitional statuses may leave a hangup icon whose handler does nothing.

Flozio fit: conditional as a real connected voice control scaffold. First verify actual SDK lifecycle/capture behavior, end the session during teardown, reconcile props, surface errors, debounce updates and label controls. The UI itself does not show transcript history.

## Conversation Bar Demo (`conversation-bar-demo`)

Source: `apps/www/registry/elevenlabs-ui/examples/conversation-bar-demo.tsx`.

Wraps the bar in `ConversationProvider` and passes `NEXT_PUBLIC_ELEVENLABS_AGENT_ID`. It has no offline/sample fallback; a missing environment value still passes runtime `undefined` despite the TypeScript non-null assertion. A configured agent, service access and microphone permission are needed for meaningful operation. Do not put private API secrets in a public env variable; the documented value is an agent identifier.

## Mic Selector (`mic-selector`): device, permission, preview and mute flavors

Source: `apps/www/registry/elevenlabs-ui/ui/mic-selector.tsx`; docs: `apps/www/content/docs/components/mic-selector.mdx`.

The component exports `MicSelector`, `useAudioDevices` and `AudioDevice`. The selector is a compact device-label dropdown with mute icon, selected checkmark, and a live waveform preview while its menu is open and unmuted. The hook first enumerates audio inputs, cleans labels, and listens for devicechange. Opening the menu requests microphone permission if needed, stops the temporary stream and re-enumerates to reveal labels. Device and mute can each be controlled or internal; first enumerated device auto-selects when none is selected.

Critical semantics: mute only gates this component's preview and changes a boolean/callback; it does not mute the caller's active stream. Consumers must apply it to the actual call/recording. The preview opens a separate LiveWaveform stream instead of sharing capture. Other source edges: permission state is not reset on revocation; a disappeared selected device falls back visually but value can stay stale; empty controlled value auto-selects first device; devicechange setup assumes mediaDevices exists; parenthetical label cleanup may strip meaningful text. Preview errors are swallowed inside LiveWaveform and there is no error prop on MicSelector.

Flozio fit: good scaffold for mic selection and pre-call preview, provided the consumer connects mute/device changes to the actual session stream and handles permission/device loss explicitly.

## Mic Selector Demo (`mic-selector-demo`)

Source: `apps/www/registry/elevenlabs-ui/examples/mic-selector-demo.tsx`.

A responsive local recorder card uses MicSelector, scrolling waveform, record/stop/play/pause/delete buttons and status text. It obtains a stream for MediaRecorder and the waveform independently obtains a second stream during recording. Recording is kept in a WebM Blob and played through a Blob URL. The code never revokes that URL; playback promise errors are unhandled, and a MediaRecorder-constructor failure after stream acquisition can leak the stream. Unmount stops the recorder and pauses audio but does not explicitly revoke the playback URL. No upload, transcription or persistence exists. This is a browser-only recording pattern; share one stream and complete resource cleanup before production use.

## Transcript Viewer (`transcript-viewer`) and supporting hook

Source: `apps/www/registry/elevenlabs-ui/ui/transcript-viewer.tsx`; docs: `apps/www/content/docs/components/transcript-viewer.mdx`; supporting behavior is implemented in `apps/www/registry/elevenlabs-ui/hooks/use-transcript-viewer.ts` (hashes and bundled demo asset hashes recorded in `catalog.json`).

The component exports container, word list/custom word, audio element, play/pause button, scrub bar, provider/context hook and the alignment type. It composes character-alignment data into timed words and whitespace gaps; spoken words turn foreground, future words stay muted, and current word receives primary fill. `hideAudioTags=true` discards bracketed ElevenLabs tags. Audio playback and timeline context provide time/duration/current word, play/pause, scrubbing, seek-to-time and seek-to-word; custom segment composition and word/gap renderers are available. Playback time is synchronized by media events plus an RAF loop. The demo’s MP3 and alignment JSON are local pinned repo assets.

Scope/package mismatch: the registry item delivers only `ui/transcript-viewer.tsx`, but this imports `hooks/use-transcript-viewer.ts`; its manifest entry is a separate `registry:hook`, and the component registryDependencies do not include it. Installation docs omit it. Copying/installing just the component is incomplete. The hook result/docs also disagree: docs say context exposes `alignment`, but the return value does not. `audioType` is required in TypeScript even though it has a default and docs call it optional. TranscriptViewerAudio sets controls=false but adds no hidden/screen-reader-only styling; the demo itself supplies `sr-only`.

Other source constraints: RAF time state is published every frame through context and can rerender the full word list at frame rate; play ignores its promise; word spans are not clickable despite exposing seekToWord; scrub bar is pointer-only and its slider has no tabIndex/keyboard support; no auto-scroll follows the current word. Character alignment expects valid ordered arrays; missing timestamps default to zero/start and malformed hidden bracket tags can discard trailing text. There is no audio error UI.

Flozio fit: strong for real voice notes, call transcripts, generated speech or task audio with time-aligned words, after fixing installation packaging, errors, keyboard seeking and render frequency.

## Transcript Viewer Demo (`transcript-viewer-demo`)

Source: `apps/www/registry/elevenlabs-ui/examples/transcript-viewer-demo.tsx`; bundled assets: `apps/www/public/sounds/transcript-viewer/transcript-viewer-audio.mp3` and `transcript-viewer-alignment.json`.

Fetches the local alignment JSON on mount while showing skeleton rows, then pairs it with a local MP3. The play button is disabled until alignment arrives; playback highlights aligned words and a scrub bar shows elapsed/remaining time. There is no word-click seek. Fetch status/errors and unmount cancellation are not handled, so a failed request leaves the skeleton. Treat this as an actual local-media demo fixture, but don't assume its alignment is runtime validated.

## Scrub Bar (`scrub-bar`): controlled timeline parts

Source: `apps/www/registry/elevenlabs-ui/ui/scrub-bar.tsx`; docs: `apps/www/content/docs/components/scrub-bar.mdx`.

The file exports five compound parts: context `ScrubBarContainer`, pointer-driven `ScrubBarTrack`, Progress-backed fill, positioned `ScrubBarThumb`, and `ScrubBarTimeLabel`. The consumer supplies duration/current value and receives scrub/start/end callbacks. Pointer x maps to a clamped time; the track provides role=slider and aria-valuemin/max/now. Time defaults to mm:ss; Progress follows raw value/duration and track/thumb styles compose into the desired layout.

Source limitations: slider has no tabIndex, keyboard handlers or accessible name. Global pointermove/up listeners are installed on pointerdown and only removed on pointerup; pointercancel or unmount can strand them. There is no pointer capture/id check. Track clamps aria value but the context progress itself is unbounded, so invalid values move fill/thumb outside track. Zero-width track may yield NaN. Nested Progress inside role=slider can expose duplicate semantics. Long media needs a caller formatter for hours.

Flozio fit: good controlled seek strip after keyboard operation, accessible naming, clamping and pointer-cancel/unmount cleanup are added. It does not own media playback.

## Scrub Bar Demo (`scrub-bar-demo`)

Source: `apps/www/registry/elevenlabs-ui/examples/scrub-bar-demo.tsx`.

Centered max-384px abstract 100-second timeline beginning at 0:30, with elapsed/duration labels and a drag thumb. No media is connected. A local `isScrubbing` flag is reflected as `data-scrubbing` but no style uses it, so the demo has no explicit drag-state visual. Treat as a controlled layout fixture; wire actual time and add keyboard and accessibility behavior.

## Speech Input (`speech-input`): partial/final transcript compound control

Source: `apps/www/registry/elevenlabs-ui/ui/speech-input.tsx`; supporting hook: `apps/www/registry/elevenlabs-ui/hooks/use-scribe.ts` (reviewed separately in the hook record and analyzed here as its implementation dependency).

The component exports `SpeechInput`, `SpeechInputRecordButton`, `SpeechInputPreview`, `SpeechInputCancelButton`, `useSpeechInput` and `SpeechInputData`. It composes into a mic/stop button, a compact horizontally masked transcript preview and cancel action. It obtains a short-lived Scribe token through caller `getToken`, connects through `useScribe`, and emits partial/committed combined data via callbacks. Model, language, VAD and microphone options pass into the hook. Sizes are default/sm/lg; child order controls layout.

The state visuals cover idle, connecting, connected/transcribing and error. Connecting shows a skeleton and disables record; active shows stop, text preview and cancel. Root shadow appears when connected; preview width and button/cancel transitions are around 200ms. The preview is aria-hidden when inactive, but has no aria-live while recording. Errors are only callbacks/context; there is no built-in message. Cancel is hidden/inert until connected, so it cannot cancel an in-progress connection from the provided controls.

A public API mismatch: SpeechInput exposes `audioFormat` and `sampleRate` for manual-audio mode, but it always defaults `microphone` to an object. Passing `microphone={undefined}` activates that default; manual mode therefore cannot be chosen via the normal typed props. Manual `sendAudio`/`commit` are not exposed on its context. Other limitations: committed transcript callback arrays are mutable references; text chunks are joined with spaces/trimmed; the root doesn't spread generic div props; transcript insertion/persistence is consumer-owned.

Flozio fit: strong for dictating task details, notes, comments or prompts when the server issues short-lived tokens. Add accessible live transcript/error behavior, allow cancel while connecting, choose insertion semantics, and fix or remove the unreachable manual mode API.

## Speech Input Demo (`speech-input-demo`)

Source: `apps/www/registry/elevenlabs-ui/examples/speech-input-demo.tsx`; token helper: `apps/www/registry/elevenlabs-ui/blocks/realtime-transcriber-01/actions/get-scribe-token.ts`.

Shows three real-service layouts: right and left controls in textareas, and controls beside a title input. Each snapshots the input value at start, replaces it with snapshot plus the current partial/final transcript, and restores the snapshot on cancel. Errors go to sonner toast. The demo imports the token server action from another registry block and imports sonner, neither of which is declared as a speech-input-demo dependency, so the example is not self-contained. It requires server ELEVENLABS_API_KEY and the Scribe endpoint, with no offline fallback. It does not preserve selection/cursor position or edits made during recording.

## `use-scribe` hook (registry hook; source reviewed alongside Speech Input)

Source: `apps/www/registry/elevenlabs-ui/hooks/use-scribe.ts`.

Wraps `@elevenlabs/client` Scribe realtime events. Supports microphone or manual base64 audio, connection/status, VAD/language/model settings, partial and committed (optionally timestamped) segments, send/commit/clear/getConnection, autoConnect and specific auth/quota/rate/audio/session error callbacks. It installs connection listeners for session start, transcript, error and close events and disconnects during cleanup.

Two notable defects: error-category handlers set `status="error"` and invoke the specific callback but leave `connectionRef` intact; another `connect()` warns “Already connected” and returns, so retry is blocked until a close or explicit disconnect. Those handlers also do not invoke generic `onError`, contrary to the source comment. Additionally, the disconnect cleanup depends on callback identity, so an unstable `onDisconnect` function can close the session during rerender; `||` option merging prevents explicit zero thresholds; and manual mode requires microphone falsy plus both audioFormat/sampleRate, which SpeechInput's default microphone prevents through its typed API. Token creation remains the caller's secure server responsibility.

## `use-mobile` hook

Source: `apps/www/registry/elevenlabs-ui/hooks/use-mobile.ts`.

Exports `useIsMobile()`: a client effect watches the media query `(max-width: 767px)`, initializes from `window.innerWidth < 768`, and returns a boolean. During SSR/first render, undefined is coerced to false. The breakpoint is fixed at 768px and there is no custom threshold or tablet state. It uses modern MediaQueryList addEventListener APIs and reads window width in the listener instead of event.matches.

Flozio fit: only use for behavior that CSS cannot handle; use responsive CSS for visual layout. Account for the initial false value if server-rendered markup depends on the result.

## `use-transcript-viewer` hook

Source: `apps/www/registry/elevenlabs-ui/hooks/use-transcript-viewer.ts`.

The hook transforms character-aligned text/timing arrays into word and whitespace-gap segments, optionally removes bracketed audio tags, tracks current/spoken/unspoken word segments, and controls a hidden/consumer-rendered HTMLAudioElement. It supports custom segment composition, callbacks, play/pause, seeking by time or word, scrub pause/resume, and duration/currentTime state.

Source-level timing edge: forward progression can select the next word before its start during an inter-word gap because the branch checks only that currentTime is before the next word's end. Seeking into a gap can keep the previous word highlighted because a no-match doesn't clear currentWordIndex. It assumes ordered valid timestamps; missing arrays collapse word timing to zero. Current time updates React state every animation frame and can rerender the consumer tree. `play()` ignores the media promise; alignments changing by object identity reset playback bookkeeping. Hook result omits `alignment`, despite component docs claiming the context exposes it. Validate/sort data, correct gap transition semantics, throttle expensive renders and surface playback errors for Flozio use.


## Speaker 01 block (`speaker-01`)

Source: `apps/www/registry/elevenlabs-ui/blocks/speaker-01/components/speaker.tsx` plus the page wrapper. `Speaker` exposes only `className`; it installs its own AudioPlayerProvider and composes the registry AudioPlayer, Waveform, Orb, Button, and Card with lucide icons and Next Link. The page is a ten-track audio-deck demo using the official remote MP3 sample URLs and “ElevenMusic” attribution.

The visual is a compact rounded deck: current track/credit; ambience and playlist icon actions; a long, horizontally translated waveform with elapsed/progress/duration; previous/play/next; two circular seeded Orbs; and a 70% default volume control. It decodes audio through OfflineAudioContext, samples 600 waveform bars, and animates the waveform transform against media currentTime. Mouse and touch scrubbing pause playback, seek, emit short filtered scratch snippets, then resume; velocity adds inertial motion with 0.92 friction. The Web Audio graph includes a dry path plus convolver, delay/feedback and filters feeding a compressor/analyser. Ambience changes ramp gains, delay and filter parameters over 0.5s. Both Orbs use analyser bins in manual mode. A MutationObserver follows the root `.dark` class.

No published visual flavors or public configuration API beyond `className`: tracks, names, artist text, seeds, bar count, palette, and effect graph are fixed. Flozio fit is conditional for real user-provided instructional audio or a voice-note preview after making tracks configurable and controls accessible. Avoid presenting sample tracks as Flozio content or using the Orbs as proof of agent activity.

Source-derived limits: module-global playback/volume/theme data can couple multiple instances; a fixed `.waveform-container` query can bind the wrong instance; no reduced-motion/visibility pause; audio context, graph and decoded assets are not disposed on unmount; fetch/decode is uncancelled and has no HTTP status check; resize is measured only once; scratch audio bypasses the player gain/effects path. The volume control is a non-focusable mouse/click div with no slider semantics, and icon-only actions have no explicit accessible labels. Scrubbing has separate mouse/touch handling with no cancel/unmount cleanup for listeners or momentum RAF. Evidence is pinned source and its declared official sample assets; no live run was performed.


## Transcriber block (`transcriber-01`)

Source: block client page plus `actions/transcribe.ts`. This is a fixed English Scribe v1 recording demo, not a reusable prop-driven component. The card switches a 128px visualization between LiveWaveform mic capture, a processing waveform, transcript/error output in ScrollArea + Streamdown, and an elapsed service-time label. Footer Record/Stop control advertises Alt+Space; a copy icon appears for successful transcript. Input uses getUserMedia with echo cancellation/noise suppression/auto-gain and MediaRecorder webm/opus where supported. On stop it builds a File, posts via a Next server action using the ElevenLabs SDK, buffers the file and calls `speechToText.convert({modelId:'scribe_v1', languageCode:'en'})`; returned text and request duration are displayed.

No flavors or public props are published. Specific Flozio fit: deliberate voice-note/task-description capture where the user expects server transcription. Do not imply an always-on mic or offline mode; audio is sent to the configured ElevenLabs service.

Source-derived limits: no pending permission state or guard against repeated starts while getUserMedia resolves; every recording failure is mislabeled as microphone permission denied; unsupported MediaRecorder fallback still requests `audio/webm`; global Alt+Space prevents default in all contexts and can toggle unexpectedly; transcript/recording/processing statuses lack live announcement; clipboard failure is unhandled; the server action has no visible upload size/duration or caller authorization limit and returns error text; entire audio file is buffered; late permission resolution/unmount is unguarded; Streamdown interprets recognized text as Markdown. No runtime was exercised.


## Realtime Transcriber block (`realtime-transcriber-01`)

Source: page, `actions/get-scribe-token.ts`, and `components/language-selector.tsx`. This full-page block centers a searchable language selector (Auto-detect plus 57 hard-coded codes), Start Transcribing action and provider badge over layered cyan/purple/orange/green bottom glows. On connection it shows partial/final transcript, a fixed bottom Stop action, and a copy icon after final text. Partial transcript is dimmer; newly appended characters individually clear a 3.5px blur and fade in over 500ms with 12ms stagger. Aura fades over 300ms while layers pulse 4s, glow/drift 5s and shimmer 8s infinitely. No reduced-motion branch.

Start retrieves a short-lived token server-side from ElevenLabs `/v1/single-use-token/realtime_scribe`, then connects local `useScribe` using `scribe_v2_realtime`, mic settings echoCancellation=false/noiseSuppression=false/autoGainControl=true, and chosen language or null for auto-detect. Partial/final text is combined locally; Cmd/Ctrl+K toggles except in input/textarea. Start/end/error chimes preload from official remote MP3 URLs. A latency array is collected but never rendered; it estimates delay from a 100ms interval rather than provider chunk timestamps. No configurable component API or published flavor is provided.

Flozio fit is conditional for deliberate, full-page voice capture with language choice and immediate text feedback. The interaction pattern is useful, but the ambient visual treatment is a strong, fixed full-viewport layer. Require explicit consent, service-backed server tokens, visible status/errors, lifecycle cleanup and reduced-motion support before adaptation.

Source-derived limits: active Scribe connection has no unmount cleanup; token fetch cannot be aborted; error state returns connection state to idle, while transcript/error rendering requires connected, so an error can be hidden. Disconnect clears transcript. Shortcut ignores input/textarea but not contenteditable. `useScribe` source does not route categorized event failures through the generic `onError` used here. No live server/API behavior was exercised.


## Voice Chat 01 block (`voice-chat-01`)

Source: one page file; `Page` wraps `VoiceChat01` in the ElevenLabs ConversationProvider. A 380px card contains an agent/status header with a small manual-volume Orb and connection dot, scrollable chat/empty state, assistant Orb avatars and copy action, then single-line text composer with send and voice call buttons. The hard-coded label is Customer Support; agent ID comes from `NEXT_PUBLIC_ELEVENLABS_AGENT_ID`. Text mode opens a WebSocket; voice mode starts WebRTC. SDK callbacks append messages. A local getUserMedia call surfaces NotAllowedError; status and assistant avatar use ShimmeringText/Orb effects, with synthetic `agentState="talking"` for the last assistant message while connected. No flavors or props are exposed.

Flozio fit: candidate compact support/assistant chat when there is an actual connected agent, with text fallback and optional deliberate voice call. Do not carry over the demo identity or claim agent speech from the synthetic avatar status.

Source limits: `startSession` and `sendUserMessage` are not awaited, so text sends can race session setup and async failures bypass local catches. Voice mode pre-acquires a MediaStream but does not pass it to `startSession` (which independently requests WebRTC), likely creating redundant mic capture. SDK onError only logs; provider error status displays the generic disconnected hint. Voice mode clears messages on connect/disconnect. Messages/status lack live announcements; input has no explicit label; clipboard errors and its two-second timeout cleanup are unhandled. No message persistence, timestamps, in-flight-send feedback or reduced-motion branch. No live service behavior was observed.


## Voice Chat 02 block (`voice-chat-02`)

Source: one page file. A centered 400px card places a 128px inset-circle manual audio-reactive Orb above a fixed Customer Support name, animated status/error line, and round start/loading/end phone action. Framer Motion swaps status copy with 10px vertical fades, transitions the status dot, spins a loader one turn per second, and scales phone icons in. No reduced-motion path or props/flavors. It uses WebRTC and the public agent ID env.

Flozio fit: candidate as a contained, one-action voice assistant call control with a real agent and truthful mic/speaker activity.

Source limits: the block calls getUserMedia merely to test permission but discards the acquired MediaStream without stopping its tracks; SDK `startSession` then separately establishes WebRTC, risking leaked/duplicate microphone capture. `startSession` is not awaited, so errors bypass its catch. Only NotAllowedError has visible detail, while other failures only log. The icon-only call control lacks accessible name; status lacks aria-live. No block-level endSession unmount cleanup is present. No live runtime was exercised.


## Voice Chat 03 block (`voice-chat-03`)

Source: one page file. The 600px card gives a scrollable transcript with Orb empty state, user/assistant Message + Response rows, assistant Orb avatar and copy button, bottom-pinned ConversationBar, and a scroll-to-bottom button offset above the bar. Parent uses `useConversation` to append SDK messages and clears messages on connect/disconnect. The current ConversationBar source does implement `onSendMessage`; it sends through its SDK control and then calls this callback, which appends the user's message locally. No separate block-level animation or props/flavors.

Flozio fit: candidate combined text/voice assistant transcript panel when ConversationBar's call controls and real agent service are appropriate. The bar itself has separate API/limitations documented under its own source record.

Source-derived limits: parent clears history on connection changes; it does not surface connection/error status, relying on ConversationBar internals. New messages lack live announcements. Clipboard promise and 2s copied-state timeout cleanup are unhandled. Assistant Orb is decorative, not linked to output speech. Fixed 600px height needs an adequate host. No live agent run.


## Music Player 01 block (`music-player-01`)

Source: one page. A responsive Card combines scrollable fixed exampleTracks list with active track title and AudioPlayer transport/time/progress. At `lg`, 180px-high horizontal split with 16rem muted playlist; below that it stacks and the playlist gets a 12rem viewport. Selecting a track calls provider.play with its id/src/data; selecting the active playing track pauses. Active row uses secondary fill and play/pause icon; play icon otherwise appears on hover. No props or published flavors; no item is preselected.

Flozio fit: candidate compact real audio catalog/player for tutorials or user audio, provided track data and appropriate content are supplied.

Source limits: fixed sample playlist, no prop-driven data, no explicit selected/pressed semantic or spoken pause/play action, and no block-level loading/playback error state. Small-height screens may scroll the short playlist. Evidence is source only; no media was played.


## Music Player 02 block (`music-player-02`)

Source: one page. Minimal Card with title, AudioPlayerButton, elapsed/progress/duration. It pins `exampleTracks[9]`, the tenth sample, and passes that item directly to the button; title shows active provider data or fallback track name. No artwork, playlist, props, or variants. Motion and media state are delegated to shared AudioPlayer.

Flozio fit: candidate minimal inline player for one real audio attachment/tutorial. Supply actual track data and a meaningful accessible label; don't ship the sample content. There is no block-level error/loading treatment and no media was played during review.


## Voice Form 01 block (`voice-form-01`)

Source: page, `schema.ts`, and `actions/voice-to-form.ts`. A Card labeled Voice Fill has a header VoiceButton and responsive First Name/Last Name fields; each Zod constraint requires at least two characters. VoiceButton states are idle/recording/processing/success/error. Client captures webm/opus audio with echo cancellation, noise suppression and auto gain, then posts it to a server action. The action transcribes with ElevenLabs Scribe v1/en, then sends the transcript to AI SDK `generateObject` using `xai/grok-4-fast-non-reasoning` against the partial name schema; extracted nonempty values are set with validation. No props or variants.

Flozio fit is conditional for a short, bounded form where voice input is optional and extracted fields are reviewed before use. Audio and transcript go to third-party transcription/extraction services, so obtain explicit consent and provide privacy handling.

Source limits: rendered form has no submit control and submit only console.logs; no extraction provenance/confirmation/undo; missing keys, empty transcript and caught server errors all return `{data:{}}` without a visible explanation. Any mic/recorder error says permission denied; fallback MIME may be unsupported; no permission-pending/duplicate-start/size/duration guard. Success timeout is not cleaned. No persistence action and no live announcement of filled fields. This is a demo, not a production voice form.


## Voice Nav 01 block (`voice-nav-01`)

Source: page and `actions/voice-to-site.ts`. A nested card has Voice Navigation heading/example, VoiceButton and an iframe defaulting to `https://elevenlabs.io/docs`, filling `calc(100vh - 180px)`. VoiceButton records webm/opus, server action transcribes with Scribe v1 English, fetches `https://elevenlabs.io/docs/sitemap.xml`, and sends the transcript plus every extracted URL to AI SDK `generateObject` (`xai/grok-4-fast-non-reasoning`) for URL selection; the result becomes iframe src. No props/flavors.

Flozio fit: reject as shipped because it is vendor-docs-specific and lets unvalidated model-selected URL control an iframe. A voice navigation concept can only be adapted using a strict internal route allowlist and confirmation as needed.

Source-derived limits: sitemap response status, XML parsing, timeout, size and caching are not handled; prompt repeats all URLs. Model schema validates only string, not membership/origin, and iframe target is untrusted. Errors in server action become empty data with no visible error. Marketing copy implies general websites although only ElevenLabs docs sitemap is searched; arbitrary sites may also refuse iframe embedding. Audio/transcript traverse both ElevenLabs and model provider without visible privacy/retention/limits. Generic mic errors are mislabeled permission denied; success state is not reset; late permission resolution is not guarded. No live service or iframe run.


## Pong 01 block (`pong-01`)

Source: `page.tsx`, PongGame, PlayerIndicator, GameEngine, SoundManager, and server `actions.ts`. The visual is a retro LED Matrix: 21×7 field with player/AI paddles, ball and 3-position fading trail; two 5×7 numeric scores; four-digit player count; title/game-over patterns and instructions. One player competes against a predictive AI. ArrowUp/Down move, Space starts/restarts, P pauses. GameEngine clamps RAF delta to 0.1s, paddle hit speed grows ×1.08 up to 0.4, first to 3 wins, AI estimates intercept with random error 1.2 and reaction speed 0.14. Five remote MP3 sound cues play at volume 0.3. A random client id sends Redis heartbeat every 5s; entries older than 10s are removed and current sorted-set count shown.

Flozio fit: reject for product UI; it is a vendor novelty game and its live-user number is not a Flozio workflow. Could only be intentionally rebuilt as an event easter egg, without unsupported metrics.

Source limits: keyboard handlers are global and suppress arrow/space/P anywhere; no touch/on-screen controls, focus gating or gameplay alternative. Countdown state is declared but unreachable; paused game loop continues scheduling/React updates until handler cancels it. Player IDs are random client-side and heartbeat has no visible authentication/rate limit or explicit leave; stale records expire. Redis is required and instantiated at module scope with non-null env assertions. Matrix field has no equivalent textual game-state announcement; no reduced-motion mode. Audio singleton preloads remote sounds and swallows playback errors. No play or Redis request was executed.


## Shared utility and styles reconciliation

The source checkout contains `apps/www/registry/elevenlabs-ui/lib/utils.ts`, a 172-byte `cn(...inputs)` wrapper around `clsx` then `tailwind-merge`; it is imported by vendor UI source. I recorded it as a supporting source library, not a published registry item: `registry-lib.ts` has an empty `lib` array. The `index` and `style` registry style records are identical metadata with `class-variance-authority`/`lucide-react`, `tw-animate-css`, a `utils` registry dependency, empty `cssVars`, and no files. There are no style source payloads/flavor differences. The style-to-utils dependency is an install/packaging gap because no standalone registry utils item is published.
