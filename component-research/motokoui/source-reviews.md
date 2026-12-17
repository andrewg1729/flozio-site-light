# Motoko UI source review

Pinned source revision: be95b4e59d600c0052751f41b92a359127663fb9; public repository https://github.com/motoko-ui/motokoui; MIT license. Retrieved 2026-10-30. Scope: all 18 public free registry UI items. The catalog records 67 per-item evidence hashes across implementation, registry payload, demo, and available component docs; 18/18 demos compared. Source-inferred only; live verification 0.

The published unit is copy-source for shadcn/Tailwind, not an independently versioned component package. Every item below was reviewed from its pinned implementation together with its exact registry payload and demo.

## Button (button)

- **Appearance and motion:** Inset-lit beveled button; seven variant keys (primary/default alias, secondary, outline, ghost, destructive, link), four sizes (sm/default/lg/icon); active scale .99. Radix Slot supports asChild.
- **Interaction and state:** Native button activation; hover/focus/press feedback. Demo compares variants, sizes, disabled and icon.
- **Props, defaults, variants:** variant=primary; size=default; asChild=false; isDisabled=false.
- **Dependencies:** @radix-ui/react-slot, class-variance-authority; registry dependencies: utils
- **Limits and Flozio fit (candidate):** 
- **Tags:** button, a, polished, with, primary, secondary, and, semantic, variants
- **Evidence:** apps/www/registry/motokoui/button.tsx, apps/www/registry/example/button-demo.tsx, apps/www/public/r/button.json, apps/www/content/docs/components/button.mdx. Exact SHA-256 and byte lengths are in catalog.json.

## Badge (badge)

- **Appearance and motion:** Compact full-pill status label; default, secondary, success, warning, destructive, outline; icons inherit compact sizing.
- **Interaction and state:** Static span; no interaction; 200ms color transition.
- **Props, defaults, variants:** variant=default; six visual variants.
- **Dependencies:** class-variance-authority; registry dependencies: utils
- **Limits and Flozio fit (candidate):** 
- **Tags:** badge, compact, status, and, label, pills, with, motoko, surface, tokens
- **Evidence:** apps/www/registry/motokoui/badge.tsx, apps/www/registry/example/badge-demo.tsx, apps/www/public/r/badge.json, apps/www/content/docs/components/badge.mdx. Exact SHA-256 and byte lengths are in catalog.json.

## Rainbow Button (rainbow-button)

- **Appearance and motion:** Charcoal/white button with continuously scrolling five-color border and blurred glow, 2s linear loop; four sizes; CSS colors and speed configurable.
- **Interaction and state:** Native button/Slot activation; hover and pressed feedback; always-running CSS keyframes.
- **Props, defaults, variants:** size=default; asChild=false; isDisabled=false; rainbow-speed=2s.
- **Dependencies:** @radix-ui/react-slot, class-variance-authority; registry dependencies: utils
- **Limits and Flozio fit (caution):** 
- **Tags:** rainbow, button, a, black, white, in, dark, mode, with, an, animated, border
- **Evidence:** apps/www/registry/motokoui/rainbow-button.tsx, apps/www/registry/example/rainbow-button-demo.tsx, apps/www/public/r/rainbow-button.json, apps/www/content/docs/components/rainbow-button.mdx. Exact SHA-256 and byte lengths are in catalog.json.

## Input (input)

- **Appearance and motion:** Raised text field with 2px border, optional icon/label and hover/focus highlight; hardcoded type=text and narrow native-prop subset.
- **Interaction and state:** Controlled typing/change; useId associates label.
- **Props, defaults, variants:** icon,label,minLength,maxLength,value,placeholder,disabled,name,className,classNameInput,classNameLabel,onChange; no defaultValue.
- **Dependencies:** ; registry dependencies: utils
- **Limits and Flozio fit (candidate):** 
- **Tags:** input, a, text, field, with, motoko, surface, styles, hover, and, focus, borders
- **Evidence:** apps/www/registry/motokoui/input.tsx, apps/www/registry/example/input-demo.tsx, apps/www/public/r/input.json, apps/www/content/docs/components/input.mdx. Exact SHA-256 and byte lengths are in catalog.json.

## Select (select)

- **Appearance and motion:** Raised trigger opens portaled panel docked below; selected dot and chevron; 300px max height. Compound API plus flat SelectKit; sizes default/sm.
- **Interaction and state:** Click selects/closes; outside pointer closes; Escape returns focus. Repositions on resize/scroll. Custom listbox item is div with Enter/Space only: no arrow key, focus/highlight model; no viewport collision flip.
- **Props, defaults, variants:** value/defaultValue/onValueChange, placeholder,disabled; item value required; kit options [{value,label}].
- **Dependencies:** lucide-react; registry dependencies: utils
- **Limits and Flozio fit (candidate):** 
- **Tags:** select, a, compound, dropdown, with, motoko, surface, styles, and, simple, options, kit
- **Evidence:** apps/www/registry/motokoui/select.tsx, apps/www/registry/example/select-demo.tsx, apps/www/public/r/select.json, apps/www/content/docs/components/select.mdx. Exact SHA-256 and byte lengths are in catalog.json.

