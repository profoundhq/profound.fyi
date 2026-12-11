import { test } from "node:test";
import assert from "node:assert/strict";
import {
  FOUNDATIONS,
  QUESTIONS,
  band,
  decodeAnswers,
  dividedStatements,
  encodeAnswers,
  focusArea,
  lowestStatements,
  scoreResponse,
  summariseTeam,
} from "../../js/team-foundations/survey.js";

const all = (digit) => Array(QUESTIONS.length).fill(digit);

// Answers with one score for each foundation, in model order.
function byFoundation(...digits) {
  return QUESTIONS.map((q) => digits[FOUNDATIONS.findIndex((d) => d.id === q.dim)]);
}

test("the survey has 24 statements, four for each of the six foundations, from the base up", () => {
  assert.deepEqual(FOUNDATIONS.map((d) => d.id), ["safety", "conflict", "clarity", "dependability", "meaning", "impact"]);
  assert.equal(QUESTIONS.length, 24);
  for (const d of FOUNDATIONS) assert.equal(QUESTIONS.filter((q) => q.dim === d.id).length, 4);
  assert.deepEqual(QUESTIONS.map((q) => q.id), Array.from({ length: 24 }, (_, i) => i + 1));
});

test("statements follow the writing rules: no semicolons, and each ends in a full stop", () => {
  for (const q of QUESTIONS) {
    assert.ok(!q.text.includes(";"), q.text);
    assert.match(q.text, /\.$/, q.text);
  }
});

test("one person's scores average each foundation's statements", () => {
  const answers = byFoundation(1, 2, 3, 4, 5, 5);
  answers[0] = 5; // one safety statement: (5 + 1 + 1 + 1) / 4
  assert.deepEqual(scoreResponse(answers), { safety: 2, conflict: 2, clarity: 3, dependability: 4, meaning: 5, impact: 5 });
});

test("bands split at 3.5 and 4", () => {
  assert.equal(band(3.4), "needs-work");
  assert.equal(band(3.5), "watch");
  assert.equal(band(3.9), "watch");
  assert.equal(band(4), "strong");
});

test("the focus is the lowest foundation in the pyramid that needs work, not the lowest score", () => {
  assert.deepEqual(focusArea({ safety: 3.2, conflict: 2, clarity: 4, dependability: 4, meaning: 4, impact: 4 }), { id: "safety", needsWork: true });
  assert.deepEqual(focusArea({ safety: 4, conflict: 4.5, clarity: 3, dependability: 2, meaning: 4, impact: 4 }), { id: "clarity", needsWork: true });
});

test("with nothing needing work, the focus is the lowest score, earliest first", () => {
  assert.deepEqual(focusArea({ safety: 4.5, conflict: 3.8, clarity: 3.8, dependability: 4, meaning: 4, impact: 4 }), { id: "conflict", needsWork: false });
});

test("a team summary gives averages, ranges, and spread", () => {
  const summary = summariseTeam([all(1), all(5), all(3)]);
  assert.equal(summary.count, 3);
  assert.deepEqual(summary.foundations.safety, { score: 3, band: "needs-work", low: 1, high: 5, spread: 1.6, divided: true });
  assert.deepEqual(summary.focus, { id: "safety", needsWork: true });
  assert.deepEqual(summary.statements[0].counts, [1, 0, 1, 0, 1]);
});

test("a team that agrees has no divided statements", () => {
  const summary = summariseTeam([all(4), all(4), all(5)]);
  assert.equal(summary.foundations.impact.divided, false);
  assert.deepEqual(dividedStatements(summary, 3), []);
});

test("lowest statements come lowest first", () => {
  const low = all(4);
  low[6] = 1;
  low[2] = 2;
  const summary = summariseTeam([low, low, low]);
  assert.deepEqual(lowestStatements(summary, 2).map((s) => s.id), [7, 3]);
});

test("answers round-trip, and anything malformed is rejected", () => {
  const answers = byFoundation(1, 2, 3, 4, 5, 1);
  assert.deepEqual(decodeAnswers(encodeAnswers(answers)), answers);
  assert.equal(decodeAnswers("123"), null);
  assert.equal(decodeAnswers("6".repeat(24)), null);
  assert.equal(decodeAnswers(undefined), null);
});

test("every foundation links to pages that exist on the site", async () => {
  const { existsSync, readFileSync } = await import("node:fs");
  const { join } = await import("node:path");
  const root = join(import.meta.dirname, "..", "..");
  const instruments = JSON.parse(readFileSync(join(root, "_data", "instruments.json"), "utf8")).map((i) => i.slug);
  for (const f of FOUNDATIONS) {
    assert.ok(f.links.length >= 3, f.id);
    for (const { title, url } of f.links) {
      assert.ok(title && !title.includes(";"), url);
      const parts = url.split("/").filter(Boolean);
      let found;
      if (parts[0] === "continuous-learning") found = existsSync(join(root, "content", "continuous-learning", `${parts[1]}.md`));
      else if (parts[0] === "playbooks" && parts.length === 2) found = existsSync(join(root, "content", "playbooks", parts[1], "index.njk"));
      else if (parts[0] === "playbooks") found = existsSync(join(root, "content", "playbooks", parts[1], `${parts[2]}.md`));
      else if (parts[0] === "tools" && parts[1] === "instruments") found = instruments.includes(parts[2]);
      else if (parts[0] === "tools") found = existsSync(join(root, "content", "tools", `${parts[1]}.njk`));
      assert.ok(found, `${f.id} links to ${url}, which does not exist`);
    }
  }
});
