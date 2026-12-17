# LNDev Circle direct source reviews

## Agent chat — public Radix/shadcn flavor

Source: [`agent-chat.tsx`](https://github.com/ln-dev7/circle/blob/b0ba7ddcc3d0f4c16092236ca6a01b56c0614810/components/common/agent/agent-chat.tsx), mounted by [`agent/page.tsx`](https://github.com/ln-dev7/circle/blob/b0ba7ddcc3d0f4c16092236ca6a01b56c0614810/app/%5BorgId%5D/agent/page.tsx). Hero state centers an outlined Bot glyph, large rounded textarea, Skills menu, paperclip/send actions, three prompt cards and a dismissible “default view” banner. Conversation state uses a max-width scrollable column, accent right-aligned user bubbles, left agent content with pulsing cursor, and a docked composer. Enter sends; Shift+Enter preserves a line break. Clicking a sample prompt sends it directly. The thread scrolls to the bottom when message state changes.

## Cycle timeline

Source: `components/common/cycles/cycles.tsx`. A date rail with month/day and status-colored dot aligns each static cycle with its `CycleLine`; only the current item expands into the 220px burn-up chart and progress legend. It maps fixtures in source order, with no sorting, filtering, mutation or date navigation. The rail and chart compress responsively through Tailwind breakpoints and the child chart's responsive container. A product adaptation would need real cycle data and usable history controls.

## Inbox empty-state illustration

Source: `components/common/inbox/icons/motification-box.tsx` (the source filename itself spells “motification”). Layered 78×80 currentColor SVG outlines form a notification/document tray, with opacity-staggered nested sheets and short text strokes. It is static and takes only optional className; it has no intrinsic accessible name, so treat it as decorative when paired with the inbox's textual unread count.

## Inbox

Source: `components/common/inbox/inbox.tsx`. Desktop uses a horizontal resizable notification list and detail pane. The list has controls for newest/oldest, read visibility, unread-first and showing ID/status; mark-all-read and row selection call the notification store. On mobile, the list and selected detail replace one another with a back control. Read filtering and ordering are implemented locally; “show snoozed” only changes state and does not filter, and delete menu actions only log. The selected preview is not reset when filtering it out. This is a polished triage layout, but snooze/delete remain mock affordances.

## Inbox notification row

Source: `components/common/inbox/issue-line.tsx`. A rounded row layers an event glyph over the actor avatar, then shows unread dot, optional identifier and status, title, snippet and supplied timestamp. Read rows fade and selected rows use an accent surface; `layoutId` optionally attaches Motion layout identity. Its clickable root is a plain div without keyboard semantics, so a production adaptation should use a button or equivalent accessible interaction.

## Inbox issue preview

Source: `components/common/inbox/issue-preview.tsx`. With no selection, it centers the NotificationBox SVG, unread count and instruction. With a selection, it resolves a current issue by identifier (falling back to the notification snapshot), then renders event context, issue title, responsive properties, rich content and a comment field; a properties rail appears at xl only when the issue-store record exists. Mark-read and open-issue are wired, while comment/attach/send are not. This is a useful master-detail composition, not a complete commenting workflow.

## Initiative detail

Source: `components/common/initiatives/initiative-details.tsx`. The URL query chooses Overview, Activity or Projects. Overview pairs a centered initiative summary and status-grouped project table with a desktop right rail for properties, progress and activity; Projects swaps the main column for a project timeline; Activity is a short generated list. Project links are wired, but add/update/resource/owner/target/label and See all affordances are static. Activity is synthesized from current fixture fields rather than an event log, and the right rail is hidden below `lg`.

## Initiative progress panel

Source: `components/common/initiatives/initiative-progress-panel.tsx`. A compact stacked area chart sits above Health/Status/Teams/Leads pill tabs and grouped count rows. Crucially, its 12 weekly series points are seeded pseudo-random values from initiative ID and project count; they are illustrative, not historical progress. Breakdown rows do aggregate actual fixture projects. This visual needs a real time-series before it can communicate actual progress.

## Initiative status glyphs

Source: `components/common/initiatives/initiative-status-icon.tsx`. Maps planned to a dashed ring, active to a yellow partial pie, completed to an indigo checked disc and canceled to a gray crossed disc. The SVG is aria-hidden and intended to accompany status text; `size` scales its 16px viewBox. Static and theme colors are hard-coded.

## Initiatives summary side panel

Source: `components/common/initiatives/initiatives-side-panel.tsx`. A desktop-only 288px rail switches among owner, team and health counts. Team counts count each team once per initiative even when multiple associated projects use it. The rows are informational rather than filters; the panel computes only from initiatives supplied by the parent.

## Initiatives directory

Source: `components/common/initiatives/initiatives.tsx`. Configurable directory with Active/Planned/All query tabs, status/priority/owner/health filter popover, status or no grouping, manual/name/target ordering, per-property visibility chips, and a collapsible summary side panel. Each row links to initiative detail and can show description, status, priority, owner, lead team, target, completion count, health and active-project health dots. Responsive breakpoints remove columns in priority order. It is fixture-backed. Tab filtering is literal status matching; the All tab still honors other filters. Manual ordering retains fixture order.

## Issue description blocks

Source: `components/common/issues/details/content-blocks.tsx`. Structured renderer includes headings, paragraph, simple inline bold/backtick code, bullet/numbered list, visual checklist, fenced-style code panel, image/video placeholders, quote, divider and linked issue refs. It is intentionally a small schema renderer rather than Markdown: checklist spans are not interactive, video play is decorative, image/video do not load media, and issue links resolve from the local issue store.

## Issue properties rail

Source: `components/common/issues/details/issue-properties-panel.tsx`. Compact right rail prioritizes status/priority/assignee, then cycle, labels, project/milestone, blocking/related issue links and linked PR chips. Optional sections appear only when source data exists; imported selectors implement the main editable controls. The label plus control has no handler here and project is display-only.

## All-issues workspace

Source: `components/common/issues/all-issues.tsx`. Composes the filter bar, grouped list/board, optional desktop insights rail and a search-only branch. Optional status categories constrain both the records and status groups; global filters are then applied to visible issues. This is an orchestrator whose actions and empty states are mostly delegated to child modules.

## Assignee picker

Source: `components/common/issues/assignee-user.tsx`. Avatar/status-dot trigger opens a dropdown with “No assignee” and CORE team users, showing a check on the local selection. It has no change callback, so it is a visual/local picker: selection does not mutate the issue and resets when the input prop changes. Invite is inert. Reuse only after controlled store wiring.

## Create-issue modal provider

Source: `components/common/issues/create-issue-modal-provider.tsx`. Mounts the shared CreateNewIssue component inside a hidden wrapper, contributing no visible UI or local state. It is global-dialog infrastructure and depends on the imported modal's trigger wiring.

## Cycle issues workspace

Source: `components/common/issues/cycle-issues.tsx`. Chooses the fixture current/upcoming cycle from required `cycleView`, scopes issues by `cycleId`, applies shared filters, and reuses grouped list/board, search and desktop side-panel composition. CycleDetailsPanel receives the full cycle issue set while the visible list/insights receive filtered items; that scope difference is intentional in source. The side panels are hidden below `lg`.

## Issue activity feed

Source: `components/common/issues/details/activity-feed.tsx`. Interleaves small event rows with bordered comment cards and a textarea composer. Submit or Cmd/Ctrl+Enter appends a local current-user comment and clears the draft. This state is memory-only and does not resync if the activity prop changes; Subscribe, attachment and reaction actions are visual only. Event kinds map to compact icons with a generic fallback.

## Issue detail page

Source: `components/common/issues/details/issue-details.tsx`. A centered reading column renders the issue title and structured description, then quick actions, resolved sub-issues and activity; a 320px metadata rail appears at `lg`. Route issue lookup comes from the local store; missing records show a return link. Reaction, attach and add-sub-issue controls are inert, while the child activity composer is local-only. The sidebar has no smaller-screen replacement in this module.

## Issue group / board column

Source: `components/common/issues/group-issues.tsx`. Shared group header tints to its descriptor color and shows icon/name/count plus a plus action that opens creation with the group's status. It renders IssueLine rows in list mode or fixed 348px IssueGrid cards in board mode. Status-bearing groups accept React DnD issue drops and show a short Motion overlay; other group types reject drops. Source includes a `bg-conainer` class typo and a fixed-position measured overlay; keyboard drag alternative is not shown.

## Grouped issue list and board

Source: `components/common/issues/grouped-issues-view.tsx`. Shared renderer supports status, assignee, priority, project and no grouping, with priority/created/title ordering, configurable done visibility and empty groups. List mode stacks groups; board mode horizontally scrolls fixed-width columns, collapsing filter-emptied columns into an expandable hidden section. If filters hide work, a footer offers Clear filters. Source computes that footer as total minus filtered issue lengths without subtracting items hidden by the completed-visibility setting, so the number can overstate filter-hidden issues. Drag/drop status change is only available for status groups.

## Insights panel

Source: `components/common/issues/insights-panel.tsx`. Header count/close, three chart-dimension selectors, stacked status bars segmented by priority, then a scrollable status/priority table. Clicking a table row toggles the status filter. Only nonempty statuses are shown and chart series animation is disabled. Measure/Slice/Segment each expose one option, and “Set default for everyone” has no handler, so those controls currently imply flexibility that is not implemented.

## Issue context menu

Source: `components/common/issues/issue-context-menu.tsx`. Nested menus genuinely update local issue status, priority, assignee, labels and project; due date sets a local timestamp seven days out, and copy writes the issue title to clipboard. Subscribe/favorite toggle local component state. Many other items (rename, link, convert, duplicate/create-related, mark-as, move, reminder and delete) are toast-only or inert. This wide menu is a structure reference, but production should expose only implemented actions.

## Issue filter bar

Source: `components/common/issues/issue-filter-bar.tsx`. A thin applied-condition strip appears only when filters exist, delegates chip/operator/value/remove/clear controls to the shared data-table-filter package, and writes changes to the filter store. It builds against all issue-store rows, so its option universe is broader than a category-scoped view.

## Issue filter schema

Source: `components/common/issues/issue-filter-columns.tsx`. Defines seven filter dimensions—status, status type, assignee, priority, labels, project and cycle—and the pure `applyIssueFilters` function. Each condition is ANDed; labels use multi-option matching. Accessors normalize missing assignee/project/cycle values. Options come from static fixture registries; unknown filter columns are ignored/passed through.

## Issue filter trigger

Source: `components/common/issues/issue-filter-trigger.tsx`. Thin toolbar adapter that builds the shared client-side FilterSelector from issue filter columns and filter-store state. Visual/keyboard behavior lives in the imported shared selector. It uses the entire issue store as its data/options source.

## Issue board card

Source: `components/common/issues/issue-grid.tsx`. Fixed-width card shows optional priority/ID/status, title, labels/project and created date/assignee. It is a React DnD source and target inside a status column; a custom 348px drag layer follows the pointer while the native preview is hidden. Motion `layoutId` supports layout movement; context menu wraps the whole card. Keyboard movement is not shown in this component.

## Issue list row

Source: `components/common/issues/issue-line.tsx`. A 44px horizontal row places inline priority/status controls before a linked, truncating title and optional labels/project/cycle/due/created/assignee metadata on the right. Display properties control visibility and responsive breakpoints progressively hide columns. Context menu wraps the row; the wrapper is a div with nested links and controls. Project link currently delegates to ProjectBadge's hard-coded route.

## Label badge

Source: `components/common/issues/label-badge.tsx`. Maps labels to uniform outline pills with small colored dots and the label text. Pure visual rendering; no interaction. Text carries the meaning, while the color is supplemental.

## Priority selector

Source: `components/common/issues/priority-selector.tsx`. Searchable icon-button popover lists configured priorities, checkmark and count across all issues in store. Choosing closes and updates selected state; with issueId it also mutates issue store, without one it is local only. Trigger is icon-only without an explicit label in this module.

## Project badge

Source: `components/common/issues/project-badge.tsx`. Project icon/name inside a rounded outlined badge wrapped in a link. The destination is always `/lndev-ui/projects/all`, ignoring the project's ID and active organization; source also uses `gap-.5`, which may not be a configured Tailwind spacing class. Treat as a chip visual reference only until navigation is corrected.

## Issue search results

Source: `components/common/issues/search-issues.tsx`. Watches shared query and renders a bordered result-count/list or centered no-results message; whitespace query clears results. Search uses the store's global `searchIssues` and does not inherit current page's cycle/member/category scope. No debounce, loading or pagination state is shown.

## Status selector

Source: `components/common/issues/status-selector.tsx`. Icon-only 28px trigger opens a searchable status list with icon/name/check/count. Selection updates local value and issue store; count is global through `filterByStatus`. The trigger has combobox state but no explicit accessible label in this component.

## Member row

Source: `components/common/members/member-line.tsx`. Profile-link row with avatar, transformed display name/handle, role, joined date, up to two team IDs and an online dot; columns disappear at smaller breakpoints. Stable hash sometimes promotes email to primary text. Joined-date formatting checks the literal year 2026, so this rule will become stale; “last seen” only exposes an online flag.

## Member profile

Source: `components/common/members/member-profile.tsx`. Assigned/Created query modes scope issue list, then share global filters, search and list/board rendering. A desktop rail pairs identity/presence and local time with team/project metadata and label/priority/project/team breakdown tabs. Member-led projects merge with projects on currently filtered issues. Local time refreshes every 30 seconds; relative join value is calculated once. “Away as of 11 minutes ago” is literal fixture copy; each team row repeats full issue count. The rail is hidden on small screens.

## Members directory

Source: `components/common/members/members.tsx`. Sticky header and MemberLine rows with role filters and sort values supplied by a store (name, joined date or team count). The visible header arrow is static here; this module has no sort click handling, empty state or pagination. Its “Status” column actually displays user role.

## Teams tooltip

Source: `components/common/members/teams-tooltip.tsx`. Collapsed trigger shows a contact glyph, at most two team IDs and an overflow count; zero-delay tooltip expands matching IDs into team icon/name rows. Unknown IDs still contribute to the overflow count but have no tooltip row. The collapsed view uses IDs rather than names.

## My Issues breakdown

Source: `components/common/my-issues/breakdown-panel.tsx`. Full-height side rail switches among Labels/Priority/Projects/Teams and sorts grouped counts descending. Teams are inferred through each issue's project; issues without a project are omitted from that view. Rows are informational, and the shared close action works. Label colors are translated from named color keys with gray fallback.

## My Issues workspace

Source: `components/common/my-issues/my-issues.tsx`. Personal tab scope comes from `scopeMyIssues`/`useMyIssuesTab`, then uses shared filters, grouped list/board and optional Insights or Breakdown desktop rail. Search mode switches to global search rather than preserving the personal scope. Subscribed/Activity meanings are defined by the helper, not this wrapper; both side panels hide below `lg`.

## Project date picker

Source: `components/common/projects/date-picker.tsx`. Compact calendar button displays the selected formatted date or No date only at `xl`; selecting updates local state, optionally calls the parent and closes. It initializes from `date` but has no prop-sync effect, so later parent updates can diverge. Narrow trigger shows only an unlabeled calendar icon in this module.

## Document outline

Source: `components/common/projects/details/document-outline.tsx`. `getOutlineItems` extracts heading IDs matching ContentBlocks' block indices. With 3+ headings, a desktop right-edge tick rail tracks the active heading during scroll; hover opens an indented floating outline, and either list or ticks smooth-scroll to the anchor. The expanded panel depends on hover, is not touch-friendly, and smooth scrolling does not branch for reduced motion.

## Project activity

Source: `components/common/projects/details/project-activity.tsx`. Centered composer switches Comment/Update, offers health status in Update mode and previews project property/progress changes; timeline cards group updates under month headings and include health. Posting calls the project-updates store and combines local posts with fixture detail updates. However both modes call the same `postUpdate(projectId, health, text)`, so Comment is still stored as an update; Agent/attachment buttons are inert. Grouping key is month name only, so same month across years would merge. Project lookup is non-null asserted.

## Project issues tab

Source: `components/common/projects/details/project-issues.tsx`. Filters issue store to the project, applies shared filters and renders status-grouped list rows beside a persistent ProjectSidePanel. It explicitly passes `isViewTypeGrid=false`, so this tab stays in list mode regardless of global board setting. The context side panel gets full project issues and filtered insights separately. Project lookup is non-null asserted.

## Project overview

Source: `components/common/projects/details/project-overview.tsx`. Project icon/title/summary lead into compact properties, initiative/labels/resources, activity CTA and structured description, with a heading outline for 3+ headings and a side rail. Resource URLs are live anchors; activity CTA is route-linked. Add initiative/label/resource controls are static. Detail and project are local fixtures, and project lookup is non-null asserted.

## Project progress chart

Source: `components/common/projects/details/project-progress-chart.tsx`. A compact no-axis 130px chart shows scope and started lines with a filled completed area, plus start/end date labels. Its 13 points are generated from current totals through eased curves and sine interpolation; it does not read historical progress events. Recharts series animation is disabled. Treat as illustrative, not actual burn-up history.

## Project properties panel

Source: `components/common/projects/details/project-properties-panel.tsx`. Scrollable context rail organizes metadata, milestones, scope/started/completed counts, compact chart, assignee/label/cycle breakdown tabs and activity rows. Breakdown buttons toggle issue filters. Label buckets use only `issue.labels[0]`, so multi-label counts are incomplete. The chart is synthetic; add-member/Slack/label/milestone/See all controls are inert, and activity comes from fixtures.

## Project side panel

Source: `components/common/projects/details/project-side-panel.tsx`. Shared store switches the xl-only 380px rail between project properties (default), issue Insights, or hidden. Insights can receive filtered issues separately from full project issues. At narrower widths it is absent even when selected.

## Project health popover

Source: `components/common/projects/health-popover.tsx`. Health icon maps on-track/off-track/at-risk/no-update; desktop trigger can show label, mobile placement moves popover below and expands to viewport width. Popover reports project, lead, localized start date and health description. Subscribe/New update buttons do nothing; at small widths trigger is icon-only without an explicit label.

## Project lead selector

Source: `components/common/projects/lead-selector.tsx`. Searchable command menu lists all fixture users and selected check, with avatar/name in the trigger. Selection is local and only calls parent if callback supplied; there is no prop-sync effect, and ProjectLine omits the callback. It therefore looks editable in that row without updating project data.

## Project priority selector

Source: `components/common/projects/priority-selector.tsx`. Icon-only command popover lists priority options and calls optional parent callback. Local selection is not prop-synchronized, and ProjectLine passes no callback, so its project priority does not persist. Trigger has no explicit accessible label in this module.

## Project directory row

Source: `components/common/projects/project-line.tsx`. Project name links to an org-scoped overview; labels and optional health/priority/lead/target/issue-count/status columns fill a responsive row. Issue count is derived from issue store. Health is a read-only popover; LeadSelector, PrioritySelector and DatePicker are mounted without update callbacks, so those inline controls only change their own local display. No org fallback is supplied.

## Project peek panel

Source: `components/common/projects/project-peek-panel.tsx`. Timeline overlay stacks project header, properties, milestones and progress cards in a 400px max-width panel; title opens full overview, close button/Escape dismiss. Member/count summary derives from issue store. Star/add-member/Slack/milestone controls are inert, and ProjectProgressChart is a synthetic curve. No backdrop/focus trap is implemented here.

## Projects board

Source: `components/common/projects/projects-board.tsx`. Horizontally scrolling 320px group columns contain project cards with optional health, labels, completion ring, priority, target and lead. Empty group gets dashed placeholder. Cards link to overview by title; there is no drag/drop, project creation or other card action, so this is a scanning board rather than workflow kanban.

## Projects display options

Source: `components/common/projects/projects-display-options.tsx`. 420px popover chooses List/Board/Timeline per All/Active URL tab, Team/None grouping, date/title ordering, closed visibility, empty groups, timeline project/week settings and per-field chips. Reset is wired; “Set default for everyone” is not. Store is the state authority.

## Projects insights panel

Source: `components/common/projects/projects-insights-panel.tsx`. Count header and Health/Teams/Leads tabs show color/emoji/avatar rows. Health rows toggle health filters; active indicator only recognizes a single matching health filter. Team/lead rows are rendered as buttons without actions. Health tab includes zero-count categories and calls no-update “No update expected.”

## Projects list

Source: `components/common/projects/projects-list.tsx`. Sticky property header and tinted sticky group bands wrap ProjectLine rows; columns align to shared display-property settings and responsive breakpoints. It consumes pre-grouped data, so sort/filter are upstream. No overall empty state; empty groups show a text row. Header/row breakpoints must remain aligned.

## Projects timeline

Source: `components/common/projects/projects-timeline.tsx`. Large roadmap spans Jan 2020–Dec 2032 with sticky month headings, weekly ticks, date labels, Today marker, bars and optional sticky project list. Year/Quarter/Month/Week zoom changes month width while anchoring viewport proportion; Y/Q/M/W shortcuts work outside text fields. Bars open a project peek panel; edge indicators jump to offscreen bars. Range is fixed and clamps dates, group plus is inert, smooth movement ignores reduced-motion, and keyboard shortcuts are global without preventing default.

## Projects page controller

Source: `components/common/projects/projects.tsx`. All/Active tabs filter the fixture project list; optional team, health, priority and closed filters then apply. Data sorts by start/target/title and groups by team or a single all-projects group. Per-tab view selects List/Board/Timeline; toolbar toggles filters/display/insights. Active includes triage/backlog/unstarted/started; closed is completed/canceled. Missing target dates sort first lexicographically.

## Project status with percent

Source: `components/common/projects/status-with-percent.tsx`. Status glyph and fixed completion percent share a button; popover can change local status and optionally invoke callback. It does not change percent. No prop resync; ProjectLine omits callback so its apparent editor is not persistent. Icon trigger has no explicit accessible name.

## Review diff card

Source: `components/common/reviews/diff-view.tsx`. File header shows path/stats/Reviewed checkbox; unified monospace lines use green/red additions/deletions and a gutter, while skipped sections show unchanged count. Checkbox is uncontrolled and More icon inert. No syntax highlighting or split view; horizontal scrolling handles long lines.

## Review detail pane

Source: `components/common/reviews/review-detail.tsx`. Compact header links the resolving issue and shows status/title/stats; Overview/Guide/Diff route tabs switch section body. Preview, star, overflow, link and play affordances are decorative/unwired here. Missing review shows a basic not-found state; links require orgId.

## Review diff tab

Source: `components/common/reviews/review-diff.tsx`. File/commit toolbar, desktop 256px searchable file navigator and stacked DiffView cards. Commits open a detail popover; file anchors jump to matching diff. Anchor IDs use filename only, so duplicate names can collide. File navigator is hidden below md; sliders icon is inert.

## Review guide

Source: `components/common/reviews/review-guide.tsx`. Narrated sections pair text/file stats and checkboxes with a related diff, switching from stacked to 1:2 columns at xl. Sticky footer pill summarizes all changes. Guide and diff match by filename only; review checkboxes are uncontrolled and no previous/next guidance is provided.

## Review overview

Source: `components/common/reviews/review-overview.tsx`. Summary, issue ticket, test plan, optional deployment, reply placeholder, commit note and optional review verdict occupy the main narrative; desktop rail shows status/resolution/reviewers/checks/files. Test boxes are fixture-bound without change handlers; reply, attachment/send, deployment action and reviewer controls are static. Fixture content is not live review state.

## Review shared primitives

Source: `components/common/reviews/review-shared.tsx`. Supplies colored open/merged/closed PR SVG, violet issue-check glyph, backtick-only inline code and green/red diff counts. SVGs are aria-hidden and need adjacent text; inline formatting is intentionally minimal.

## Reviews split view

Source: `components/common/reviews/reviews.tsx`. 420px/max-45% left list has For You/Created tabs and collapsible status groups; merged is labeled Completed in For You. Rows link to review detail and selected row is accented; right pane shows detail or a hand-drawn paper-plane empty sketch. Filter/settings icons are inert, list is fixture-backed, and narrow-screen split navigation is not replaced here.

## Account code-review settings

Source: `components/common/settings/account-code-reviews.tsx`. Settings cards cover review enablement, merge strategy, diff theme/font, notification choices, signed commits and coding-tool status behavior. Diff preview is a hard-coded invented snippet; switches/selects are not connected to persistence and key/tool actions are inert.

## Account connections

Source: `components/common/settings/account-connections.tsx`. Provider cards for Slack, Google Calendar, Notion and GitHub show static connected/connect affordances. No OAuth, connect/disconnect action or live connection state exists in this module.

## Account notifications

Source: `components/common/settings/account-notifications.tsx`. Groups Desktop/Mobile/Email/Slack channel rows, then changelog/newsletter/marketing/invite/privacy switches. Channel clicks are empty handlers; switches and status copy are uncontrolled/static, with no persistence.

## Account security

Source: `components/common/settings/account-security.tsx`. Sections show current/other sessions, passkeys, API key and commit signing. Session/location/key details are fixed examples; Revoke all/New passkey/New API key/Add key buttons have no handlers. Do not interpret this as actual account security state.

## Agent personalization settings

Source: `components/common/settings/agent-personalization.tsx`. Guidance textarea, empty Skills row and disabled MCP access row form a simple settings page. Text is not saved; Add and Configure buttons are inert. This is layout copy, not an operational agent configuration.

## AI & Agents settings

Source: `components/common/settings/ai-agents.tsx`. Shows feedback switch, five agent capability rows (Code Intelligence marked Beta), and Slack/Asks for Slack integration rows. Every capability says Enabled, but row handlers are empty; Browse integrations is inert and feedback is uncontrolled. Treat feature states and “never used to train models” wording as unverified source copy, not evidence of actual service behavior.

## Integration logo registry

Source: `components/common/settings/integration-logos.tsx`. Exports provider ID→inline SVG component map, including aliases (for example asks-for-slack shares Slack; sentry-agent shares Sentry). Logos are aria-hidden; surrounding UI must provide provider names. Several retain hard-coded brand fills despite the file comment about currentColor. Code comment cites logos.lndev.me, but third-party mark rights are not established by the repository MIT license; verify before reusing artwork.

## Integration directory

Source: `components/common/settings/integrations.tsx` plus `integrations-data.ts`. Centered browse page has name/description search, enabled horizontal shelf and categorized two-column cards, initially eight per category with Show all. Search mode replaces browse mode and shows result count. Cards and View all are inert; zero search matches has a “0 results” heading with no explanatory empty state. Logos come from the local registry or colored initials fallback.

## Issue label settings

Source: `components/common/settings/issue-labels-settings.tsx`. Searchable responsive table counts labels in static issue fixtures and sorts by name. Three descriptions are hand-authored; created and last-applied fields are deterministic synthetic strings, not audit history. Workspace/team selector and New group/New label buttons are inert; zero issue count appears blank.

## Issue template settings

Source: `components/common/settings/issue-templates-settings.tsx`. Settings card lists three fixed example templates and creator-age copy with a plus button. Row handler is empty and add has no handler; no real template content/CRUD/scope exists in this module.

## Join or create team

Source: `components/common/settings/new-team.tsx`. Separate create-team input card and available-team list with member/project counts and Join buttons. Both create and join controls are unwired; list membership is static fixture data, with joined teams filtered out.

## Preferences

Source: `components/common/settings/preferences.tsx`. Groups general display/date/comment preferences, theme/sidebar controls, desktop app and automations. Most selectors/switches are uncontrolled examples. Customize opens the sidebar dialog; theme controls are delegated to ThemePreferences. Persisted preference behavior is not established here.

## Profile settings

Source: `components/common/settings/profile.tsx`. Shows first fixture user avatar/email and name/title/username inputs plus Leave workspace. Inputs are not saved; email pencil and leave action are inert. Full name/username default copy can differ from fixture identity.

## Project statuses settings

Source: `components/common/settings/project-statuses-settings.tsx`. Groups project fixture statuses into five workflow categories and counts projects per status. Uses the shared issue workflow statuses per source comment; plus controls have no handler and the page is read-only.

## Settings placeholder

Source: `components/common/settings/settings-placeholder.tsx`. Reusable scaffold takes title/description/action/empty text and renders filter/action row plus static dashed-smiley empty state. Filter and action controls have no handlers. This indicates an unfinished settings section, not a complete feature.

## Shared settings primitives

Source: `components/common/settings/shared.tsx`. Common max-width page shell, section heading/action, divided card, flexible setting row, dropdown SelectMenu and green EnabledDot. SelectMenu can be controlled or local; controlled mode only changes display if callback updates the parent. SettingsRow becomes a button when given onClick, so avoid nesting a trailing interactive control inside it. Most page consumers are visual examples without persistence.

## Team settings

Source: `components/common/settings/team-settings.tsx`. Team overview groups administration links into General, Issues/Projects/Docs, Workflow, AI/Agents, Hierarchy and Danger zone; header links to team overview. Missing team has a not-found state. All settings row handlers and leave/retire/delete actions are inert, and Team hierarchy is empty. Counts/copy do not establish working settings.

## Theme preferences

Source: `components/common/settings/theme-preferences.tsx` plus `store/theme-store.ts`. Functional and persisted standout: system/light/dark/custom modes; Light/Pure Light and Dark/Magic Blue/Classic Dark variants; custom accent/background/contrast and optional sidebar theme; copy/import JSON through clipboard with toast feedback. Zustand persist key is `theme-settings`, and ThemeApplier maps values to CSS variables. Hydration mount guard avoids initial mismatch. Import only checks for a non-null object, not the required fields/types/ranges, so malformed clipboard data can enter the store.

## Team member avatars tooltip

Source: `components/common/teams/members-tooltip.tsx`. Overlapping stack shows first three avatars plus overflow count; tooltip lists every member's avatar/name/email/role. Trigger is a div, not keyboard-focusable in this component, and count has no accessible label.

## Team projects tooltip

Source: `components/common/teams/projects-tooltip.tsx`. Box glyph/count opens tooltip rows with project icon/name/status. Static display only; trigger is a div without keyboard semantics or explicit accessible count label, and zero projects has no explanatory state.

## Team documents

Source: `components/common/teams/team-documents.tsx`. Collapsible folders show nested document title, pinned mark, creator and relative created/updated dates; folders containing any pinned record start open. The component maps global documentFolders without team scoping. New document and filter buttons are inert, document rows are static, and there is no empty state.

## Team directory row

Source: `components/common/teams/team-line.tsx`. Row shows team identity/ID, joined badge, first-member “owner”, overlapping member avatars/count, cycle/project counts and optional created/updated columns. Display settings toggle metadata. Created/updated strings are hash-selected examples rather than timestamps; there is no navigation/action on the row.

## Team members tab

Source: `components/common/teams/team-members.tsx`. Alphabetical roster displays avatar/name/handle/email/role with email hidden below md. Invalid teamId silently falls back to first fixture team. Add-member and filter controls are inert; there is no empty state.

## Team overview

Source: `components/common/teams/team-overview.tsx`. Responsive home layout combines team identity and description placeholder, pinned resources, member preview and quick links. Pinned docs are global, so may appear under every team; Views points to `#`, and Projects/settings shortcuts are org-wide. Add-resource/collection controls are inert; unknown team falls back to first fixture.

## Team projects adapter

Source: `components/common/teams/team-projects.tsx`. Passes required teamId into the shared Projects page, inheriting its All/Active, filters, List/Board/Timeline and insights behavior without duplicating the interface.

## Route/example wrappers 001–007

- `app/[orgId]/agent/page.tsx` mounts AgentChat with its header in MainLayout; no route-level fetch. (Previously reviewed; module-001 covers behavior.)
- `app/[orgId]/inbox/page.tsx` mounts Inbox directly in MainLayout without route-specific header.
- `app/[orgId]/initiative/[initiativeId]/page.tsx` awaits `initiativeId`, supplies initiative header and sets two header rows, then passes ID to InitiativeDetails.
- `app/[orgId]/initiatives/page.tsx` mounts the directory with its header and one header row.
- `app/[orgId]/issue/[issueId]/page.tsx` mounts IssueDetails with issue header; issue ID is read inside the component from route params.
- `app/[orgId]/members/page.tsx` mounts Members with its header; adds no props or data fetch.
- `app/[orgId]/my-issues/page.tsx` mounts MyIssues with its header and two header rows; tab scope is inside the feature module.

These are thin Next.js wrappers; each feature module was source-reviewed separately. Route review confirms which module/header is actually composed and whether IDs are awaited or read downstream.

## Route/example wrappers 008–013

- `app/[orgId]/page.tsx` redirects to the relative literal `lndev-ui/team/CORE/all` (no leading slash, hard-coded identifier); route resolution is source-observed, not live-verified.
- `app/[orgId]/profiles/[memberId]/page.tsx` awaits memberId, finds user fixture, calls `notFound()` if absent, then passes user to profile header/body.
- `app/[orgId]/project/[projectId]/activity/page.tsx`, `/issues/page.tsx` and `/overview/page.tsx` each await projectId, validate project fixture with `notFound()`, then mount project header and corresponding feature module. Child looks up project again by ID.
- `app/[orgId]/projects/page.tsx` mounts Projects with its header and one header row; no server data fetch.

## Teams display options

Source: `components/common/teams/teams-display-options.tsx`. Popover changes team sort (name/member/project count) and toggles membership, owners, members, cycles, projects, created and updated columns through teams-display-store. Trigger is explicitly labeled; there is no reset/default action in this module.

## Teams directory

Source: `components/common/teams/teams.tsx`. Sticky count/filters/display toolbar and configurable team table filter by membership and identifier, then sort by name/member/project count. TeamLine carries rows. There is no create-team control or no-results state, and TeamLine includes synthetic date/owner assumptions.

## Triage details

Source: `components/common/triage/triage-details.tsx` with `store/triage-store.ts`. Selected report shows pre-baked recommendation chips/related issues, narrative and optional hand-redrawn billing preview. Accept creates a local Todo issue using suggested assignee/project/labels, default priority and current date; decline and snooze both immediately remove the item and select a sibling. Snooze is not delayed/restorable. Property actions, star and preview button are inert; suggestions are fixture data, not live intelligence.

## Triage inbox

Source: `components/common/triage/triage.tsx`. Team-scoped queue rows are keyboard-operable buttons with reporter/time; desktop uses 400px list/detail split and mobile swaps list for detail with Back. Empty queue has inline explanation; no-selection desktop state shows inbox glyph/count and Create triage issue button (inert). Store is in-memory.

## Saved view detail

Source: `components/common/views/view-details.tsx` and `mock-data/views.ts`. Dispatcher renders static-filtered issue rows with optional Insights or grouped project list; unknown ID has a not-found state. Filter helpers default to static mock arrays and do not apply a saved view's teamId, so data can be stale and team-scoped view detail can show cross-team matches. Board mode is fixed off; no filter/edit controls appear.

## Saved views directory

Source: `components/common/views/views.tsx`. Issues/Projects tabs, optional team scope, name/created/updated ordering and Created/Updated/Owner field toggles feed linked view rows. Empty list copy is present. Plus and Name sort arrow are inert; unknown team can show workspace branding while its list still filters to the unknown team ID.

The response is deterministic mock behavior: keyword overlap chooses one of four canned replies or a default; reply text is split while retaining whitespace and appended every 14ms through an interval, then `streaming` is turned off. Timer cleanup runs on completion/unmount; no network/LLM call exists. Conversations live only in Zustand memory. Skill selection, attachment and banner Change have no handlers; Keep dismisses the banner and example dismissal is local. User avatar is `users[0].avatarUrl`. The assistant body supports plain lines, simple `-`/numbered bullets and shared inline text parsing rather than full Markdown. `animate-pulse` cursor has no reduced-motion branch. **Flozio fit:** conditional reference for a real workspace assistant: prompt-first hero, sample prompts, compact conversation and docked composer. Reject it as an AI implementation or evidence of a shipped Flozio capability.

**Flavor comparison:** only the Radix/shadcn source is public. Repository README states the Base UI implementation is sold separately in Square UI Pro, therefore it is paid/out of scope; no public Base UI source inspected. No live verification.

## Cycle capacity ring — public Radix/shadcn flavor

Source: [`capacity-ring.tsx`](https://github.com/ln-dev7/circle/blob/b0ba7ddcc3d0f4c16092236ca6a01b56c0614810/components/common/cycles/capacity-ring.tsx). Static 16px SVG with radius-6 track and a rounded colored arc from 12 o’clock. Required numeric value is clamped to 0–100 and mapped to stroke-dash offset. Defaults: size 16, indigo `#5e6ad2`, track `var(--border)`. `role=img` and `aria-label` expose the clamped percent. No motion or input state; no separate public flavor. Fit: candidate for compact cycle/progress summaries when nearby text supplies context. Limitation: NaN/non-finite values are not normalized; custom dimensions scale the fixed 16-unit viewBox and stroke.

## Cycle burn-up chart — public Radix/shadcn flavor

Source: [`cycle-burnup-chart.tsx`](https://github.com/ln-dev7/circle/blob/b0ba7ddcc3d0f4c16092236ca6a01b56c0614810/components/common/cycles/cycle-burnup-chart.tsx). Responsive composed chart has gray scope, yellow started, indigo completed area and dashed indigo ideal line, with hidden y-axis, dashed low-opacity grid and hover tooltip. Empty `cycle.burnup` renders a dashed empty state using the configured height. Props: `cycle` required, `height=210`, `compact=false`; compact mode uses two date ticks and removes left margin. All chart animation is explicitly off. The companion `CycleProgressLegend` calculates started/completed as a fraction of scope when scope>0; scope delta always receives a `+` prefix even for negative values. Source uses Recharts and date-fns; fixtures are not production evidence. Fit: candidate for a real cycle-planning view with trustworthy daily totals, not a marketing chart. No alternate public flavor or live verification.

## Cycle details panel — public Radix/shadcn flavor

Source: [`cycle-details-panel.tsx`](https://github.com/ln-dev7/circle/blob/b0ba7ddcc3d0f4c16092236ca6a01b56c0614810/components/common/cycles/cycle-details-panel.tsx). Right panel stacks status/date chips and title, three progress figures, a compact 150px burn-up chart, then a scrollable tabbed breakdown. Assignee/label/priority/project rows show leading identity/color/icon, completed percent ring and total; rows are sorted by issue count. Clicking a row toggles one exclusive issue filter; close button dismisses the shared panel. Empty breakdown shows “Nothing to show yet.” Required `cycle` and `issues`; assignees tab is initial. The Add document/link control is presentational only. Labels bucket by only the first label on an issue, so secondary labels are omitted; issues without project are omitted, while unassigned assignee gets an explicit bucket. Scope delta always receives a plus sign. Fit: conditional for a real cycle operations side panel with real issue data and a functioning document action. No distinct free flavor or live verification.

## Cycle line — public Radix/shadcn flavor

Source: [`cycle-line.tsx`](https://github.com/ln-dev7/circle/blob/b0ba7ddcc3d0f4c16092236ca6a01b56c0614810/components/common/cycles/cycle-line.tsx). 48px timeline row shows static 16px play-in-ring SVG, truncated cycle name, status pill, then scope count; current/upcoming show capacity ring and percent, while completed shows success ring and completed count. Capacity/success metric hides below `sm`, completed count below `md`. Only current and upcoming rows are links (route built from `useParams`); other statuses are inert row content. `cycle` is required. `CyclePlayIcon` is shared by the details panel; SVG has role=img but no accessible label. No movement animation. Fit: candidate for a real cycle list with actionable current/upcoming routes; don't reuse fixture capacity figures as facts. No separate public variant or live verification.

## Route/example wrappers 014–018

Sources: `app/[orgId]/review/[reviewId]/changes/page.tsx`, `app/[orgId]/review/[reviewId]/page.tsx`, `app/[orgId]/review/[reviewId]/review/page.tsx`, `app/[orgId]/reviews/created/page.tsx`, and `app/[orgId]/reviews/page.tsx`. All five mount the shared `Reviews` feature inside `MainLayout`, with no route-specific header and no server-side fetch or validation. The three detail URLs await `reviewId` and select `diff`, `overview`, or `guide` through `section`; the created and for-you lists pass `listTab="created"` or `"for-you"`. Full feature rendering and interaction are described under module-070; these route records document composition and parameter flow only. Source-reviewed, not live-verified.

## Route/example wrappers 019–023

Sources: the settings `agent-personalization`, `ai`, `asks`, `code-and-reviews`, and `connected-accounts` page files. All use `MainLayout` with the shared settings header and `headersNumber={1}`; none has route params or fetches data. They mount respectively `AgentPersonalization` (module-075), `AiAgents` (module-076), the `asks` entry from `PLACEHOLDER_SECTIONS` through `SettingsPlaceholder` (module-085), `AccountCodeReviews` (module-071), and `AccountConnections` (module-072). The asks route is an explicit placeholder, not a finished feature. This is source composition evidence only, not live verification.

## Route/example wrappers 024–033

Sources: the settings `customer-requests`, `documents`, `emojis`, `initiatives`, `integrations`, `issue-labels`, `issue-templates`, `notifications`, index, and `preferences` page files. All visible pages except the index use `MainLayout`, the common settings header, and one header row; they make no server data requests. Four routes configure the shared SettingsPlaceholder for customer requests, documents, emojis, and initiatives (module-085); integrations, issue labels, issue templates, notifications, and preferences mount their reviewed feature modules 078, 079, 080, 073, and 082. The settings index awaits `orgId` then redirects to `/${orgId}/settings/preferences`, and has no page UI. Source reviewed; not live verified.

## Route/example wrappers 034–043

Sources: the settings `profile`, `project-labels`, `project-statuses`, `project-templates`, `project-updates`, `pulse`, `releases`, `security`, `slas`, and `teams/[teamId]` pages. Each is a one-row shared settings shell. Profile, project statuses, and security mount modules 083, 084, and 074. Project labels/templates/updates, pulse, releases, and SLAs are explicit entries in the shared `SettingsPlaceholder` config (module-085). The team route awaits `teamId` and passes it to `TeamSettings` (module-087); route source has no server lookup or validation, so behavior for an unknown ID is determined by the child module. Source reviewed; not live verified.

## Route/example wrappers 044–053

Sources: team creation and team-space routes `settings/teams/new`, `team/[teamId]/active`, `all`, `backlog`, `cycle/active`, `cycle/upcoming`, `cycles`, `documents`, `initiatives`, and `members`. Team creation uses the shared settings shell and NewTeam (module-081). The three general issue routes use AllIssues (module-016), with no category prop for all, `unstarted`/`started` for active, and `backlog`/`triage` for backlog. Active/upcoming cycle pages pair the cycle header and CycleIssues (module-019) with the same matching view prop. Remaining routes mount Cycles (module-006), TeamDocuments (module-091), Initiatives (module-015), and TeamMembers (module-093); only initiatives awaits and passes `teamId`, while the other wrappers leave scope to shared route context/child behavior. No route-level backend fetch. Source reviewed; not live verified.

## Route/example wrappers 054–061

Sources: team overview, team projects, triage, team views, workspace teams, saved-view detail, workspace views, and root page. Team overview mounts TeamOverview with the team header (module-094). Team projects, triage, and team views await `teamId`, use their specialized one-row headers, and pass the ID to modules 095, 099, and 101; no route fetch/validation. Teams and workspace Views mount their respective one-row directories (modules 097/101). Saved-view detail awaits and passes `viewId`, uses two header rows, and delegates fixture lookup to ViewDetails (module-100). `app/page.tsx` redirects to the relative hard-coded `lndev-ui/team/CORE/all` and renders no UI. All route examples are now source-reviewed; none was live-verified.

