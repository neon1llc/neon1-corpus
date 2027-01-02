// tools/pipeline.test.mjs - Exercise the lint and export commands, including their refusal paths.

import assert from "node:assert/strict";
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import test from "node:test";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

// Run one corpus command with the current Node runtime and capture its result.
function run(script, args = [], cwd = root) {
  return spawnSync(process.execPath, [script, ...args], { cwd, encoding: "utf8" });
}

test("lint accepts the corpus and rejects a required fact that is missing", () => {
  const current = run("tools/lint.mjs");
  assert.equal(current.status, 0, current.stderr);

  const fixture = mkdtempSync(join(tmpdir(), "neon1-corpus-lint-"));
  try {
    for (const dir of ["tools", "corpus", "schema"]) cpSync(join(root, dir), join(fixture, dir), { recursive: true });
    const contact = join(fixture, "corpus/engagement/contact.md");
    const original = readFileSync(contact, "utf8");
    assert.ok(original.includes("Outside the US, ask"));
    writeFileSync(contact, original.replace("Outside the US, ask", "Outside the US, check"));

    const invalid = run(join(fixture, "tools/lint.mjs"), [], fixture);
    assert.equal(invalid.status, 1, invalid.stdout);
    assert.match(invalid.stderr, /must say "Outside the US, ask"/);
  } finally {
    rmSync(fixture, { recursive: true, force: true });
  }
});

test("export writes a complete bundle and refuses an unknown target without changing output", () => {
  const output = mkdtempSync(join(tmpdir(), "neon1-corpus-export-"));
  try {
    const valid = run(join(root, "tools/export.mjs"), ["--target", "chat", "--out", output]);
    assert.equal(valid.status, 0, valid.stderr);
    const target = join(output, "chat");
    const manifest = JSON.parse(readFileSync(join(target, "manifest.json"), "utf8"));
    const bundle = JSON.parse(readFileSync(join(target, "bundle.json"), "utf8"));
    assert.equal(manifest.target, "chat");
    assert.ok(manifest.files.length > 0);
    assert.equal(bundle.files.length, manifest.files.length);
    for (const file of manifest.files) {
      assert.ok(readFileSync(join(target, file.file), "utf8").startsWith("# "));
      assert.equal(JSON.parse(readFileSync(join(target, file.json), "utf8")).id, file.id);
    }

    assert.ok(bundle.files.some((f) => f.type === "post"));
    for (const file of bundle.files) assert.equal(/^\d{4}-\d{2}-\d{2}$/.test(file.created ?? ""), file.type === "post", file.id);

    const marker = join(output, "keep.txt");
    writeFileSync(marker, "keep");
    const invalid = run(join(root, "tools/export.mjs"), ["--target", "unknown", "--out", output]);
    assert.equal(invalid.status, 1);
    assert.match(invalid.stderr, /Pick a target/);
    assert.equal(readFileSync(marker, "utf8"), "keep");
  } finally {
    rmSync(output, { recursive: true, force: true });
  }
});

test("every Knowledge Center document is on one shelf, and a shelf of one is refused", async () => {
  const { load, shelfProblems, SHELVES } = await import("./corpus.mjs");
  const docs = load();
  assert.deepEqual(shelfProblems(docs), []);

  const { security, ...rest } = SHELVES;
  const [first, ...others] = security.docs;
  const without = shelfProblems(docs, { ...rest, security: { ...security, docs: others } });
  assert.deepEqual(without, [`${first} is on no shelf; add it to SHELVES in tools/corpus.mjs`]);

  const alone = shelfProblems(docs, { ...rest, security: { ...security, docs: others }, lone: { ...security, docs: [first] } });
  assert.deepEqual(alone, ["shelf lone shows 1 document(s); put them on a shelf with others"]);

  const twice = shelfProblems(docs, { ...SHELVES, technology: { ...SHELVES.technology, docs: [...SHELVES.technology.docs, first] } });
  assert.deepEqual(twice, [`${first} is on two shelves, security and technology`]);
});

test("lint refuses new words in a printed form under its old edition", () => {
  const fixture = mkdtempSync(join(tmpdir(), "neon1-corpus-form-"));
  try {
    for (const dir of ["tools", "corpus", "schema"]) cpSync(join(root, dir), join(fixture, dir), { recursive: true });
    const page = join(fixture, "corpus/engagement/service-agreement.md");
    const original = readFileSync(page, "utf8");
    const at = original.indexOf("## The blank agreement (template)");
    assert.ok(at > 0 && original.includes("15 days after they are issued unless we agree", at));
    writeFileSync(page, original.slice(0, at) + original.slice(at).replace("15 days after they are issued unless we agree", "10 days after they are issued unless we agree"));
    const changed = run(join(fixture, "tools/lint.mjs"), [], fixture);
    assert.equal(changed.status, 1, changed.stdout);
    assert.match(changed.stderr, /raise form_edition/);
    // The rest of the page has its own edition, so a change there leaves the form's alone
    writeFileSync(page, original.replace("## Working together\n", "## Working together\n\nAn added line.\n"));
    assert.doesNotMatch(run(join(fixture, "tools/lint.mjs"), [], fixture).stderr, /form_edition/);
  } finally {
    rmSync(fixture, { recursive: true, force: true });
  }
});

test("diagram workflow only treats missing drawings as a successful check", async () => {
  const { missingDrawingsOnly } = await import("./diagram-check.mjs");
  const missing = "corpus/example.md: diagram abc isn't drawn; run node tools/diagrams.mjs draw";
  const unused = "diagrams/abc.svg: no diagram uses it; run node tools/diagrams.mjs draw";
  assert.equal(missingDrawingsOnly(1, `${missing}\n${unused}`), true);
  assert.equal(missingDrawingsOnly(1, `${missing}\ndiagrams/abc.svg: holds script`), false);
  assert.equal(missingDrawingsOnly(1, "diagram parser failed"), false);
  assert.equal(missingDrawingsOnly(0, "diagrams: 1 drawn"), false);
});
