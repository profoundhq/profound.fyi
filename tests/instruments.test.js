import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// Instruments: the MIDSS collection, one record per instrument in
// _data/instruments.json, with its documents in public/tools/instruments/files/.

const root = join(import.meta.dirname, "..");
const instruments = JSON.parse(readFileSync(join(root, "_data", "instruments.json"), "utf8"));
const filesDir = join(root, "public", "tools", "instruments", "files");

test("every instrument has a title and a URL-safe slug", () => {
  const bad = instruments.filter((i) => !i.title || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(i.slug)).map((i) => i.slug || i.title);
  assert.deepEqual(bad, []);
});

test("slugs are unique", () => {
  const seen = new Set();
  const dupes = instruments.filter((i) => seen.has(i.slug) || !seen.add(i.slug)).map((i) => i.slug);
  assert.deepEqual(dupes, []);
});

test("every listed document exists, and every document is listed", () => {
  const listed = instruments.flatMap((i) => i.files.map((f) => f.name));
  const missing = listed.filter((name) => !existsSync(join(filesDir, name)));
  assert.deepEqual(missing, []);
  const unlisted = readdirSync(filesDir).filter((name) => !listed.includes(name));
  assert.deepEqual(unlisted, []);
});

test("document URLs point into /tools/instruments/files/", () => {
  const bad = instruments.flatMap((i) => i.files).filter((f) => f.url !== `/tools/instruments/files/${f.name}`);
  assert.deepEqual(bad, []);
});

test("every instrument credits a source", () => {
  const bad = instruments.filter((i) => !i.archiveUrl.startsWith("https://web.archive.org/")).map((i) => i.slug);
  assert.deepEqual(bad, []);
});

test("the collection is in A to Z order by letter", () => {
  const letters = instruments.map((i) => i.letter);
  assert.deepEqual(letters, [...letters].sort());
});

test("the psychological safety survey is in the collection with its document", () => {
  const entry = instruments.find((i) => i.slug === "team-learning-and-psychological-safety-survey");
  assert.ok(entry);
  assert.match(entry.references.join(" "), /Edmondson/);
  assert.ok(entry.files.length > 0);
});
