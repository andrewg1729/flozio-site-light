import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const output = path.join(root, ".component-lab-cache/aceternity/registry-extras");
const names = [
  "cards-demo-1",
  "cards-demo-2",
  "cards-demo-3",
  "features-section-demo-1",
  "features-section-demo-2",
  "features-section-demo-3",
];

await fs.mkdir(output, { recursive: true });
for (const name of names) {
  const url = `https://ui.aceternity.com/registry/${name}.json`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Could not fetch public registry record ${name}: HTTP ${response.status}`);
  const record = await response.json();
  if (record.name !== name || !record.files?.some((file) => file.content)) {
    throw new Error(`Registry record ${name} did not contain the expected source file.`);
  }
  await fs.writeFile(path.join(output, `${name}.json`), `${JSON.stringify(record, null, 2)}\n`);
  console.log(`${name}: cached ${record.files.filter((file) => file.content).length} source file(s)`);
}
