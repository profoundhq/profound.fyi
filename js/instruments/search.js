// Search for the Instruments collection. Pure functions only, so the ranking
// can be tested without a browser. js/instruments/app.js wires it to the page.
//
// A record is { slug, title, authors, purpose, background, psychometrics,
// references } with plain-text fields. Matching is forgiving: case, accents,
// US and UK spellings, simple word endings, and a few synonyms all fold
// together, and the last word typed matches as a prefix.

// Where a match counts most. The title and its acronym beat everything else.
export const WEIGHTS = {
  title: 10,
  purpose: 4,
  authors: 3,
  background: 2,
  psychometrics: 1,
  references: 1,
};

const FIELDS = Object.keys(WEIGHTS);

// Words people search for that the instruments describe differently. Each
// group folds to its first word, on both sides of the match.
const SYNONYM_GROUPS = [
  ["employee", "staff", "worker", "personnel", "workforce"],
  ["manager", "supervisor", "leader", "boss"],
  ["team", "group", "crew"],
  ["work", "job", "workplace", "occupation", "occupational"],
  ["wellbeing", "welfare"],
  ["burnout", "exhaustion"],
  ["stress", "strain", "pressure"],
  ["satisfaction", "contentment"],
  ["company", "organisation", "firm", "employer"],
];

// Keyed by stem, so "employees" and "employee" both find "staff". Built
// lazily because stem() is declared further down.
let synonyms = null;
function synonymFor(stemmed) {
  synonyms ??= new Map(SYNONYM_GROUPS.flatMap((group) => group.map((word) => [stem(word), stem(group[0])])));
  return synonyms.get(stemmed);
}

// Words too common to help find anything.
const STOP_WORDS = new Set("a an and are as at be by for from in into is it of on or that the this to with".split(" "));

// Nearly every instrument calls itself one of these, so they only narrow a
// search that has nothing else in it ("team survey" searches for "team").
const GENERIC_WORDS = new Set(
  "assessment checklist index instrument instruments inventory measure measures measurement questionnaire questionnaires scale scales survey surveys test tool tools".split(" "),
);

// US spellings fold to UK ones, so either finds both.
function britishSpelling(word) {
  return word
    .replace(/yze(s|d)?$/, "yse$1")
    .replace(/yzing$/, "ysing")
    .replace(/iz(ation|ations|ational|ationally)$/, "is$1")
    .replace(/iz(e|es|ed|ing|er|ers)$/, "is$1")
    .replace(/^behavior/, "behaviour")
    .replace(/^color/, "colour")
    .replace(/^favor/, "favour")
    .replace(/^humor/, "humour")
    .replace(/^labor/, "labour")
    .replace(/^neighbor/, "neighbour")
    .replace(/^center/, "centre")
    .replace(/^pediatric/, "paediatric")
    .replace(/^anemi/, "anaemi")
    .replace(/^esthetic/, "aesthetic");
}

// A light stemmer: enough to make "teams", "rating", and "rated" meet
// "team" and "rate", without the surprises of a full one.
function stem(word) {
  let w = word;
  if (w.length <= 3 || /(ss|us|is)$/.test(w)) return w;
  if (w.length === 4) return /[^s]s$/.test(w) ? w.slice(0, -1) : w.replace(/e$/, "");
  if (/ies$/.test(w)) return `${w.slice(0, -3)}y`;
  if (/(sses|xes|ches|shes)$/.test(w)) w = w.slice(0, -2);
  else if (/s$/.test(w)) w = w.slice(0, -1);
  if (/.{3}ing$/.test(w)) w = w.slice(0, -3);
  else if (/.{3}ed$/.test(w)) w = w.slice(0, -2);
  if (/.{3}e$/.test(w)) w = w.slice(0, -1);
  return w;
}

