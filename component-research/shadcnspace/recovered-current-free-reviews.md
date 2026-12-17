# Recovered current free source reviews

Retrieved directly from the official registry on 2026-10-28 at `https://shadcnspace.com/r/<id>.json`. Each entry's item file path, SHA-256, byte count, dependencies, and registry dependencies are recorded in `catalog.json`. These are current-registry source snapshots, not pinned repository files. All reviews below are source-inferred; none were live-verified. Each recovered entry is one published registry item with no alternate flavor exposed in its payload.

## animation-01 — Book Page Curl

One 224×320 logical book cover, rendered as a live geometric page fold: source clips the visible cover and reflected flap to polygons, applies a reflection matrix, and derives two gradient shadows from pointer coordinates. Pointer capture supports drag; a release beyond half the cover width opens/closes, while keyboard Enter/Space toggles and arrows settle to either state. A hover hint and 700ms idle teaser run only before interaction; reduced motion disables that teaser and settles in 200ms instead of the 700ms turn. `book` optionally supplies title, tagline, credit, genre, gradient, and excerpt; the default is fictional sample copy. Uses React and Motion plus local `cn`, no media assets. The stage scales at small breakpoints, but its logical book ratio remains fixed. Useful as a source/document reveal only if the content is real; it is not a general page transition.

## card-21 — Vendor comparison

A two-column comparison table contrasts “other tools” and a branded vendor column, with a conic-gradient beam rotating continuously around the emphasized side every four seconds. Data permits optional `other` and `our` feature arrays; defaults include vendor logo/name and marketing claims. CSS motion has no reduced-motion branch. Fit is conditional only for a truthful, evidence-backed comparison with all branding and claims replaced; the stock sample should not enter Flozio.

## card-23 — Image place card

A 320×360 image card places title and description over a bottom black gradient. Hover removes grayscale, scales the image to 1.06, and transitions over 300ms. The entire card is an anchor. Props are `title`, `description`, `image`, and `href`; defaults include a remote image and `#`, and image alt text repeats the title. No JavaScript interaction or reduced-motion branch. Conditional fit for a real destination/editorial image and working destination; avoid as decoration without content.

## card-24 — Event card

An event summary combines image, category, date tile, title, description, time, venue, attendee avatars/count, and RSVP CTA. On first 30% viewport intersection, the card fades/rises over 500ms; the date uses a spring; text and attendee rows stagger by 80ms; avatars lift/scale on hover and the CTA scales on hover/tap. Props configure these fields and avatar data. RSVP is not implemented; default attendee counts and event are sample content. No reduced-motion branch. Conditional for a real event listing after connecting the RSVP action and truthful attendance data.

## card-25 — Draggable music player stack

Five overlapping track cards form a draggable stack: pan velocity/distance advances at most two cards, with spring settling; reduced motion switches settling to a 250ms tween. The front record spins only during playback, ambient blurred gradients loop only while playing and with motion allowed, and equalizer bars animate with stagger. Controls play/pause, next/previous, favorite, and HTML audio time/metadata/end events update local state. Track data accepts title, artist, genre, duration/progress, gradient, and optional audio source; defaults include remote sample tracks. Empty data returns `null`. It labels itself as a carousel but provides no keyboard carousel navigation. Requires Motion and audio assets; duration zero is not guarded. Conditional for a real audio feature with owned/licensed tracks and tested media lifecycle.

## card-26 — Notification stack

A collapsed stack seeds three sample notifications and, while collapsed, adds another every 3.5s up to four. Hover/click/focus expands it and marks notifications read; mouse leave/focusout collapses; clear-all empties the list, though the timer continues. Swipe dismisses above 90px or velocity 500. Motion layout spring animates entries/exits; reduced motion simplifies entry/exit; unread ping is motion-safe. Sample entries are not a live feed or navigable destinations. Notification prop/index state may go stale if the supplied array changes. Conditional for a real activity feed after wiring data, destinations, and lifecycle.

## checkbox-10 — Member selection rows

Three example member rows combine avatar, identity, role, and controlled checkboxes backed by local selected-ID state. Deleting filters selected rows; an empty state appears when none remain. Uses shared Avatar, Field, and Checkbox primitives; no animation. Selection keys for deleted rows remain in local state but displayed count is based on active rows. Candidate for a real access/member selector when connected to actual entities and actions.

## combobox-10 — Creatable label picker

