// Dependency-free check for the static site. Run with Node 18 or newer.
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, resolve, relative, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import assert from "node:assert/strict";

const root = fileURLToPath(new URL("../", import.meta.url));
const files = ["", "work"].flatMap((dir) =>
  readdirSync(join(root, dir))
    .filter((f) => f.endsWith(".html"))
    .map((f) => join(root, dir, f)),
);
const pages = new Map(files.map((path) => [path, readFileSync(path, "utf8")]));
let count = 0;
for (const [path, html] of pages) {
  assert.equal(html.match(/<h1[ >]/g)?.length, 1, path);
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(ids.length, new Set(ids).size, "Duplicate ID in " + path);
  for (const [, ref] of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    if (/^(https:|mailto:)/.test(ref)) continue;
    const [file, id] = ref.split("#");
    const target = file ? resolve(dirname(path), file) : path;
    assert(
      !relative(root, target).startsWith("..") && existsSync(target) && statSync(target).isFile(),
      path + " → " + ref,
    );
    if (id) assert(pages.get(target)?.includes('id="' + id + '"'), path + " → " + ref);
    count++;
  }
}
const projects = pages.get(join(root, "projects.html"));
const groups = new Set([...projects.matchAll(/data-group="([^"]+)"/g)].map((m) => m[1]));
for (const group of groups) assert(projects.includes(">" + group + "</button>"), group);
console.log(
  files.length,
  "pages,",
  count,
  "internal references and",
  groups.size,
  "project filters verified.",
);
