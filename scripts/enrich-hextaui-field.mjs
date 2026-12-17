import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const catalogPath = path.resolve("component-research/hextaui/catalog.json");
const catalog = JSON.parse(await readFile(catalogPath, "utf8"));
const item = catalog.components.find((component) => component.id === "field");

Object.assign(item, {
  reviewStatus: "source-reviewed",
  appearance: "A composable form layout with label, control, supporting copy, status/error and optional character count. Field defaults to a vertical label/control stack; horizontal places label beside the control; responsive stacks first, then switches to horizontal at the FieldGroup container's md query. FieldGroup and FieldSet create nested vertical rhythms; FieldSet adds semantic grouping and a legend. Choice cards can be composed by wrapping a Field in its label. Label indicators can show an asterisk for required or an Optional note, inferred from child control required/aria-required state.",
  motionAndInteraction: "Base UI Field/Fieldset supply validation state, label/control association, validity messages, disabled state and native form semantics. FieldError can render Base UI validation matches or caller-provided errors; external errors are trimmed/deduplicated, and multiple messages become a list. Error rows animate grid height/opacity/margin over 200ms (150ms exit), measure size with useSizeMorph, and slide/fade content in; reduced motion disables wrapper transition. FieldStatus displays a drawn check only for dirty+valid and a fade/zoom alert icon for invalid. FieldCounter finds the first eligible input/textarea within its nearest Field, measures value/maxLength, tracks global input and form reset, and delegates formatted count to InputCount. FieldLabel's required/optional marker appears only when child fields indicate requiredness; it is decorative and aria-hidden. FieldSeparator adjusts vertical spacing when it has text.",
  variantComparison: "Compared all 15 examples: standard name/handle/bio form with on-blur/on-change validation and counter; standalone counter; caller-owned live username validation; controlled external email/password error arrays with deduplicated messages; Fieldset shipping-address group; optional and required indicator scopes separated by text divider; checkbox group; selectable add-on choice cards; disabled fieldset; standalone username input; long copy and multiple error messages; responsive profile settings rows; Arabic RTL input errors and horizontal checkbox; valid/invalid invite status icons; and browser-native password validation. Examples demonstrate field grouping and labels, input states, native/custom validation, indicators, counters, choice rows and responsive layout. They do not provide one form state engine or remote validation service.",
  propsAndDefaults: "Field forwards Base UI Root props and adds orientation=vertical (horizontal/responsive alternatives) and indicator; FieldGroup is polymorphic and adds indicator; FieldSet forwards Fieldset Root props and adds indicator; FieldLegend defaults variant=legend (or label). FieldLabel adds optionalText='Optional'; when outside Field it renders a standalone native label, inside Field it uses Base UI association. FieldError accepts Base UI match/render props plus errors[] of optional message objects and/or children; external messages deduplicate by exact trimmed string. FieldCounter forwards InputCount options other than length/maxLength/controlRef, which it derives. FieldSeparator forwards Separator props. FieldContent, FieldTitle are polymorphic div slots; FieldDescription is a p outside Field and a Base UI description inside. FieldStatus is an aria-hidden decorative status icon. FieldItem forwards Base UI Item props. FieldValidity re-exports Base UI Field.Validity. No form submit or application validation policy is imposed.",
  dependenciesAndAssets: ["@base-ui/react/field and fieldset", "@base-ui/react/merge-props and use-render", "class-variance-authority", "@tabler/icons-react check and alert-circle", "Hexta motion useSizeMorph and composed/merged refs", "Hexta Input/InputCount and Separator", "cn"],
  limitations: "Caller owns the actual controls, requiredness, validation rules, submit flow, async/server errors, error copy and accessible form grouping. Base UI native validation modes depend on the underlying form/input semantics; external errors passed to FieldError do not themselves set Field invalid, so callers should supply invalid state where needed. FieldCounter binds to the first eligible input/textarea found in the nearest field, so do not place multiple countable controls in one Field when using it. Its global input listener is filtered by target and cleaned up; form reset is synchronized on a deferred timeout. Required/optional indicator is visual only and does not mark the input required. Use actual native required/aria-required and associated labels. No browser behavior was tested.",
  flozioFit: "good",
  fitRationale: "Use to build consistent task/project forms with clear labels, helper text, validation, counters and compact grouped settings. It supports concise task creation and profile/configuration editing; keep labels and error messages task-specific, and reserve complex multi-step workflows for a broader form/page design.",
  tags: ["form-field", "form-layout", "validation", "field-error", "required-indicator", "optional-indicator", "character-counter", "fieldset", "choice-card", "responsive", "horizontal-field", "rtl", "disabled", "accessible-label"],
  evidence: "Direct review of pinned components/ui/field.tsx and all 15 field-folder example sources plus registry metadata at commit 2d312d6b3fca8be8d6af7ac5e301a0a674622296. Base UI validation and native form behavior is source-inferred; not live-verified."
});

catalog.counts.reviewedComponents += 1;
catalog.counts.reviewedExamples += item.publishedExampleCount;
catalog.reviewCursor = { nextComponent: "hover-card", nextExample: null };
await writeFile(catalogPath, JSON.stringify(catalog, null, 2) + "\n");

const reviewsPath = path.resolve("component-research/hextaui/source-reviews.md");
let reviews = await readFile(reviewsPath, "utf8");
reviews = reviews.replace("- [ ] field — Field (15 examples)", "- [x] field — Field (15 examples)");
reviews += `\n## field — Field\n\n${item.appearance}\n\n**Motion and input.** ${item.motionAndInteraction}\n\n**Example comparison.** ${item.variantComparison}\n\n**Configuration.** ${item.propsAndDefaults}\n\n**Fit and limits.** ${item.fitRationale} ${item.limitations}\n\n**Evidence.** ${item.evidence}\n`;
await writeFile(reviewsPath, reviews);

const readmePath = path.resolve("component-research/hextaui/README.md");
let readme = await readFile(readmePath, "utf8");
readme = readme.replace(/^- Source-reviewed: .*$/m, `- Source-reviewed: ${catalog.counts.reviewedComponents}/66; ${catalog.counts.reviewedExamples} examples reviewed; live-verified: 0; cursor: hover-card.`);
await writeFile(readmePath, readme);

console.log(`Reviewed field and ${item.publishedExampleCount} examples; ${catalog.counts.reviewedComponents}/66 components, ${catalog.counts.reviewedExamples}/653 examples; next: field-sets.`);
