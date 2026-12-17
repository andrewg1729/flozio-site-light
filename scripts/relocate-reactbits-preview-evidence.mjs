import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const vendor = path.join(root, ".component-lab-cache/react-bits-source");
const sourceAudit = path.join(vendor, "research/reactbits-preview-audit.json");
const sourceScreenshots = path.join(vendor, "research/evidence");
const targetRoot = path.join(root, ".component-lab-cache/react-bits-evidence");
const targetScreenshots = path.join(targetRoot, "official-previews");
const targetAudit = path.join(targetRoot, "official-preview-audit.json");
const audit = JSON.parse(await fs.readFile(sourceAudit, "utf8"));
await fs.mkdir(targetScreenshots, { recursive: true });
let copied = 0;
for (const item of audit.items) {
  for (const file of Object.values(item.screenshots ?? {})) {
    const from = path.join(sourceScreenshots, file);
    const to = path.join(targetScreenshots, file);
    await fs.copyFile(from, to);
    copied++;
  }
}
await fs.writeFile(targetAudit, `${JSON.stringify(audit, null, 2)}\n`);
console.log(`Copied ${copied} desktop, after-input, and mobile captures into the separate ignored ReactBits evidence cache.`);