// Lower case, no accents, hyphenated words joined ("well-being" is
// "wellbeing"), then split into words.
export function words(text) {
  return String(text || "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/(\w)[-‐–](\w)/g, "$1$2")
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
}

// The form a word is matched in.
export function term(word) {
  const stemmed = stem(britishSpelling(word));
  return synonymFor(stemmed) ?? stemmed;
}

// Query words, folded. Any word of three letters or more also matches as the
// start of a longer word, so "psych saf" finds "psychological safety".
export function parseQuery(query) {
  const meaningful = words(query).filter((word) => !STOP_WORDS.has(word));
  const specific = meaningful.filter((word) => !GENERIC_WORDS.has(word));
  const raw = specific.length ? specific : meaningful;
  return raw.map((word) => ({ word, term: term(word), prefix: word.length >= 3 }));
}

// One record ready to search: each field's terms, and its raw words for
// prefix matching. Also the acronym in brackets in the title, if any.
export function indexRecord(record) {
  const fields = {};
  for (const field of FIELDS) {
    const raw = words(record[field]);
    fields[field] = { terms: new Set(raw.map(term)), raw };
  }
  const acronyms = [...String(record.title || "").matchAll(/\(([A-Za-z0-9-]{2,12})\)/g)].map((m) => m[1].toLowerCase());
  return { record, fields, acronyms: new Set(acronyms), title: words(record.title).join(" ") };
}

// 1 for a whole-word match, 0.5 for a prefix match, 0 for none.
function fieldMatch(field, q) {
  if (field.terms.has(q.term)) return 1;
  return q.prefix && field.raw.some((word) => word.startsWith(q.word)) ? 0.5 : 0;
}

function fieldHas(field, q) {
  return fieldMatch(field, q) > 0;
}

// The score for one indexed record, or 0 if any query word is missing.
// Every word must match somewhere. Each word scores the best field it is in.
export function score(entry, parsed, phrase = "") {
  if (!parsed.length) return 0;
  let total = 0;
  for (const q of parsed) {
    let best = 0;
    if (entry.acronyms.has(q.word)) best = WEIGHTS.title * 2;
    for (const field of FIELDS) {
      const value = WEIGHTS[field] * fieldMatch(entry.fields[field], q);
      if (value > best) best = value;
    }
    if (!best) return 0;
    total += best;
  }
  // The query as typed, found whole in the title, is what most people want.
  const whole = words(phrase).join(" ");
  if (whole.includes(" ") && entry.title.includes(whole)) total += WEIGHTS.title * 2;
  else if (whole && entry.title.startsWith(whole)) total += WEIGHTS.title;
  return total;
}

// Ranked results: [{ record, score, field }], best first, ties A to Z by the
// order the index was built in. `field` is where the first word best matched,
// for showing why a result is there.
export function search(index, query) {
  const parsed = parseQuery(query);
  if (!parsed.length) return [];
  const results = [];
  index.forEach((entry, position) => {
    const s = score(entry, parsed, query);
    if (s) results.push({ record: entry.record, score: s, position, field: matchedField(entry, parsed) });
  });
  return results.sort((a, b) => b.score - a.score || a.position - b.position);
}

// The highest-weighted field that holds every query word, or the one that
// holds the most of them.
export function matchedField(entry, parsed) {
  let best = null;
  let bestCount = 0;
  for (const field of FIELDS) {
    const count = parsed.filter((q) => fieldHas(entry.fields[field], q)).length;
    if (count > bestCount) { best = field; bestCount = count; }
  }
  return best;
}

// A short extract of `text` around the first query word it contains, for
// showing a match that is not in the title or purpose. Returns
// { before, match, after } so the page can mark the match without innerHTML.
export function snippet(text, parsed, width = 160) {
  const source = String(text || "");
  const tokens = [...source.matchAll(/[\p{L}\p{N}]+(?:[-‐–][\p{L}\p{N}]+)*/gu)];
  for (const token of tokens) {
    const tokenWords = words(token[0]);
    const tokenWord = tokenWords.join("");
    const hit = parsed.some((q) => term(tokenWord) === q.term || (q.prefix && tokenWord.startsWith(q.word)));
    if (!hit) continue;
    const start = Math.max(0, token.index - Math.floor((width - token[0].length) / 2));
    const end = Math.min(source.length, start + width);
    return {
      before: (start > 0 ? "…" : "") + source.slice(start, token.index).replace(/^\S*\s/, start > 0 ? "" : "$&"),
      match: token[0],
      after: source.slice(token.index + token[0].length, end).replace(/\s\S*$/, end < source.length ? "" : "$&") + (end < source.length ? "…" : ""),
    };
  }
  return null;
}