## Modal (modal)

- **Appearance and motion:** Centered max-w-md dialog; blurred dark scrim; content enters y12/scale.97/blur4, exits y8/scale.98; includes Header/Footer/Title/Description/Trigger/Portal/Close; X shown by default.
- **Interaction and state:** Radix Dialog handles focus/Escape/outside/semantics; controlled or uncontrolled; overlay fade .2s, content spring .35s; footer reverses actions on narrow screens.
- **Props, defaults, variants:** open/defaultOpen/onOpenChange; showCloseButton=true; content max-w-md.
- **Dependencies:** @radix-ui/react-dialog, lucide-react, motion; registry dependencies: utils
- **Limits and Flozio fit (candidate):** 
- **Tags:** modal, a, centered, dialog, with, soft, motoko, motion, blur, scale, and, spring, settle
- **Evidence:** apps/www/registry/motokoui/modal.tsx, apps/www/registry/example/modal-demo.tsx, apps/www/public/r/modal.json, apps/www/content/docs/components/modal.mdx. Exact SHA-256 and byte lengths are in catalog.json.

## Tabs (tabs)

- **Appearance and motion:** Horizontal pill rail with spring-moving active background; selected panel fades and rises 6px over .2s. Inactive panel unmounts unless forceMount.
- **Interaction and state:** Click changes value; custom tablist supports arrow keys/Home/End, wrapping and disabled skipping. disableAnimation disables panel entrance but not active pill spring.
- **Props, defaults, variants:** value/defaultValue='',onValueChange,disableAnimation=false; trigger/content require value; forceMount=false.
- **Dependencies:** motion; registry dependencies: utils
- **Limits and Flozio fit (candidate):** 
- **Tags:** tabs, animated, pill, with, the, same, soft, motion, used, in, preview, code
- **Evidence:** apps/www/registry/motokoui/tabs.tsx, apps/www/registry/example/tabs-demo.tsx, apps/www/public/r/tabs.json, apps/www/content/docs/components/tabs.mdx. Exact SHA-256 and byte lengths are in catalog.json.

## Accordion (accordion)

- **Appearance and motion:** Divided disclosure rows; chevron rotates. Height/opacity open-close (.28/.2s), inner text fades/slides 6px and blur2; closed content inert.
- **Interaction and state:** Radix provides single/multiple, collapsible, keyboard and semantics; controlled/uncontrolled. disableAnimation uses non-motion content.
- **Props, defaults, variants:** type single|multiple required; collapsible=false; value/defaultValue/onValueChange; disableAnimation=false.
- **Dependencies:** @radix-ui/react-accordion, lucide-react, motion; registry dependencies: utils
- **Limits and Flozio fit (candidate):** 
- **Tags:** accordion, soft, motoko, disclosure, panels, smooth, height, settle, content, fade, and, a, rotating, chevron
- **Evidence:** apps/www/registry/motokoui/accordion.tsx, apps/www/registry/example/accordion-demo.tsx, apps/www/public/r/accordion.json, apps/www/content/docs/components/accordion.mdx. Exact SHA-256 and byte lengths are in catalog.json.

## Tooltip (tooltip)

- **Appearance and motion:** Small dark floating hint with arrow, white type, shadow; fade/zoom/directional slide; portal; top/right/bottom/left.
- **Interaction and state:** Radix hover/focus behavior; provider delay 200ms, skip delay100; content sideOffset8; accepts primitive placement props.
- **Props, defaults, variants:** delayDuration=200ms; skipDelayDuration=100ms; sideOffset=8.
- **Dependencies:** @radix-ui/react-tooltip; registry dependencies: utils
- **Limits and Flozio fit (candidate):** 
- **Tags:** tooltip, a, compact, motoko, hint, that, appears, on, hover, or, focus
- **Evidence:** apps/www/registry/motokoui/tooltip.tsx, apps/www/registry/example/tooltip-demo.tsx, apps/www/public/r/tooltip.json, apps/www/content/docs/components/tooltip.mdx. Exact SHA-256 and byte lengths are in catalog.json.

## Notch (notch)

