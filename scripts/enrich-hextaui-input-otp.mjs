import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const catalogPath = path.resolve("component-research/hextaui/catalog.json");
const catalog = JSON.parse(await readFile(catalogPath, "utf8"));
const item = catalog.components.find((component) => component.id === "input-otp");

Object.assign(item, {
  reviewStatus: "source-reviewed",
  appearance: "A row of individually framed character cells, either joined into one segmented strip or separated into independent rounded squares. Each slot is a real transparent input over its visible character, with focused/selected/invalid/loading/success styling; optional separators divide groups (usually 3+3). Sizes are sm/default/lg and the default 36px cells grow to 44px on coarse pointers. Optional animated rendering overlays the native text with visible glyphs/mask bullets and transient ghost characters.",
  motionAndInteraction: "Base UI OTPField owns focus movement between slots, clipboard paste, length completion and validationType filtering. Root controls or stores the code, strips whitespace, filters numeric by default (or alpha/alphanumeric/none) and then applies normalizeValue followed by filtering again and truncates to length. When the full value is selected with Ctrl/Cmd+A, the next printable input or paste replaces it; Copy copies the whole code and Cut copies then clears. Emptying the code refocuses the first slot. Loading status sets aria-busy and readOnly; success/error labels are announced with a role=status region. Error status or aria-invalid marks all slots invalid; entering error while animated shakes the root for 400ms. With animated=true, typed/fill glyphs enter with fade/translate/scale/blur over 340ms, pasted multi-character fills stagger 45ms per slot (max 8 steps); removal leaves a ghost fading/translating/scaling for 180ms, staggered 25ms per slot (max 8); shifted characters slide into place over 240ms. Reduced motion shortens enter to 150ms opacity-only and ghost exits to 100ms opacity-only, and skips shift motion. Loading glyph animation loops 1.2s (reduced motion uses a pulse); success glyphs pop over 360ms with 40ms slot stagger. Masked mode displays bullets in the visible layer while actual input value remains accessible to the control. Default animated=false.",
  variantComparison: "Compared all 15 examples: basic labelled 6-digit joined code split 3+3; standard 6 separate squares; controlled state output; animated separate slots with external fill/clear buttons; custom 2+2+2 dot separators; simulated verify flow (1.2s wait, success for 123456, otherwise error then clear/reset after 900ms); disabled partial code; Field integration with completion-time expiry error; native form name/required/autoSubmit; externally invalid code with described error; 4-digit masked PIN; Arabic RTL code with per-slot localized labels; alphanumeric uppercase 8-character recovery code; sm/default/lg 4-slot sizes; and loading/success/error/idle status toggles on a filled animated code. Flavors cover joined/separate grouping, status, masking, length/type, sizing, direction and animation; verification logic is caller code.",
  propsAndDefaults: "InputOTP forwards Base UI OTPField Root props and requires length. Defaults: value uncontrolled from defaultValue='', validationType=numeric, variant=joined, size=default, animated=false, mask=false, status=idle, readOnly=false, disabled=false. normalizeValue transforms accepted text; onValueChange receives normalized value and Base UI change details; onValueComplete, name, required, autoSubmit, id, autoComplete and other primitive props pass through. status may be idle/loading/success/error; loadingLabel/successLabel/errorLabel customize announcements. InputOTPGroup is polymorphic and inherits variant/size. InputOTPSlot forwards each Base UI OTP Input slot props and can override className; unlabeled slots receive `Character N of length` aria-labels, except callers should provide a root label or explicit per-slot labels for clarity. InputOTPSeparator forwards Base UI separator props and defaults to an aria-hidden minus icon. inputOTPGroupVariants/inputOTPSlotVariants are exported for styling.",
  dependenciesAndAssets: ["@base-ui/react/otp-field", "@base-ui/react/direction-provider", "class-variance-authority", "Hexta motion easeOut/reduced-motion helpers", "Tabler minus icon", "Hexta theme keyframes input-otp-wave/pulse/pop and button-shake", "Web Animations API for slot glyphs/ghosts"],
  limitations: "An OTP input is appropriate only for short verification/PIN/recovery codes; it is not a general multi-part text field. Verification, resend/expiry policy, rate limiting and remote checks belong to the caller. The default numeric validation rejects letters; use alpha/alphanumeric/none and normalization deliberately. Use an accessible root name and descriptive help/error text; automatic per-slot labels are mechanical, not a substitute for explaining what code is requested. Loading locks editing; success/error does not. Animated glyphs and ghosts require Web Animations API and visually duplicate the native input text, so source declares aria-hidden decoration. Mobile keyboard/autofill and Base UI paste/focus semantics were not runtime tested. `autoSubmit` delegates to Base UI OTPField and requires an enclosing form; no browser form behavior was checked.",
  flozioFit: "conditional",
  fitRationale: "Use only if Flozio has a genuine one-time verification or short recovery-code step, such as secure account confirmation; it has no ordinary task/project workflow use. Do not add a code gate unless the product actually requires it.",
  tags: ["otp", "verification-code", "pin", "recovery-code", "six-digit-code", "masked-input", "paste", "autofill", "loading-state", "success-state", "error-state", "animated-input", "rtl", "form"],
  evidence: "Direct review of pinned components/ui/input-otp.tsx, OTP animation keyframes in registry/app CSS, and all 15 input-otp-folder example sources plus registry metadata at commit 2d312d6b3fca8be8d6af7ac5e301a0a674622296. Base UI keyboard, paste, completion and form behavior is source-inferred; not live-verified."
});

catalog.counts.reviewedComponents += 1;
catalog.counts.reviewedExamples += item.publishedExampleCount;
catalog.reviewCursor = { nextComponent: "kbd", nextExample: null };
await writeFile(catalogPath, JSON.stringify(catalog, null, 2) + "\n");

const reviewsPath = path.resolve("component-research/hextaui/source-reviews.md");
let reviews = await readFile(reviewsPath, "utf8");
reviews = reviews.replace("- [ ] input-otp — Input OTP (15 examples)", "- [x] input-otp — Input OTP (15 examples)");
reviews += `\n## input-otp — Input OTP\n\n${item.appearance}\n\n**Motion and input.** ${item.motionAndInteraction}\n\n**Example comparison.** ${item.variantComparison}\n\n**Configuration.** ${item.propsAndDefaults}\n\n**Fit and limits.** ${item.fitRationale} ${item.limitations}\n\n**Evidence.** ${item.evidence}\n`;
await writeFile(reviewsPath, reviews);

const readmePath = path.resolve("component-research/hextaui/README.md");
let readme = await readFile(readmePath, "utf8");
readme = readme.replace(/^- Source-reviewed: .*$/m, `- Source-reviewed: ${catalog.counts.reviewedComponents}/66; ${catalog.counts.reviewedExamples} examples reviewed; live-verified: 0; cursor: kbd.`);
await writeFile(readmePath, readme);

console.log(`Reviewed input-otp and ${item.publishedExampleCount} examples; ${catalog.counts.reviewedComponents}/66 components, ${catalog.counts.reviewedExamples}/653 examples; next: kbd.`);
