import { test } from "node:test";
import assert from "node:assert/strict";
import { QUESTIONS, TRAITS, band, decodeAnswers, effectiveScore, encodeAnswers, scoreTest } from "../../js/big-five/scoring.js";

const all = (digit) => Array(QUESTIONS.length).fill(digit);
const keying = (trait) => QUESTIONS.filter((q) => q.trait === trait).map((q) => (q.reverse ? "-" : "+")).join("");

test("the test has the 50 IPIP items, ten for each trait, in published order", () => {
  assert.equal(QUESTIONS.length, 50);
  assert.deepEqual(TRAITS.map((t) => t.id), ["extraversion", "agreeableness", "conscientiousness", "stability", "openness"]);
  // The published order cycles through the five traits.
  QUESTIONS.forEach((q, i) => assert.equal(q.trait, TRAITS[i % 5].id, `item ${q.id}`));
});

test("keying matches the published IPIP key", () => {
  assert.equal(keying("extraversion"), "+-+-+-+-+-");
  assert.equal(keying("agreeableness"), "-+-+-+-+++");
  assert.equal(keying("conscientiousness"), "+-+-+-+-++");
  assert.equal(keying("stability"), "-+-+------");
  assert.equal(keying("openness"), "+-+-+-++++");
  assert.equal(QUESTIONS.filter((q) => q.reverse).length, 24); // 5, 4, 4, 8, and 3
});

test("a reverse-keyed answer counts the other way", () => {
  const reversed = QUESTIONS.find((q) => q.reverse);
  assert.equal(effectiveScore(reversed, 1), 5);
  assert.equal(effectiveScore(QUESTIONS[0], 1), 1);
});

test("answering the middle of the scale scores 3 on every trait", () => {
  assert.deepEqual(scoreTest(all(3)), { extraversion: 3, agreeableness: 3, conscientiousness: 3, stability: 3, openness: 3 });
});

test("agreeing with everything balances out where keying is balanced", () => {
  const scores = scoreTest(all(5));
  assert.equal(scores.extraversion, 3); // five + and five -
  assert.equal(scores.stability, 1.8); // two + and eight -
  assert.equal(scores.openness, 3.8); // seven + and three -
});

test("bands split at 2.5 and 3.5", () => {
  assert.equal(band(2.4), "low");
  assert.equal(band(2.5), "middle");
  assert.equal(band(3.4), "middle");
  assert.equal(band(3.5), "high");
});

test("every trait has descriptions for each band and both ends", () => {
  for (const t of TRAITS) {
    for (const key of ["high", "middle", "low"]) assert.ok(t.bands[key], `${t.id} ${key}`);
    for (const key of ["high", "low"]) assert.ok(t.strengths[key] && t.watch[key], `${t.id} ${key}`);
    assert.ok(t.questions.length >= 2);
  }
});

test("text follows the writing rules: British spelling and no semicolons", () => {
  const text = JSON.stringify({ TRAITS, QUESTIONS });
  assert.ok(!text.includes(";"));
  assert.doesNotMatch(text, /sympathize|center\b|organiz/i);
});

test("answers round-trip, and anything malformed is rejected", () => {
  const answers = QUESTIONS.map((q) => (q.id % 5) + 1);
  assert.deepEqual(decodeAnswers(encodeAnswers(answers)), answers);
  assert.equal(decodeAnswers("123"), null);
  assert.equal(decodeAnswers("0".repeat(50)), null);
});
