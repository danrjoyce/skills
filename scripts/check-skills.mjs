import { readFileSync, readdirSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseDocument } from "yaml";

export function validateSkill(source) {
  const match = source.match(/^\uFEFF?---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/);
  if (!match) return ["missing or malformed frontmatter"];
  const doc = parseDocument(match[1], { strict: true, uniqueKeys: true });
  if (doc.errors.length) return doc.errors.map(e => e.message.split("\n")[0]);
  let data;
  try { data = doc.toJS({ maxAliasCount: 50 }); }
  catch (err) { return [err.message]; }
  if (!data || typeof data !== "object" || Array.isArray(data)) return ["frontmatter must be a mapping"];
  return ["name", "description"].filter(key => !Object.hasOwn(data, key) || typeof data[key] !== "string" || !data[key].trim())
    .map(key => "missing or invalid " + key);
}

function* skills(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* skills(path);
    else if (entry.isFile() && entry.name === "SKILL.md") yield path;
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = fileURLToPath(new URL("../skills/", import.meta.url));
  let count = 0, errors = 0;
  for (const path of skills(root)) {
    count++;
    for (const error of validateSkill(readFileSync(path, "utf8"))) {
      console.error(relative(root, path) + ": " + error);
      errors++;
    }
  }
  if (!count) { console.error("No skills found"); errors++; }
  console.log("Checked " + count + " skills; " + errors + " errors.");
  if (errors) process.exitCode = 1;
}
