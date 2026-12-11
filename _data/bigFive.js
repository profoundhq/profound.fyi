// The Big Five test's items and traits, for the tool page to render its form.
// The browser script imports the same module, so the items live in one place.
import { QUESTIONS, SCALE, TRAITS } from "../js/big-five/scoring.js";

export default {
  questions: QUESTIONS,
  traits: TRAITS,
  total: QUESTIONS.length,
  scale: SCALE,
};
