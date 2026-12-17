import { existsSync } from "node:fs";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const cache = path.join(root, ".component-lab-cache");
const vendor = path.join(cache, "react-bits-source");
const commit = "e12c22192ac7b4b452c5e2feb9b586d74765d696";
await mkdir(cache, { recursive: true });

function run(command, args, options = {}) {
  const result = spawnSync(command, args, { cwd: root, stdio: "inherit", ...options });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`${command} ${args.join(" ")} failed with status ${result.status}.`);
}

if (!existsSync(path.join(vendor, ".git"))) {
  run("git", ["clone", "--depth", "1", "https://github.com/DavidHDev/react-bits.git", vendor]);
}
const git = (args) => spawnSync("git", ["-c", `safe.directory=${vendor.replaceAll("\\", "/")}`, "-C", vendor, ...args], { encoding: "utf8" });
const status = git(["status", "--porcelain"]);
if (status.status !== 0) throw new Error(status.stderr || "Could not read the ReactBits checkout status.");
const head = git(["rev-parse", "HEAD"]);
if (head.status !== 0) throw new Error(head.stderr || "Could not read the ReactBits source commit.");
if (head.stdout.trim() !== commit) {
  if (status.stdout.trim()) throw new Error(`ReactBits checkout is dirty at ${head.stdout.trim()}; refusing to replace local files. Review it manually before pinning ${commit}.`);
  run("git", ["-c", `safe.directory=${vendor.replaceAll("\\", "/")}`, "-C", vendor, "fetch", "--depth", "1", "origin", commit]);
  run("git", ["-c", `safe.directory=${vendor.replaceAll("\\", "/")}`, "-C", vendor, "checkout", "--detach", commit]);
}
if (!existsSync(path.join(vendor, "node_modules/vite/bin/vite.js"))) {
  run(process.platform === "win32" ? "npm.cmd" : "npm", ["ci", "--no-audit", "--no-fund"], {
    cwd: vendor,
    shell: process.platform === "win32",
  });
}
run(process.execPath, [path.join(root, "scripts/prepare-reactbits-catalog.mjs")]);
run(process.execPath, [path.join(root, "scripts/prepare-reactbits-flavor-harness.mjs")]);
console.log(`ReactBits source is ready at pinned commit ${commit}; source and dependencies remain gitignored.`);
