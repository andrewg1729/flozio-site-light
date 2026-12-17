import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const catalogPath = path.join(root, "component-research/reactbits/catalog.json");
const sourceRoot = path.join(root, ".component-lab-cache/react-bits-source");
const outputRoot = path.join(root, ".component-lab-cache/reactbits-mercury/drafts");
const catalog = JSON.parse(await fs.readFile(catalogPath, "utf8"));
const promptVersion = "reactbits-source-lane-v6-action-mapping";

async function readInceptionApiKey() {
  if (process.env.INCEPTION_API_KEY) return process.env.INCEPTION_API_KEY;
  try {
    const contents = await fs.readFile(path.join(root, ".env"), "utf8");
    for (const line of contents.split(/\r?\n/)) {
      const match = line.match(/^\s*(?:export\s+)?INCEPTION_API_KEY\s*=\s*(.*?)\s*$/);
      if (!match) continue;
      let value = match[1];
      if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) value = value.slice(1, -1);
      else value = value.replace(/\s+#.*$/, "").trim();
      if (value) return value;
    }
  } catch (error) {
    if (error?.code !== "ENOENT") throw error;
  }
  return null;
}

const inceptionApiKey = await readInceptionApiKey();
const args = new Map(process.argv.slice(2).map((arg) => {
  const [key, ...value] = arg.replace(/^--/, "").split("=");
  return [key, value.join("=") || true];
}));
const numberArg = (name, fallback, min, max) => {
  const value = Number(args.get(name) ?? fallback);
  if (!Number.isInteger(value) || value < min || value > max) throw new Error(`--${name} must be an integer from ${min} to ${max}`);
  return value;
};
const workers = numberArg("workers", 3, 1, 8);
const limit = args.has("limit") ? numberArg("limit", 1, 1, 10000) : Infinity;
const model = String(args.get("model") || process.env.MERCURY_MODEL || "mercury-3");
const forced = Boolean(args.get("force"));
const dryRun = Boolean(args.get("dry-run"));
const selectedIds = args.has("ids") ? new Set(String(args.get("ids")).split(",").map((id) => id.trim()).filter(Boolean)) : null;

const schema = {
  name: "reactbits_source_review_draft",
  strict: true,
  schema: {
    type: "object", additionalProperties: false,
    properties: {
      review_description: { type: "string" },
      interaction: { type: "string" },
      motion_profile: {
        type: "object", additionalProperties: false,
        properties: { mechanism: { type: "string" }, trigger: { type: "string" }, lifecycle: { type: "string" } },
        required: ["mechanism", "trigger", "lifecycle"]
      },
      flavor_differences: {
        type: "array",
        items: { type: "object", additionalProperties: false, properties: { flavor: { type: "string" }, source_difference: { type: "string" } }, required: ["flavor", "source_difference"] }
      }
    },
    required: ["review_description", "interaction", "motion_profile", "flavor_differences"]
  }
};

function relevantExcerpt(text, file) {
  const lines = text.split(/\r?\n/);
  const keep = new Set();
  const addRange = (start, end) => {
    for (let i = Math.max(0, start); i <= Math.min(lines.length - 1, end); i++) keep.add(i);
  };
  addRange(0, 49);
  addRange(Math.max(0, lines.length - 35), lines.length - 1);
  const signal = /useEffect|useLayoutEffect|useState|useRef|requestAnimationFrame|matchMedia|prefers-reduced-motion|ResizeObserver|IntersectionObserver|addEventListener|on(?:Click|KeyDown|KeyUp|Pointer|Mouse|Touch|Wheel|Scroll|Focus|Blur|Submit|Change)|aria-|tabIndex|role=|animation|transition|@media|@keyframes|data-(?:open|active|state|expanded|collapsed)|setTimeout|setInterval/i;
  for (let i = 0; i < lines.length; i++) if (signal.test(lines[i])) addRange(i - 2, i + 3);
  const maxLines = file.endsWith(".css") ? 180 : 260;
  const indexes = [...keep].sort((a, b) => a - b);
  const chosen = indexes.length > maxLines ? [...new Set([...indexes.slice(0, 90), ...indexes.slice(-Math.max(0, maxLines - 90))])].sort((a, b) => a - b) : indexes;
  let out = "";
  let prev = -2;
  for (const i of chosen) {
    if (i > prev + 1) out += "… [omitted source lines] …\n";
    out += `${String(i + 1).padStart(4, " ")} | ${lines[i]}\n`;
    prev = i;
  }
  return out;
}

