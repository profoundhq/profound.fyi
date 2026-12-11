// The team foundations survey's statements and foundations, for the tool
// page to render its form. The browser script and the Netlify Function import
// the same module, so the statements live in one place.
import { FOUNDATIONS, MIN_RESPONSES, QUESTIONS, SCALE } from "../js/team-foundations/survey.js";

export default {
  foundations: FOUNDATIONS.map((d) => ({ ...d, questions: QUESTIONS.filter((q) => q.dim === d.id) })),
  total: QUESTIONS.length,
  scale: SCALE,
  minResponses: MIN_RESPONSES,
};