- **Appearance and motion:** Dark pill toolbar; closed row of icon option groups, selected value and dividers; group opens staggered list and shell layout spring. top/bottom/inline; safe-area padding; edge reveal/blur.
- **Interaction and state:** Choose group then option; supports controlled/local selection and callbacks; close on select; outside pointerdown/Escape close. role listbox/options and buttons, but trigger aria-expanded hardcoded false; no roving keyboard.
- **Props, defaults, variants:** items required; position=bottom,align=center,closeOnSelect=true,showSelectedValue=true,showDividers=true,offset=24,reveal=true.
- **Dependencies:** motion; registry dependencies: utils
- **Limits and Flozio fit (candidate):** 
- **Tags:** notch, a, morphing, black, toolbar, the, shell, expands, into, options, with, staggered, motion
- **Evidence:** apps/www/registry/motokoui/notch.tsx, apps/www/registry/example/notch-demo.tsx, apps/www/public/r/notch.json, apps/www/content/docs/components/notch.mdx. Exact SHA-256 and byte lengths are in catalog.json.

## GitHub Sky (github-sky)

- **Appearance and motion:** Dark glass card with 150-300 twinkling stars (default220), one amber star, parallax/glow, discovery ripple, revealed CTA; star flies to GitHub icon then navigates.
- **Interaction and state:** Seeded positions default42. Pointer proximity discovers; focus/click reveal; resize observer plus per-frame DOM update. .95s flight; reduced-motion reveals immediately/skips sky loop; onStar callback first.
- **Props, defaults, variants:** href required; starCount=220 clamped150..300; seed=42; initiallyRevealed=false; openInNewTab=true; headline/button/hint defaults.
- **Dependencies:** motion, lucide-react; registry dependencies: utils
- **Limits and Flozio fit (caution):** 
- **Tags:** github, sky, an, interactive, night, card, find, the, real, star, then, project, on
- **Evidence:** apps/www/registry/motokoui/github-sky.tsx, apps/www/registry/example/github-sky-demo.tsx, apps/www/public/r/github-sky.json, apps/www/content/docs/components/github-sky.mdx. Exact SHA-256 and byte lengths are in catalog.json.

## Morph Floating Menu (morph-floating-menu)

- **Appearance and motion:** Pill morphs to rounded nav panel with header, close X, icon links/actions and staggered y-10/blur4 entries; top/bottom/inline and safe-area support.
- **Interaction and state:** Controlled/default open; trigger opens; Escape/outside closes; callbacks, links navigate; closeOnSelect. role=menu/menuitem; no keyboard arrows, focus transfer/trap; trigger aria-expanded hardcoded false; no reduced-motion.
- **Props, defaults, variants:** items required; position=bottom,align=center,defaultOpen=false,closeOnSelect=true,triggerLabel=Menu,triggerIcon=Menu,label=Navigation,offset=24,reveal=true.
- **Dependencies:** motion, lucide-react; registry dependencies: utils
- **Limits and Flozio fit (candidate):** 
- **Tags:** morph, floating, menu, a, compact, pill, that, morphs, into, navigation, with, staggered, motion
- **Evidence:** apps/www/registry/motokoui/morph-floating-menu.tsx, apps/www/registry/example/morph-floating-menu-demo.tsx, apps/www/public/r/morph-floating-menu.json, apps/www/content/docs/components/morph-floating-menu.mdx. Exact SHA-256 and byte lengths are in catalog.json.

## Theme Switcher (theme-switcher)

- **Appearance and motion:** Icon sun/moon, sliding light/dark toggle, or segmented light/dark/system; 3 sizes; CSS transitions; hydration-safe skeleton.
- **Interaction and state:** next-themes integration; cycles or controlled value/defaultValue; onThemeChange; optional labels; disableAnimation.
- **Props, defaults, variants:** variant=icon,size=default; default themes light/dark; segmented light/dark/system; showLabels=false; disableAnimation=false.
- **Dependencies:** next-themes, lucide-react; registry dependencies: utils
- **Limits and Flozio fit (candidate):** 
- **Tags:** theme, switcher, lightweight, light, dark, control, icon, toggle, and, segmented, variants, with, smooth, css, motion
- **Evidence:** apps/www/registry/motokoui/theme-switcher.tsx, apps/www/registry/example/theme-switcher-demo.tsx, apps/www/public/r/theme-switcher.json, apps/www/content/docs/components/theme-switcher.mdx. Exact SHA-256 and byte lengths are in catalog.json.

## Waves Shader (waves-shader)

- **Appearance and motion:** Fullscreen WebGL canvas with layered procedural color waves, noise, shading/grain, cursor distortion; 5-octave fbm; no image assets.
- **Interaction and state:** WebGL setup; DPR<=2, <=2M pixels; Resize/Intersection/visibility listeners pause when hidden/out of view; releases context on cleanup. No shader error fallback, no reduced-motion; time animates continuously.
- **Props, defaults, variants:** className only; palette/speed/uniforms internal.
- **Dependencies:** ; registry dependencies: 
- **Limits and Flozio fit (caution):** 
- **Tags:** waves, shader, soft, animated, a, zero, dependency, webgl, canvas, background
- **Evidence:** apps/www/registry/motokoui/waves-shader.tsx, apps/www/registry/example/waves-shader-demo.tsx, apps/www/public/r/waves-shader.json. Exact SHA-256 and byte lengths are in catalog.json.

