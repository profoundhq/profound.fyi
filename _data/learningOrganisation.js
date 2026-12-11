// The learning organisation survey's statements and disciplines, for the tool
// page to render its form. Instrument slugs are looked up in the MIDSS
// catalogue so the page can show their titles.
import { readFileSync } from "node:fs";
import { DIMENSIONS, QUESTIONS, SCALE } from "../js/learning-organisation/scoring.js";

const catalogue = JSON.parse(readFileSync(new URL("./instruments.json", import.meta.url), "utf8"));
const bySlug = new Map(catalogue.map((i) => [i.slug, i]));

export default {
  dimensions: DIMENSIONS.map((d) => ({
    ...d,
    questions: QUESTIONS.filter((q) => q.dim === d.id),
    instruments: d.instruments.map((slug) => ({ slug, title: bySlug.get(slug).title, url: `/tools/instruments/${slug}/` })),
  })),
  total: QUESTIONS.length,
  scale: SCALE,
};
