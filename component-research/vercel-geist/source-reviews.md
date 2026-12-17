# Vercel Geist documentation notes

Evidence class: **official documentation reviewed; implementation source unavailable**. These records do not satisfy the source-first completion requirement. No demo was treated as live-verified.

## Button

- **What the docs show:** a compact action control in multiple sizes, visual types, shapes, icon-only and text-plus-icon compositions, loading and disabled states, and a link form (`ButtonLink`). The page includes a rounded marketing-oriented treatment and a custom-color example marked Pro.
- **Variants and triggers:** examples cover size, visual type, shape, prefix/suffix, loading, disabled, and link. Loading is an explicit prop/state; the docs recommend keeping the control focusable and announcing busy state. Icon-only requires `svgOnly` plus an accessible label.
- **API/dependencies:** docs mention `Button`, `ButtonLink`, `CustomButton`, `type`, `typeName`, `loading`, `shape`, `shadow`, and `svgOnly`. The page says HTML submit type is controlled by `typeName`; visual appearance uses `type`. Underlying implementation, dependency set, and exact defaults beyond medium size are unavailable.
- **Limits and Flozio fit:** official guidance reserves Button for state-changing actions, ButtonLink for navigation, and split/menu buttons for grouped actions. Strong potential for Flozio forms, saves, deployment actions, and destructive confirmation; this is design guidance, not source analysis.
- **Evidence:** <https://vercel.com/geist/button>.

## Address Input

- **What the docs show:** a country-aware address form with country selection/search and country-specific fields; examples include simulated address lookup, manual entry, lookup-unavailable fallback, and validation.
- **Variants and triggers:** mock search is activated by typing `Lemon`; selecting a result fills address fields. Omitting `provider` displays all fields for the selected country. An `errors` prop passes field messages and `getAddressErrors` checks required fields.
- **API/dependencies:** docs expose `provider`, `errors`, and `getAddressErrors`; implementation, country-data dependency, lookup-provider interface, and validation rules remain unavailable.
- **Limits and Flozio fit:** the docs explicitly permit continued manual entry when lookup fails. This pattern could fit billing, company profile, or onboarding addresses, but only if Flozio needs country-specific address capture. The long country picker should be source-inspected before reuse; it cannot be assumed from the page text.
- **Evidence:** <https://vercel.com/geist/address-input>.

## Context Card

- **What the docs show:** a floating supplementary information card positioned above/below/left/right of a trigger, with start/center/end alignment. Trigger may be a custom-rendered link, button, or badge; docs say the default wrapper is a `div`.
- **Variants and triggers:** opens on hover and keyboard focus; closes on pointer exit or blur. The guidance calls for preserving an approximately 150 ms entry delay to avoid flashing while the pointer sweeps across a dense list. Escape closes and returns focus to trigger.
- **API/dependencies:** documented `align` and `render`; source, dismissal implementation, positioning dependency, and defaults are unavailable.
- **Limits and Flozio fit:** official guidance says use for short entity metadata such as user, deployment, project, or API key; use a tooltip for a one-line explanation and a drawer/detail page for long content. Avoid destructive actions and nested context cards; cap interactive content at one primary action. Strong fit for Flozio deployment, workspace, or integration previews.
- **Evidence:** <https://vercel.com/geist/context-card>.

## Progress

- **What the docs show:** a determinate progress bar with examples for custom maximum, dynamic colors, themes, stage stops, width, and height.
- **Variants and triggers:** progress reflects `value / max`; dynamic colors change with thresholds; stage stops represent multi-step work.
- **API/dependencies:** docs explicitly mention `max`, `value`, dynamic colors, and stops. The implementation, accessibility semantics, animation, defaults, and dependencies are unavailable.
- **Limits and Flozio fit:** official guidance distinguishes known-total work from Spinner for short indeterminate waits, Loading Dots for inline saving, and Gauge for quota/ratio. It recommends naming the work and units beside the bar and labeling genuine stages. Useful for Flozio imports, indexing, and deployment tasks if supported by source later.
- **Evidence:** <https://vercel.com/geist/progress>.