## Text Shimmer (text-shimmer)

- **Appearance and motion:** Text-clipped metallic gray/white gradient with narrow specular stripe sweeping across; dark mode adjusts gradient.
- **Interaction and state:** Motion frame loop moves gradient; duration sets sweep and delay start; reduced-motion freezes offset though frame callback remains subscribed.
- **Props, defaults, variants:** children required; duration=2.2s; delay=0; span props sans motion handlers.
- **Dependencies:** motion; registry dependencies: utils
- **Limits and Flozio fit (caution):** 
- **Tags:** text, shimmer, metallic, gradient, sweep, across, a, white, like, light, on, brushed, metal
- **Evidence:** apps/www/registry/motokoui/text-shimmer.tsx, apps/www/registry/example/text-shimmer-demo.tsx, apps/www/public/r/text-shimmer.json. Exact SHA-256 and byte lengths are in catalog.json.

## Letter Morph (letter-morph)

- **Appearance and motion:** Two text layers fuse/crossfade via SVG alpha-threshold goo filter: whole words, not letters; width reserves longest word; demo BUILD/CREATE/SHIP.
- **Interaction and state:** RAF cycle: morph1.2s, cooldown1.5s; blur/opacity max100px. Unique useId filter; empty list yields null. Reduced motion removes morph but still changes announced label periodically.
- **Props, defaults, variants:** words required; morphTime=1.2s; cooldownTime=1.5s; textClassName.
- **Dependencies:** ; registry dependencies: utils
- **Limits and Flozio fit (candidate):** 
- **Tags:** letter, morph, words, gooey, into, each, other, blur, fused, by, an, svg, threshold, filter
- **Evidence:** apps/www/registry/motokoui/letter-morph.tsx, apps/www/registry/example/letter-morph-demo.tsx, apps/www/public/r/letter-morph.json. Exact SHA-256 and byte lengths are in catalog.json.

## AI Prompt Input (ai-prompt-input)

- **Appearance and motion:** Layered rounded auto-growing composer (1-8 rows); rotating prompt; tool chips, plus menu, model picker, mic/voice and animated send/loading/success. Demo fakes 1.4s loading then success/clear.
- **Interaction and state:** Controlled/uncontrolled prompt/model/research/search; Enter submits trimmed except shift/IME; six placeholder examples at3.2s. Tools/uploads/connectors callbacks are affordances. Mic is simulated: after1.1s inserts callback/default canned transcript, no speech API; no backend/model request. Voice state visual only.
- **Props, defaults, variants:** defaultValue=''; placeholders 6; interval=3200ms; maxLength=4000; minRows=1,maxRows=8; toolbar/actions/modelSelector=true; status=idle; research/search=false.
- **Dependencies:** motion, lucide-react; registry dependencies: utils, ai-model-selector
- **Limits and Flozio fit (candidate):** 
- **Tags:** ai, prompt, input, a, premium, composer, with, rotating, placeholders, floating, toolbar, and, animated, model, selector
- **Evidence:** apps/www/registry/motokoui/ai-prompt-input.tsx, apps/www/registry/example/ai-prompt-input-demo.tsx, apps/www/public/r/ai-prompt-input.json. Exact SHA-256 and byte lengths are in catalog.json.

## AI Model Selector (ai-model-selector)

- **Appearance and motion:** Cursor-like model trigger and list, active highlight, stagger entry, hover details panel, pencil editor for effort/context/Fast/Thinking. Four hardcoded samples: Opus4.5, Cursor Grok4.5, GPT-5, Gemini2.5.
- **Interaction and state:** Controlled/uncontrolled selection/open; per-model config cache; click selects/closes/refocuses; arrows/Home/End/Enter/Space/Escape; outside closes. Side panel details/edit; reduced-motion for major transitions. top/bottom placement does not collision-flip; edit-chip press remains animated. Models/capabilities are sample data.
- **Props, defaults, variants:** models=DEFAULT_AI_MODELS; value/defaultValue selection; open=false; disabled=false; side=top; selection id/effort/context/fast/thinking; ModelSelectorKit.
- **Dependencies:** motion, lucide-react; registry dependencies: utils
- **Limits and Flozio fit (candidate):** 
- **Tags:** ai, model, selector, a, cursor, style, picker, with, effort, context, fast, thinking, and, an, edit, flyout
- **Evidence:** apps/www/registry/motokoui/ai-model-selector.tsx, apps/www/registry/example/ai-model-selector-demo.tsx, apps/www/public/r/ai-model-selector.json. Exact SHA-256 and byte lengths are in catalog.json.
