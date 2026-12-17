# Package-only component source reviews

These source packages exist in the pinned checkout but are not published as registry:ui items. They do not count as published reusable examples. Because published registry examples use some of them, they are inspected and classified separately. Source hashes are in catalog.json.

## calendar-rac — reviewed

Used by calendar-01. Bordered date grid built on Radix NG calendar root/grid primitives; previous/next month buttons, weekday row, date cell selection, current-day marker and local-timezone initial date. Wrapper host directive exposes fixedWeeks and value; no value-change output is exposed in wrapper source. The registry demo binds value one-way.

## collapsible — reviewed

Used by accordion-17. Directives wrap Radix NG root, trigger, content and content-presence primitives. Root forwards open, disabled and contentId. The content and content-presence wrappers declare the same selector (oriCollapsibleContent), so consumers may need both wrappers for state-presence integration; verify when assembling the component.

## cropper — reviewed

Used by cropper examples. Radix NG cropper wrapper: root accepts image/aspectRatio/zoom/minZoom/maxZoom/cropPadding/zoomSensitivity/keyboardStep and emits crop/zoom changes. Image renderer uses object-cover; crop area is absolutely positioned with a shaded outside mask and focus ring; description is screen-reader-only. Examples provide canvas workflows and limitations in source-reviews.md.

All three package-only source records are inspected. No live verification was performed.
