import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const catalogPath = path.resolve("component-research/hextaui/catalog.json");
const catalog = JSON.parse(await readFile(catalogPath, "utf8"));
const item = catalog.components.find((component) => component.id === "kbd");

Object.assign(item, {
  reviewStatus: "source-reviewed",
  appearance: "A small inline keycap/shortcut marker. Keycap variant has a raised bottom-edge shadow and inset border; flat is a muted pill without the raised edge. Sizes sm/default/lg are about 18/20/24px high. Groups lay out simultaneous keys as adjacent caps separated by plus glyph/spacing; multiple sequential chords are separated by the word `then` by default. Labels adapt modifier glyphs to Apple versus non-Apple platforms; controls in buttons inherit current text color.",
  motionAndInteraction: "Kbd and KbdGroup render polymorphic native kbd elements. Supplying keys parses hotkey strings; `mod` maps to Command on Apple and Ctrl elsewhere; Apple chords concatenate glyphs and non-Apple chords join labels with plus. A hidden spoken-key label is rendered when the visible glyph differs from screen-reader wording. KbdGroup keys can encode simultaneous modifiers with `+` and sequential chords separated by whitespace; it renders each chord and a configurable separator. listen=true subscribes to global keydown/keyup and highlights a cap when every key in its parsed chord is held; pressed keycap moves down 1px, removes its shadow and changes surface. Repeated keydowns are ignored; blur/hidden document clears state; listeners attach only while subscribers exist. Reduced motion removes pressed translation. It observes and labels keys only: no shortcut callback, command routing or keyboard binding is installed.",
  variantComparison: "Compared all 8 examples: shortcut hints embedded in Search/Save/Undo buttons; composed Shift+mouse-click and icon-described Backspace help; live Cmd/Ctrl+Shift+P with nearby Mod+K and Shift displays; an interactive QWERTY keyboard map that highlights held keys; RTL text with a sequence and Escape cap; a definition list of named shortcuts including sequential G then D; sm/default/lg chord sizes; and keycap versus flat styling. Examples distinguish display-only chord notation from optional held-key highlighting; none wires the displayed shortcut to application behavior.",
  propsAndDefaults: "Kbd accepts polymorphic native kbd props and optional variant=keycap, size=default, keys string and listen=false. If nested in KbdGroup it inherits group variant/size/listen unless locally overridden. KbdGroup accepts polymorphic kbd props, variant, size, keys, listen and separator='then'; when keys is supplied it generates caps, otherwise it renders custom children. `kbdVariants` and `useHeldKeys` are exported. With keys prop, chord parsing displays the first chord only; use KbdGroup for sequences. Without keys, string children are parsed for pressed tracking but rendered as supplied text.",
  dependenciesAndAssets: ["@base-ui/react/merge-props and use-render for polymorphic kbd slots", "class-variance-authority and cn", "Hexta useHeldKeys global keyboard subscription", "Hexta parseHotkey/keyLabel/spokenKey/useIsApple helpers", "No image/icon assets required"],
  limitations: "A visual shortcut hint is not proof that Flozio implements that shortcut; only show actions the product actually handles and document the binding separately. Kbd's built-in listener provides presentation feedback only. The global listener observes key events while any listening Kbd is mounted, so it may highlight typing keys and should be reserved for a keyboard visualization/help context. OS detection and server rendering can briefly produce platform-specific labels; test platform output for supported clients if exact labeling matters. In custom children mode the component cannot infer the screen-reader phrase, so include an sr-only label for icon-only keycaps. No runtime keyboard or screen-reader checks were performed.",
  flozioFit: "conditional",
  fitRationale: "Use to teach real implemented shortcuts in command-palette, editor or dense task-workspace help, or to decorate a button with its actual keyboard binding. It is not itself a command system, so do not imply unsupported shortcuts.",
  tags: ["keyboard-shortcut", "keycap", "kbd", "shortcut-hint", "modifier-keys", "sequential-chord", "apple-labels", "screen-reader-label", "held-key-feedback", "rtl", "button-hint"],
  evidence: "Direct review of pinned components/ui/kbd.tsx, hooks/use-held-keys.ts, lib/hotkey.ts and all 8 kbd-folder example sources plus registry metadata at commit 2d312d6b3fca8be8d6af7ac5e301a0a674622296. Source-inferred; no live keyboard/platform checks were performed."
});

catalog.counts.reviewedComponents += 1;
catalog.counts.reviewedExamples += item.publishedExampleCount;
catalog.reviewCursor = { nextComponent: "label", nextExample: null };
await writeFile(catalogPath, JSON.stringify(catalog, null, 2) + "\n");

const reviewsPath = path.resolve("component-research/hextaui/source-reviews.md");
let reviews = await readFile(reviewsPath, "utf8");
reviews = reviews.replace("- [ ] kbd — Kbd (8 examples)", "- [x] kbd — Kbd (8 examples)");
reviews += `\n## kbd — Kbd\n\n${item.appearance}\n\n**Motion and input.** ${item.motionAndInteraction}\n\n**Example comparison.** ${item.variantComparison}\n\n**Configuration.** ${item.propsAndDefaults}\n\n**Fit and limits.** ${item.fitRationale} ${item.limitations}\n\n**Evidence.** ${item.evidence}\n`;
await writeFile(reviewsPath, reviews);

const readmePath = path.resolve("component-research/hextaui/README.md");
let readme = await readFile(readmePath, "utf8");
readme = readme.replace(/^- Source-reviewed: .*$/m, `- Source-reviewed: ${catalog.counts.reviewedComponents}/66; ${catalog.counts.reviewedExamples} examples reviewed; live-verified: 0; cursor: label.`);
await writeFile(readmePath, readme);

console.log(`Reviewed kbd and ${item.publishedExampleCount} examples; ${catalog.counts.reviewedComponents}/66 components, ${catalog.counts.reviewedExamples}/653 examples; next: label.`);
