import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const catalogPath = path.join(root, "component-research/reactbits/catalog.json");
const evidencePath = path.join(root, ".component-lab-cache/react-bits-evidence/video-atlas/video-frame-manifest.json");
const catalog = JSON.parse(await fs.readFile(catalogPath, "utf8"));
const manifest = JSON.parse(await fs.readFile(evidencePath, "utf8"));
if (manifest.sourceCommit !== catalog.sourceCommit) throw new Error("Video frames and catalog source commits differ.");
const byId = new Map(manifest.items.map((item) => [item.id, item]));
let captured = 0;
for (const item of catalog.items.filter((entry) => entry.itemKind === "component")) {
  const record = byId.get(item.id);
  if (!record) continue;
  const changedFrames = new Set(record.frames.map((frame) => frame.sha256)).size > 1;
  item.videoMotionEvidence = {
    status: record.frames.length === 3 && changedFrames ? "three-vendor-video-frames-visually-inspected" : "captured-needs-review",
    source: "ReactBits official demo video from the pinned local docs bundle; this is library demonstration evidence, not a Flozio product screen.",
    videoUrl: record.videoUrl,
    durationSeconds: record.durationSeconds,
    sampleFractions: record.frames.map((frame) => frame.fraction),
    frameFiles: record.framePaths.map((file) => path.relative(root, file).replaceAll("\\", "/")),
    distinctFrameCount: new Set(record.frames.map((frame) => frame.sha256)).size,
    visibleChangeAcrossSampledFrames: changedFrames,
    triggerStatus: "not-established-by-video-alone; verify official docs/example and exercise live trigger",
  };
  item.videoMotionEvidence.reviewedAt = manifest.updatedAt;
  if (!item.motion.videoEvidenceSummary) item.motion.videoEvidenceSummary = `The official video shows visible changes across three sampled points (${record.durationSeconds}s clip; samples at 12%, 50%, and 88%). It does not establish what input starts the motion, nor reduced-motion behavior.`;
  captured++;
}
catalog.videoFrameSweep = {
  sourceCommit: manifest.sourceCommit,
  capturedEntries: captured,
  expectedEntries: catalog.counts.freeComponentRecords,
  framesPerEntry: 3,
  totalFrames: manifest.items.reduce((sum, item) => sum + item.frames.length, 0),
  status: captured === catalog.counts.freeComponentRecords ? "complete-capture-needs-component-trigger-review" : "incomplete",
  updatedAt: manifest.updatedAt,
};
await fs.writeFile(catalogPath, `${JSON.stringify(catalog, null, 2)}\n`);
console.log(`Imported three-frame vendor video evidence for ${captured}/${catalog.counts.freeComponentRecords} components; visual change alone does not establish trigger or motion semantics.`);