async function loadItem(item) {
  const variants = [];
  for (const variant of item.variants) {
    const files = [];
    for (const rel of variant.sourceFiles || []) {
      const abs = path.resolve(sourceRoot, rel);
      if (!abs.startsWith(`${sourceRoot}${path.sep}`)) throw new Error(`Unsafe source path: ${rel}`);
      const text = await fs.readFile(abs, "utf8");
      files.push({ path: rel, excerpt: relevantExcerpt(text, rel), sha256: crypto.createHash("sha256").update(text).digest("hex") });
    }
    variants.push({
      flavor: variant.flavor || variant.name,
      source_files: files,
      imports: variant.imports,
      dependencies: variant.dependencies,
      props: variant.propNames,
      defaults: variant.propDefaults
    });
  }
  const expectedFlavors = variants.map((x) => x.flavor);
  const sourceHash = crypto.createHash("sha256").update(JSON.stringify({ variants: variants.map((v) => [v.flavor, v.source_files.map((f) => [f.path, f.sha256]), v.imports, v.dependencies, v.props, v.defaults]), officialExampleProps: item.officialExampleProps })).digest("hex");
  return {
    id: item.id,
    title: item.title,
    source_commit: catalog.sourceCommit,
    source_bundle_sha256: sourceHash,
    expected_flavors: expectedFlavors,
    official_example_props: item.officialExampleProps,
    variants
  };
}

function validateDraft(draft, expectedFlavors) {
  const errors = [];
  if (typeof draft?.review_description !== "string" || !draft.review_description.trim()) errors.push("review_description is empty");
  if (typeof draft?.interaction !== "string" || !draft.interaction.trim()) errors.push("interaction is empty");
  const wordCount = (value) => String(value || "").trim().split(/\s+/).filter(Boolean).length;
  if (wordCount(draft?.review_description) > 24) errors.push("review_description exceeds 24 words");
  if (wordCount(draft?.interaction) > 24) errors.push("interaction exceeds 24 words");
  for (const field of ["mechanism", "trigger", "lifecycle"]) {
    if (typeof draft?.motion_profile?.[field] !== "string" || !draft.motion_profile[field].trim()) errors.push(`motion_profile.${field} is empty`);
    else if (wordCount(draft.motion_profile[field]) > 32) errors.push(`motion_profile.${field} exceeds 32 words`);
  }
  if (!Array.isArray(draft?.flavor_differences) || draft.flavor_differences.length !== expectedFlavors.length) {
    errors.push(`expected ${expectedFlavors.length} flavor notes, got ${Array.isArray(draft?.flavor_differences) ? draft.flavor_differences.length : "missing"}`);
  } else {
    const names = draft.flavor_differences.map((x) => x.flavor);
    if (JSON.stringify(names) !== JSON.stringify(expectedFlavors)) errors.push(`flavor names/order mismatch: ${JSON.stringify(names)}`);
    for (const [i, note] of draft.flavor_differences.entries()) if (typeof note.source_difference !== "string" || !note.source_difference.trim()) errors.push(`flavor_differences[${i}].source_difference is empty`);
  }
  return errors;
}

async function readCached(id, sourceHash) {
  try {
    const cached = JSON.parse(await fs.readFile(path.join(outputRoot, `${encodeURIComponent(id)}.json`), "utf8"));
    return cached.source_bundle_sha256 === sourceHash && cached.prompt_version === promptVersion ? cached : null;
  } catch { return null; }
}

