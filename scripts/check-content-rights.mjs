import { createHash } from "node:crypto";
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const data = JSON.parse(await readFile(path.join(root, "content-rights-inventory.json"), "utf8"));
const indexed = new Map();
for (const record of data.documents) {
  for (const file of record.paths) {
    if (indexed.has(file)) throw new Error("Duplicate inventory path: " + file);
    indexed.set(file, record);
  }
}
async function walk(dir) {
  const entries = await readdir(path.join(root, dir), { withFileTypes: true });
  const result = [];
  for (const entry of entries) {
    const rel = path.posix.join(dir, entry.name);
    if (entry.isDirectory()) result.push(...await walk(rel));
    else if (entry.isFile() && /\.pdf$/i.test(entry.name)) result.push(rel);
  }
  return result;
}
const paths = [...await walk("pdf"), ...await walk("public/pdf")];
const failures = [];
for (const file of paths.sort()) {
  const record = indexed.get(file);
  if (!record) { failures.push(file + ": not inventoried"); continue; }
  const sha = createHash("sha256").update(await readFile(path.join(root, file))).digest("hex");
  if (sha !== record.sha256) failures.push(file + ": content changed");
  if (record.status !== "redistributable" || !record.rights_holder?.trim() || !record.permission_evidence?.trim()) {
    failures.push(file + ": redistribution permission unverified");
  }
  indexed.delete(file);
}
for (const file of indexed.keys()) failures.push(file + ": stale inventory path");
if (failures.length) {
  console.error("PDF content rights review required (" + failures.length + " issue(s)):\n- " + failures.join("\n- "));
  process.exitCode = 1;
} else console.log("PDF rights inventory passed (" + paths.length + " paths)");