A popover/command combobox searches and selects labels with colored dots, or offers creation of the current query. New values are lowercased, whitespace becomes hyphens, and colors cycle through a fixed palette; exact case-insensitive duplicate labels are blocked, but normalized collisions are possible. A 50ms mount delay precedes rendering. No props: state and list are internal. Uses shared Popover/Command primitives; no motion preference branch. Candidate for project/content metadata labels after integrating persistence and collision handling.

## dropdown-menu-09 — Filter panel

Despite the category/name, this is a filter disclosure rather than a menu primitive. `defaultOpen` controls initial visibility; the panel has four animated sections and hardcoded 12-product sample data, category/rating/stock/sale filters, and a price slider. Sections rise/fade with spring timing and 50ms stagger; result number crossfades over 150ms. Escape is handled at document level, but source has no outside-click close, focus management, or return-focus path; rating choices lack `aria-pressed`. No reduced-motion branch. Conditional for real catalog filtering after replacing fixtures and completing interaction semantics.

## dropdown-menu-10 — Export menu mock

Uses the shared DropdownMenu with a circular export progress ring, four format options, two submenus, and checkbox options. Clicking export starts a fake timer (6% per 140ms, roughly 2.4s); ring transitions over 140ms, icon crossfades/scales over 150ms, and “done” resets after 2.5s. It creates no file despite claiming it was saved; the options are not used. `defaultOpen` is available; no reduced-motion branch. Reject as implemented; useful only as a structural example after replacing the simulated progress with a real export.

## dropdown-menu-11 — Language selector mock

The menu groups four popular languages and three regions with four languages each; local selection changes only the displayed label. RTL badges do not set document direction, and “Auto translate” is a local toggle without translation. Trigger globe rotates over 800ms; chevron takes 250ms; selected text crossfades/slides over 200ms; menu rows stagger/spring and the selected-code pill tilts/scales. `defaultOpen` is available; shared menu supplies its primitive interaction. No reduced-motion branch. Conditional only when connected to real locale switching and RTL direction handling.

## file-upload-05 — Avatar crop editor

`react-dropzone` accepts JPEG/JPG, PNG, and WebP, then presents a circular preview/editor with zoom 1–3 (step .01), drag pan, 90° rotation, and a canvas-generated 320×320 circular PNG. Local state moves through idle/editing/done; drop is disabled during editing. CSS adds a 300ms enter and 150ms pan transition outside active drag; no reduced-motion branch. It generates a local blob, but does not upload it. Errors are silently ignored; image load lacks a catch, blob URLs are not revoked, pan is unbounded, and canvas/CORS/size failures are not handled. Requires react-dropzone, lucide, and shared Button/Card/Slider. Conditional for a real avatar workflow after adding upload/storage and robust cleanup/error handling.

## scroll-area-04 — Activity list sample

A fixed 320px scroll area contains nine hardcoded activity rows. Rows fade/rise over 300ms with 50ms per-row delay and shift 4px on hover; a spring progress value follows viewport scroll progress and its listener is cleaned up. The “3 unread” label is static; rows look clickable but have no handler. No reduced-motion or row keyboard semantics are defined. Conditional for real activity history with meaningful row destinations/actions.

## separator-09 — Dashed section reveal

A dashed separator draws an overlay line from scaleX 0/opacity .8 to scaleX 1/opacity 0 when fully in view, with 1.6s ease-out. `duration`, `once` (default behavior in Motion applies once), and `className` configure it; `once=false` permits replay on re-entry. It is decorative and has no reduced-motion branch. Conditional for a single purposeful section reveal, not repeated ornamental separators.

## slider-08 — Circular volume dial

An SVG ring begins at 12 o'clock and fills clockwise with a gradient; dragging the thumb maps pointer angle across 360° to a scalar and updates a center value through NumberFlow. Props include min/max/step, controlled `value` or `defaultValue` (53), label, unit (`°`), size (220), id, callback, and class. Supports pointer capture on the thumb, arrow keys, PageUp/Down, Home/End, and slider ARIA values; crossing the top wraps discontinuously and the track itself is not clickable. Motion transitions the arc over 200ms when idle; thumb enlarges while dragging. No reduced-motion branch; range/step validity is not checked. Requires Motion and `@number-flow/react`. Conditional when a circular control communicates meaning better than a standard slider.

## Confirmed unavailable: button-36

The official registry lists Button 36 — Level Up, but `https://shadcnspace.com/r/button-36.json` returned HTTP 404 on 2026-10-28, and the item is absent from pinned commit `cb1197f3d4cae3f544cfe3176ccb2dc33d77f1d1`. Keep as source-unavailable; do not infer behavior or fit from the registry title/description.
