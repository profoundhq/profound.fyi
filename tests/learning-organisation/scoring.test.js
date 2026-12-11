import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import {
  QUESTIONS,
  DIMENSIONS,
  effectiveScore,
  scoreSurvey,
  lowestStatements,
  weakestDimensions,
  encodeAnswers,
  decodeAnswers,
} from "../../js/learning-organisation/scoring.js";

const instruments = JSON.parse(readFileSync(new URL("../../_data/instruments.json", import.meta.url), "utf8"));

test("the survey has 25 statements, five for each discipline", () => {
  assert.equal(QUESTIONS.length, 25);
  assert.deepEqual(DIMENSIONS.map((d) => d.id), ["mastery", "models", "vision", "team", "systems"]);
  for (const d of DIMENSIONS) assert.equal(QUESTIONS.filter((q) => q.dim === d.id).length, 5);
  assert.deepEqual(QUESTIONS.map((q) => q.id), Array.from({ length: 25 }, (_, i) => i + 1));
});

test("the last statement in each discipline is reverse-scored", () => {
  assert.deepEqual(QUESTIONS.filter((q) => q.reverse).map((q) => q.id), [5, 10, 15, 20, 25]);
  assert.equal(effectiveScore(QUESTIONS[4], 5), 1);
  assert.equal(effectiveScore(QUESTIONS[0], 5), 5);
});

test("scores average each discipline, reversing where needed", () => {
  const answers = Array(25).fill(4);
  // Agreeing with every reversed statement scores 2 on those.
  assert.deepEqual(scoreSurvey(answers), { mastery: 3.6, models: 3.6, vision: 3.6, team: 3.6, systems: 3.6 });
  const best = QUESTIONS.map((q) => (q.reverse ? 1 : 5));
  assert.deepEqual(Object.values(scoreSurvey(best)), [5, 5, 5, 5, 5]);
});

test("the weakest discipline and lowest statements are found", () => {
  const answers = QUESTIONS.map((q) => (q.dim === "vision" ? (q.reverse ? 5 : 1) : q.reverse ? 1 : 5));
  assert.deepEqual(weakestDimensions(scoreSurvey(answers)), ["vision"]);
  assert.deepEqual(lowestStatements(answers, 2).map((q) => q.id), [11, 12]);
  assert.equal(weakestDimensions(scoreSurvey(Array(25).fill(3))).length, 5);
});

test("answers round-trip through the URL, and bad input is refused", () => {
  const answers = QUESTIONS.map((q) => (q.id % 5) + 1);
  assert.deepEqual(decodeAnswers(encodeAnswers(answers)), answers);
  assert.equal(decodeAnswers("123"), null);
  assert.equal(decodeAnswers("6".repeat(25)), null);
  assert.equal(decodeAnswers(null), null);
});

test("every practice and instrument it links to exists", () => {
  const slugs = new Set(instruments.map((i) => i.slug));
  for (const d of DIMENSIONS) {
    for (const slug of d.instruments) assert.ok(slugs.has(slug), `${d.id}: ${slug}`);
    for (const slug of d.practices) assert.ok(existsSync(new URL(`../../content/continuous-learning/${slug}.md`, import.meta.url)), `${d.id}: ${slug}`);
  }
});
