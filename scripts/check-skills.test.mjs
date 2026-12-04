import test from "node:test";
import assert from "node:assert/strict";
import { validateSkill } from "./check-skills.mjs";

const skill = fields => "---\n" + fields + "\n---\nInstructions.\n";
test("valid frontmatter, including extra host metadata", () => {
  assert.deepEqual(validateSkill(skill('name: review\ndescription: "Review: code"\ndisable-model-invocation: true')), []);
});
test("valid CRLF", () => {
  assert.deepEqual(validateSkill(skill("name: review\ndescription: Check code").replaceAll("\n", "\r\n")), []);
});
test("duplicate YAML keys fail", () => {
  assert.notEqual(validateSkill(skill("name: one\nname: two\ndescription: Check")).length, 0);
});
test("malformed YAML and missing delimiters fail", () => {
  assert.notEqual(validateSkill(skill("name: [\ndescription: Check")).length, 0);
  assert.notEqual(validateSkill("name: review\ndescription: Check").length, 0);
  assert.notEqual(validateSkill("---\nname: review\ndescription: Check\n---invalid").length, 0);
});
test("empty, absent or non-string metadata fail", () => {
  for (const text of ["name: review", "name: review\ndescription: ' '", "name: review\ndescription: 123", "name: null\ndescription: Check"])
    assert.notEqual(validateSkill(skill(text)).length, 0);
});
