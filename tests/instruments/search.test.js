import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { indexRecord, parseQuery, search, snippet, term, words } from "../../js/instruments/search.js";

// Ranking against the real collection, shaped the way the search index is.
const instruments = JSON.parse(readFileSync(join(import.meta.dirname, "..", "..", "_data", "instruments.json"), "utf8"));
const index = instruments.map((i) =>
  indexRecord({
    ...i,
    background: i.background.join(" "),
    psychometrics: i.psychometrics.join(" "),
    references: i.references.join(" "),
  }),
);
const top = (query, n = 1) => search(index, query).slice(0, n).map((r) => r.record.slug);

test("word forms meet: plurals, -ing, -ed, and a trailing e", () => {
  assert.equal(term("teams"), term("team"));
  assert.equal(term("rating"), term("rate"));
  assert.equal(term("rated"), term("rates"));
  assert.equal(term("jobs"), term("job"));
});

test("US and UK spellings meet", () => {
  assert.equal(term("organization"), term("organisation"));
  assert.equal(term("organizational"), term("organisational"));
  assert.equal(term("behavior"), term("behaviour"));
  assert.equal(term("analyze"), term("analyse"));
});

test("synonyms meet, including their plurals", () => {
  assert.equal(term("staff"), term("employees"));
  assert.equal(term("supervisor"), term("managers"));
  assert.equal(term("job"), term("workplace"));
});

test("hyphenated words match unhyphenated ones", () => {
  assert.deepEqual(words("well-being"), ["wellbeing"]);
  assert.equal(term(words("well-being")[0]), term("wellbeing"));
});

test("stop words and generic instrument words do not narrow a search", () => {
  assert.deepEqual(parseQuery("the team survey ").map((q) => q.word), ["team"]);
  assert.deepEqual(parseQuery("survey ").map((q) => q.word), ["survey"]);
});

test("words of three letters or more match as prefixes", () => {
  assert.deepEqual(parseQuery("ad psych").map((q) => q.prefix), [false, true]);
});

test("a whole-word match ranks above a prefix match", () => {
  const [first] = search(index, "team");
  assert.match(first.record.title, /\bteam\b/i);
});

test("psychological safety finds Edmondson's survey first", () => {
  assert.deepEqual(top("psychological safety"), ["team-learning-and-psychological-safety-survey"]);
  assert.deepEqual(top("psych saf"), ["team-learning-and-psychological-safety-survey"]);
});

test("an acronym finds its instrument first", () => {
  assert.deepEqual(top("ASES"), ["adherence-self-efficacy-scale-ases"]);
  assert.deepEqual(top("tipi"), ["ten-item-personality-measure-tipi"]);
});

test("an author's name finds their instruments", () => {
  const slugs = top("Edmondson", 5);
  assert.ok(slugs.includes("team-learning-and-psychological-safety-survey"));
});

test("a title match ranks above a match only in the background", () => {
  const results = search(index, "empathy");
  const firstBackgroundOnly = results.findIndex((r) => !/empathy/i.test(r.record.title));
  const lastTitle = results.findLastIndex((r) => /empathy/i.test(r.record.title));
  assert.ok(lastTitle < firstBackgroundOnly || firstBackgroundOnly === -1);
});

test("every word has to match somewhere", () => {
  assert.deepEqual(search(index, "psychological safety zebra"), []);
});

test("a search with no meaningful words returns nothing", () => {
  assert.deepEqual(search(index, "the of "), []);
  assert.deepEqual(search(index, ""), []);
});

test("a snippet marks the word that matched, keeping its original form", () => {
  const found = snippet("Teams were asked about their organizational climate.", parseQuery("organisational climate"));
  assert.equal(found.match, "organizational");
  assert.match(found.before + found.match + found.after, /organizational climate/);
});