async function callMercury(input, correction = "") {
  if (!inceptionApiKey) throw new Error("INCEPTION_API_KEY is not set in the process environment or root .env file.");
  const startedAt = performance.now();
  const payload = {
    model,
    reasoning_effort: process.env.MERCURY_REASONING_EFFORT || "instant",
    max_completion_tokens: 2200,
    temperature: 0.2,
    response_format: { type: "json_schema", json_schema: schema },
    messages: [
      { role: "system", content: [
        "You are a source-analysis assistant in a component research pipeline. Analyze only the supplied pinned component source excerpts, imported animation CSS, official props, and defaults. No browser preview or interaction test was performed.",
        "Return only a concise plain-language component description, source-based interaction, motion mechanism/trigger/lifecycle, and notes describing what differs among the four exact implementation flavors.",
        "Do not provide Flozio fit, search tags, accessibility checklists, visual-style judgments, behavior-equivalence groups, browser test steps, dependencies, or claims about observed behavior. Those are handled by other evidence steps.",
        "Keep the description to one grammatical sentence of at most 24 words with correct subject-verb agreement; interaction at most 16 words; each motion field at most 24 words. Describe the reusable component, not demo copy, sample artwork, or surrounding example UI. Use plain language and omit implementation identifiers unless they materially explain the effect.",
        "The input gives expected_flavors in exact order. Return exactly one flavor_differences record per flavor, preserving each exact name and order. Describe only concrete source differences; if none are apparent in the excerpts, say that and explicitly do not claim parity was proven.",
        "Core interaction and motion fields describe reusable component behavior and props, not an example wrapper's timer or external controls. Put example-specific behavior in the flavor note only when source shows it.",
        "In interaction, name only actions explicitly wired in source. Separate pointer hover/move, click, touch, and keyboard behavior; state exact keys and what each key activates. Never infer keyboard support from a role, a click handler, or a native-looking control. Scrolling the container is not item selection unless source explicitly selects an item on scroll.",
        "Map each keyboard key to its actual action: distinguish moving the active item, choosing/submitting it, and activating a button. Do not use vague words like 'navigate' when source separates highlight movement from activation. For forms, distinguish Enter in the text input from Enter/Space on the submit button.",
        "Do not combine distinct key targets into ambiguous wording: for example, distinguish Enter in a text input from Enter/Space on a submit button. Describe configurable or opt-in effects as optional, and distinguish defaults from available props. Do not list every effect as active by default.",
        "For motion triggers, name only events that start or visibly change the described motion, not events that merely recalculate layout or update edge fades. Pointer interaction is not a trigger for unrelated idle loops; visibility changes matter only when source starts, pauses, or resumes animation on visibility.",
        "For motion mechanism and lifecycle, summarize the primary visible behavior. Do not list every decorative animation embedded in sample artwork as a component behavior. Prefer the clearest trigger or triggers over event-handler inventories; pointer events that merely wake an engine are not themselves user-visible effects. Do not call scroll, resize, visibility observers, or selection 'animation triggers' unless that event visibly starts or changes the motion described.",
        "Use related CSS/keyframes included in source excerpts to establish timing, direction, and repeat behavior. Trace actual from/to values; do not reverse CSS coordinate direction. For lifecycle use one clear description: static, finite per trigger, interactive while input is active, or continuous loop. Never call a continuous loop one-shot.",
        "For static components state that no motion is defined in the component source. If the excerpt does not establish a fact, say it is unclear instead of guessing. Do not turn code inference into an observation."
      ].join("\n") + (correction ? `\n${correction}` : "") },
      { role: "user", content: JSON.stringify({ item: input }) }
    ]
  };
  let lastError;
  for (let attempt = 0; attempt < 4; attempt++) {
    const response = await fetch("https://api.inceptionlabs.ai/v1/chat/completions", {
      method: "POST", headers: { Authorization: `Bearer ${inceptionApiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify(payload), signal: AbortSignal.timeout(180000)
    });
    if (response.ok) {
      try {
        const result = await response.json();
        const text = result.choices?.[0]?.message?.content;
        if (typeof text !== "string") throw new Error("Mercury response did not contain message text");
        return { draft: JSON.parse(text), raw: text, usage: result.usage || null, responseModel: result.model || model, latencyMs: Math.round(performance.now() - startedAt), attempts: attempt + 1 };
      } catch (error) {
        lastError = new Error(`Mercury returned invalid structured output: ${error?.message || error}`);
        continue;
      }
    }
    const body = await response.text();
    lastError = new Error(`Mercury HTTP ${response.status}: ${body.slice(0, 500)}`);
    if (response.status !== 429 && response.status < 500) break;
    const retry = Number(response.headers.get("retry-after"));
    await new Promise((resolve) => setTimeout(resolve, Number.isFinite(retry) && retry > 0 ? retry * 1000 : Math.min(30000, 1000 * 2 ** attempt)));
  }
  throw lastError;
}

await fs.mkdir(outputRoot, { recursive: true });
let queue = catalog.items.filter((item) => item.variants?.length === 4);
if (selectedIds) queue = queue.filter((item) => selectedIds.has(item.id) || selectedIds.has(item.title));
else if (!args.has("all")) queue = queue.filter((item) => item.reviewStatus !== "reviewed");
if (!forced) {
  const uncached = [];
  for (const item of queue) {
    const input = await loadItem(item);
    if (!(await readCached(item.id, input.source_bundle_sha256))) uncached.push({ item, input });
  }
  queue = uncached;
} else queue = await Promise.all(queue.map(async (item) => ({ item, input: await loadItem(item) })));
queue = queue.slice(0, limit);
const sourceChars = queue.reduce((sum, x) => sum + JSON.stringify(x.input).length, 0);
console.log(JSON.stringify({ mode: dryRun ? "dry-run" : "mercury-source-drafts", promptVersion, model, queuedItems: queue.length, workers, sourceBundleChars: sourceChars, output: path.relative(root, outputRoot) }, null, 2));
if (dryRun || queue.length === 0) process.exit(0);

let cursor = 0;
const failures = [];
const completedItems = [];
async function saveSummary(runId) {
  await fs.writeFile(path.join(outputRoot, `run-${runId}.json`), `${JSON.stringify({ runId, promptVersion, model, sourceCommit: catalog.sourceCommit, queuedItems: queue.length, completedItems: completedItems.length, failures, results: completedItems }, null, 2)}\n`, "utf8");
}
const runId = `${new Date().toISOString().replaceAll(":", "-")}-${process.pid}`;
await Promise.all(Array.from({ length: Math.min(workers, queue.length) }, async () => {
  while (cursor < queue.length) {
    const entry = queue[cursor++];
    const attempts = [];
    const startedAt = performance.now();
    try {
      let response = await callMercury(entry.input);
      attempts.push(response);
      let errors = validateDraft(response.draft, entry.input.expected_flavors);
      if (errors.length) {
        response = await callMercury(entry.input, `CORRECTION REQUIRED: the prior output failed validation: ${errors.join("; ")}. Fill every field. The exact flavor list and order is ${JSON.stringify(entry.input.expected_flavors)}. Return the full corrected object.`);
        attempts.push(response);
        errors = validateDraft(response.draft, entry.input.expected_flavors);
      }
      if (errors.length) throw new Error(errors.join("; "));
      const allUsage = attempts.map((x) => x.usage).filter(Boolean);
      const record = {
        status: "source-draft-only", provider: "Inception Mercury", model: response.responseModel, prompt_version: promptVersion,
        source_commit: catalog.sourceCommit, source_bundle_sha256: entry.input.source_bundle_sha256, expected_flavors: entry.input.expected_flavors,
        analyzed_at: new Date().toISOString(), recovery_calls: attempts.length - 1,
        usage: allUsage.length === 1 ? allUsage[0] : allUsage, latency_ms: Math.round(performance.now() - startedAt), draft: response.draft
      };
      await fs.writeFile(path.join(outputRoot, `${encodeURIComponent(entry.item.id)}.json`), `${JSON.stringify(record, null, 2)}\n`, "utf8");
      const done = { id: entry.item.id, status: "complete", flavorCount: entry.input.expected_flavors.length, recoveryCalls: attempts.length - 1, usage: record.usage, latency_ms: record.latency_ms };
      completedItems.push(done);
      console.log(JSON.stringify(done));
      await saveSummary(runId);
    } catch (error) {
      const failure = { id: entry.item.id, error: String(error?.message || error), wall_ms: Math.round(performance.now() - startedAt) };
      failures.push(failure);
      await fs.writeFile(path.join(outputRoot, `${encodeURIComponent(entry.item.id)}.invalid.json`), `${JSON.stringify({ prompt_version: promptVersion, source_bundle_sha256: entry.input.source_bundle_sha256, failure, raw_responses: attempts.map((x) => x.raw) }, null, 2)}\n`, "utf8");
      console.error(JSON.stringify(failure));
      await saveSummary(runId);
    }
  }
}));
await saveSummary(runId);
console.log(JSON.stringify({ runId, promptVersion, queuedItems: queue.length, completedItems: completedItems.length, failedItems: failures.length, workers, output: path.relative(root, outputRoot) }));
