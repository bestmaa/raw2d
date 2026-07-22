import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const releaseNotes = readFileSync("RELEASE_NOTES.md", "utf8");
const releaseFile = readFileSync("docs/releases/v1.26.1-runtime-integrity-fixes.md", "utf8");
const groupDocs = readFileSync("docs/Group2D.md", "utf8");

test("runtime integrity release notes cover ownership and static cache fixes", () => {
  for (const content of [releaseNotes, releaseFile]) {
    assert.match(content, /v1\.26\.1 - Runtime Integrity Fixes/);
    assert.match(content, /cycle/i);
    assert.match(content, /static.*cache|cache.*static/i);
    assert.match(content, /1\.26\.1/);
  }
});

test("Group2D docs explain explicit reparenting", () => {
  assert.match(groupDocs, /firstGroup\.remove\(rect\)/);
  assert.match(groupDocs, /secondGroup\.add\(rect\)/);
  assert.match(groupDocs, /single-parent ownership/);
});
