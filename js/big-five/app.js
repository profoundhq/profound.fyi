// Big Five personality test on /tools/big-five/. Everything stays in the
// browser: answers are kept in the page address (?a=) and in localStorage.
import { QUESTIONS, TRAITS, band, decodeAnswers, encodeAnswers, scoreTest } from "./scoring.js";

const STORAGE_KEY = "profound-big-five-v1";
const TOTAL = QUESTIONS.length;

function save(answers) {
  try {
    window.localStorage.setItem(STORAGE_KEY, encodeAnswers(answers));
  } catch {
    // Storage blocked or full: the URL still holds the answers.
  }
}

function load() {
  try {
    return decodeAnswers(window.localStorage.getItem(STORAGE_KEY));
  } catch {
    return null;
  }
}

function clearSaved() {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Nothing to clear.
  }
}

function readAnswers(form) {
  return QUESTIONS.map((q) => {
    const checked = form.querySelector(`input[name="q${q.id}"]:checked`);
    return checked ? Number(checked.value) : null;
  });
}

function setAnswers(form, answers) {
  QUESTIONS.forEach((q, i) => {
    const input = form.querySelector(`input[name="q${q.id}"][value="${answers[i]}"]`);
    if (input) input.checked = true;
  });
}

function updateCounter(form) {
  const answered = readAnswers(form).filter((a) => a !== null).length;
  form.querySelector("[data-bf-counter]").textContent = String(answered);
  form.querySelector("[data-bf-submit]").disabled = answered < TOTAL;
}

function setUrl(answers) {
  const url = new URL(window.location.href);
  if (answers) url.searchParams.set("a", encodeAnswers(answers));
  else url.searchParams.delete("a");
  window.history.replaceState({}, "", url);
}

function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  for (const child of children) if (child != null) node.append(child);
  return node;
}

function scrollTo(node) {
  const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  node.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
}

const LEANS = { low: (t) => `Leans ${t.low.toLowerCase()}`, middle: () => "In the middle", high: (t) => `Leans ${t.high.toLowerCase()}` };

function traitCard(t, score) {
  const level = band(score);
  const scale = el("div", { class: "bf-scale", "aria-hidden": "true" },
    el("span", { class: "bf-end" }, t.low),
    el("span", { class: "bf-track" }, el("span", { class: "bf-marker" })),
    el("span", { class: "bf-end" }, t.high));
  scale.querySelector(".bf-marker").style.left = `${(((score - 1) / 4) * 100).toFixed(1)}%`;

  const ends = level === "middle" ? ["high", "low"] : [level];
  const strengths = ends.map((end) => t.strengths[end]).join(" ");
  const watch = ends.map((end) => t.watch[end]).join(" ");

  return el("section", { class: "bf-trait" },
    el("h3", {}, t.name),
    el("p", { class: "bf-score" }, `${score.toFixed(1)} out of 5 · `, el("strong", {}, LEANS[level](t))),
    scale,
    el("p", { class: "bf-summary" }, t.summary),
    el("p", {}, t.bands[level]),
    el("dl", { class: "bf-notes" },
      el("dt", {}, level === "middle" ? "You can draw on both ends" : "Strengths"), el("dd", {}, strengths),
      el("dt", {}, "Watch for"), el("dd", {}, watch)),
    el("p", { class: "bf-questions-label" }, "To reflect on"),
    el("ul", { class: "bf-questions" }, ...t.questions.map((q) => el("li", {}, q))));
}

function renderResults(results, answers) {
  const scores = scoreTest(answers);
  results.querySelector("[data-bf-traits]").replaceChildren(...TRAITS.map((t) => traitCard(t, scores[t.id])));
  document.getElementById("bf-form").hidden = true;
  document.querySelector(".cs-restore-prompt").hidden = true;
  results.hidden = false;
  scrollTo(results);
}

function init() {
  const form = document.getElementById("bf-form");
  const results = document.getElementById("bf-results");
  const restore = document.querySelector(".cs-restore-prompt");
  if (!form || !results) return;

  form.addEventListener("change", () => updateCounter(form));
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const answers = readAnswers(form);
    if (answers.some((a) => a === null)) return;
    setUrl(answers);
    save(answers);
    renderResults(results, answers);
  });

  results.querySelector("[data-bf-reset]").addEventListener("click", (event) => {
    event.preventDefault();
    form.reset();
    setUrl(null);
    clearSaved();
    results.hidden = true;
    form.hidden = false;
    updateCounter(form);
    scrollTo(form);
  });

  const fromUrl = decodeAnswers(new URL(window.location.href).searchParams.get("a"));
  if (fromUrl) {
    setAnswers(form, fromUrl);
    renderResults(results, fromUrl);
  } else if (load()) {
    restore.hidden = false;
    restore.querySelector("[data-bf-restore]").addEventListener("click", (event) => {
      event.preventDefault();
      const saved = load();
      if (!saved) return;
      setAnswers(form, saved);
      updateCounter(form);
      restore.hidden = true;
    });
  }

  updateCounter(form);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
