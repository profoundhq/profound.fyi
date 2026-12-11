import { QUESTIONS, scoreInventory, determineStyle, encodeAnswers, decodeAnswers } from "./scoring.js";
import { STYLE_COPY } from "./styles.js";
import { API, copyButtons, el as node, myResponse, rememberResponse, saveSurvey, savedSurveys } from "../team-surveys/client.js";

const KIND = "communication-styles";
const teamLink = (id) => `${location.origin}/tools/communication-styles/?team=${encodeURIComponent(id)}`;
const mapLink = (id) => `${location.origin}/tools/communication-styles/team/?team=${encodeURIComponent(id)}`;
const manageLink = (id, key) => `${mapLink(id)}#key=${key}`;

// Set when the page is opened from a team link (?team=<id>).
let team = null;

const STORAGE_KEY = "profound-comm-styles-v1";
const SVG_NS = "http://www.w3.org/2000/svg";

// --- Storage helpers ------------------------------------------------------

function storageAvailable() {
  try {
    const k = "__cs_test__";
    window.localStorage.setItem(k, "1");
    window.localStorage.removeItem(k);
    return true;
  } catch {
    return false;
  }
}

function saveAnswers(answers) {
  if (!storageAvailable()) return;
  window.localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({ answers, computedAt: new Date().toISOString() })
  );
}

function loadAnswers() {
  if (!storageAvailable()) return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed.answers) || parsed.answers.length !== 18) return null;
    if (!parsed.answers.every((n) => Number.isInteger(n) && n >= 0 && n <= 3)) return null;
    return parsed.answers;
  } catch {
    return null;
  }
}

function clearStorage() {
  if (!storageAvailable()) return;
  window.localStorage.removeItem(STORAGE_KEY);
}

// --- Form state -----------------------------------------------------------

function readAnswersFromForm(form) {
  const answers = [];
  for (const q of QUESTIONS) {
    const checked = form.querySelector(`input[name="q${q.id}"]:checked`);
    answers.push(checked ? Number(checked.value) : null);
  }
  return answers;
}

function setAnswersOnForm(form, answers) {
  for (let i = 0; i < QUESTIONS.length; i++) {
    const pos = answers[i];
    if (pos == null) continue;
    const input = form.querySelector(`input[name="q${QUESTIONS[i].id}"][value="${pos}"]`);
    if (input) input.checked = true;
  }
}

function countAnswered(answers) {
  return answers.filter((a) => a !== null).length;
}

function updateCounter(form) {
  const n = countAnswered(readAnswersFromForm(form));
  form.querySelector("[data-cs-counter]").textContent = String(n);
  form.querySelector("[data-cs-submit]").disabled = n < 18;
}

// --- DOM helpers ----------------------------------------------------------

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (key === "class") node.className = value;
    else if (key === "text") node.textContent = value;
    else node.setAttribute(key, value);
  }
  for (const child of children) if (child) node.appendChild(child);
  return node;
}

function svg(tag, attrs = {}, children = []) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (key === "text") node.textContent = value;
    else node.setAttribute(key, value);
  }
  for (const child of children) if (child) node.appendChild(child);
  return node;
}

function clearChildren(node) {
  while (node.firstChild) node.removeChild(node.firstChild);
}

// --- Render: quadrant -----------------------------------------------------

function buildQuadrant(totals, style) {
  const x = (totals.direct - totals.indirect) / 27;
  const y = (totals.open - totals.guarded) / 27;
  const cx = (50 + x * 45).toFixed(2);
  const cy = (50 - y * 45).toFixed(2);

  const root = svg("svg", {
    class: "cs-quadrant",
    viewBox: "0 0 100 100",
    role: "img",
    "aria-labelledby": "cs-quad-title cs-quad-desc"
  });
  root.appendChild(svg("title", { id: "cs-quad-title", text: "Your communication style position" }));
  root.appendChild(svg("desc",  { id: "cs-quad-desc",  text: `Plotted at ${cx} percent across, ${cy} percent down on the Open/Direct quadrant.` }));
  root.appendChild(svg("rect", { x: "0", y: "0", width: "100", height: "100", fill: "none", stroke: "currentColor", "stroke-width": "0.4" }));
  root.appendChild(svg("line", { x1: "50", y1: "0", x2: "50", y2: "100", stroke: "currentColor", "stroke-width": "0.2", opacity: "0.4" }));
  root.appendChild(svg("line", { x1: "0",  y1: "50", x2: "100", y2: "50", stroke: "currentColor", "stroke-width": "0.2", opacity: "0.4" }));
  root.appendChild(svg("text", { x: "4",  y: "8",  class: "cs-quad-label", text: "Relater" }));
  root.appendChild(svg("text", { x: "96", y: "8",  class: "cs-quad-label", "text-anchor": "end", text: "Socialiser" }));
  root.appendChild(svg("text", { x: "4",  y: "96", class: "cs-quad-label", text: "Thinker" }));
  root.appendChild(svg("text", { x: "96", y: "96", class: "cs-quad-label", "text-anchor": "end", text: "Director" }));
  root.appendChild(svg("text", { x: "50", y: "99", class: "cs-quad-axis", "text-anchor": "middle", text: "Direct →" }));
  root.appendChild(svg("text", { x: "50", y: "3",  class: "cs-quad-axis", "text-anchor": "middle", text: "↑ Open" }));
  const dotName = [...new Set(style.style.split(" / "))]
    .map((n) => (STYLE_COPY[n] && STYLE_COPY[n].display) || n)
    .join(" or ");
  const dot = svg("circle", { cx, cy, r: "2.2", class: "cs-quad-dot" });
  dot.appendChild(svg("title", { text: `${dotName} — ${cx}% across, ${cy}% down` }));
  root.appendChild(dot);
  return root;
}

// --- Render: sub-scores ---------------------------------------------------

function buildSubscores(totals) {
  const list = el("dl", { class: "cs-subscores" });
  const pairs = [
    ["Open", totals.open, "Guarded", totals.guarded],
    ["Direct", totals.direct, "Indirect", totals.indirect]
  ];
  for (const [a, av, b, bv] of pairs) {
    const row = el("div", { class: "cs-subscore" });
    row.appendChild(el("dt", { text: a }));
    row.appendChild(el("dd", { text: String(av) }));
    row.appendChild(el("dt", { text: b }));
    row.appendChild(el("dd", { text: String(bv) }));
    const bar = el("div", { class: "cs-subscore-bar" });
    const fill = el("span");
    fill.style.width = `${(av / 27 * 100).toFixed(1)}%`;
    bar.appendChild(fill);
    row.appendChild(bar);
    list.appendChild(row);
  }
  return list;
}

// --- Render: other-styles disclosure --------------------------------------

function buildOtherStyles(userStyles) {
  const order = ["Socialiser", "Relater", "Director", "Thinker"];
  const others = order.filter((n) => !userStyles.has(n));
  if (others.length === 0) return null;

  const details = el("details", { class: "cs-other-styles" });
  details.appendChild(el("summary", { text: "See the other styles and how to flex toward them" }));

  const wrap = el("div", { class: "cs-style-cards" });
  for (const name of others) {
    const copy = STYLE_COPY[name];
    if (!copy) continue;
    const card = el("article", { class: "cs-style-card" });
    card.appendChild(el("h3", { text: copy.display }));
    card.appendChild(el("p", { class: "cs-portrait", text: copy.portrait }));

    const best = el("p");
    best.appendChild(el("strong", { text: "At their best: " }));
    best.appendChild(document.createTextNode(copy.bestAt));
    card.appendChild(best);

    const flex = el("p");
    flex.appendChild(el("strong", { text: "How to flex toward this style: " }));
    flex.appendChild(document.createTextNode(copy.flexToward));
    card.appendChild(flex);

    wrap.appendChild(card);
  }
  details.appendChild(wrap);
  return details;
}

// --- Render: full results -------------------------------------------------

function renderResults(target, totals, style) {
  clearChildren(target);

  const userStyles = new Set(style.style.split(" / "));
  const displayNames = [...userStyles]
    .map((n) => (STYLE_COPY[n] && STYLE_COPY[n].display) || n)
    .join(" or ");

  target.appendChild(el("h2", { text: `You are a ${displayNames}` }));
  for (const name of userStyles) {
    const copy = STYLE_COPY[name];
    if (!copy) continue;
    if (userStyles.size > 1) target.appendChild(el("h3", { text: copy.display }));
    target.appendChild(el("p", { class: "cs-lead-portrait", text: copy.portrait }));

    const best = el("p");
    best.appendChild(el("strong", { text: "At your best: " }));
    best.appendChild(document.createTextNode(copy.selfBestAt));
    target.appendChild(best);

    const prefer = el("p");
    prefer.appendChild(el("strong", { text: "What you prefer: " }));
    prefer.appendChild(document.createTextNode(copy.selfPrefer));
    target.appendChild(prefer);
  }

  target.appendChild(buildQuadrant(totals, style));
  target.appendChild(buildSubscores(totals));

  const otherStyles = buildOtherStyles(userStyles);
  if (otherStyles) target.appendChild(otherStyles);

  const actions = el("p", { class: "cs-actions" });
  const reset = el("a", { href: "#", "data-cs-reset": "", text: "Start over" });
  reset.addEventListener("click", (e) => {
    e.preventDefault();
    const form = document.getElementById("cs-form");
    form.reset();
    clearUrl();
    clearStorage();
    target.hidden = true;
    clearChildren(target);
    form.hidden = false;
    const intro = document.querySelector(".cs-intro");
    if (intro) intro.hidden = false;
    const restorePrompt = document.querySelector(".cs-restore-prompt");
    if (restorePrompt) restorePrompt.hidden = true;
    updateCounter(form);
    form.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  });
  actions.appendChild(reset);
  target.appendChild(actions);

  const form = document.getElementById("cs-form");
  if (form) form.hidden = true;
  const intro = document.querySelector(".cs-intro");
  if (intro) intro.hidden = true;
  const restorePrompt = document.querySelector(".cs-restore-prompt");
  if (restorePrompt) restorePrompt.hidden = true;

  target.hidden = false;
  target.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
}

// --- URL helpers ----------------------------------------------------------

function writeUrl(answers) {
  const url = new URL(window.location.href);
  url.searchParams.set("a", encodeAnswers(answers));
  window.history.replaceState({}, "", url);
}

function clearUrl() {
  const url = new URL(window.location.href);
  url.searchParams.delete("a");
  window.history.replaceState({}, "", url);
}

// --- Submit flow ----------------------------------------------------------

async function sendToTeam(form, answers) {
  const status = form.querySelector("[data-cs-send-status]");
  const name = form.querySelector("#cs-person-name").value.trim();
  if (!name) {
    status.textContent = "Add the name your team will see first.";
    form.querySelector("#cs-person-name").focus();
    return false;
  }
  const button = form.querySelector("[data-cs-submit]");
  button.disabled = true;
  status.textContent = "Adding you to the team map…";
  try {
    // Taking it again replaces your earlier answers.
    const previous = myResponse(team.id);
    if (previous) {
      await fetch(`${API}/${encodeURIComponent(team.id)}/responses/${previous.responseId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${previous.editKey}` },
      });
    }
    const response = await fetch(`${API}/${encodeURIComponent(team.id)}/responses`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ answers: encodeAnswers(answers), name }),
    });
    const body = await response.json();
    if (!response.ok) throw new Error(body.error || "");
    rememberResponse(team.id, { responseId: body.responseId, editKey: body.editKey });
    status.textContent = "";
    return true;
  } catch (err) {
    status.textContent = `Your answers could not be sent. ${err.message || ""} Try again in a moment.`;
    button.disabled = false;
    return false;
  }
}

async function submitFlow(form, resultsEl) {
  const answers = readAnswersFromForm(form);
  if (countAnswered(answers) < 18) return;
  if (team && !(await sendToTeam(form, answers))) return;
  const totals = scoreInventory(answers);
  const style = determineStyle(totals);
  writeUrl(answers);
  saveAnswers(answers);
  renderResults(resultsEl, totals, style);
  if (team) {
    resultsEl.prepend(node("p", { class: "tf-sent" },
      "You are on the team map for ", team.name, ". ",
      node("a", { href: mapLink(team.id) }, "See the team map"), "."));
  }
}

// --- Team mode ------------------------------------------------------------

function showMine(section) {
  const mine = savedSurveys(KIND);
  section.querySelector("[data-cs-mine]").hidden = !mine.length;
  section.querySelector("[data-cs-mine-list]").replaceChildren(
    ...mine.map((s) => node("li", {}, node("a", { href: manageLink(s.id, s.key) }, `${s.name}: see the team map`))),
  );
}

function setUpCreate(section) {
  const form = section.querySelector("[data-cs-create]");
  const status = section.querySelector("[data-cs-create-status]");
  section.hidden = false;
  copyButtons(section);
  showMine(section);
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const name = form.elements.name.value.trim();
    if (!name) {
      status.textContent = "Give the team a name first.";
      return;
    }
    status.textContent = "Creating…";
    try {
      const response = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, type: "styles" }),
      });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error || "");
      saveSurvey(KIND, { id: body.id, key: body.key, name });
      section.querySelector("[data-cs-links-name]").textContent = name;
      section.querySelector("[data-cs-answer-link]").value = teamLink(body.id);
      section.querySelector("[data-cs-manage-link]").value = manageLink(body.id, body.key);
      section.querySelector("[data-cs-links]").hidden = false;
      form.hidden = true;
      status.textContent = "";
      showMine(section);
    } catch (err) {
      status.textContent = `The team map could not be created. ${err.message || ""} Try again in a moment.`;
    }
  });
}

async function setUpTeam(id, banner, form) {
  banner.hidden = false;
  banner.textContent = "Loading the team map…";
  try {
    const response = await fetch(`${API}/${encodeURIComponent(id)}`);
    const body = await response.json();
    if (!response.ok || body.type !== "styles") throw new Error();
    team = { id, name: body.name };
    banner.replaceChildren(
      "You are taking this for ", node("strong", {}, body.name),
      ". Your team will see your name and your style on the ",
      node("a", { href: mapLink(id) }, "team map"),
      ", but not your answers to each item.",
    );
    form.querySelector("[data-cs-name]").hidden = false;
  } catch {
    banner.textContent = "This team map could not be found. It may have been deleted, or the link may be incomplete. You can still take the assessment on your own below.";
  }
}

// --- Init -----------------------------------------------------------------

async function init() {
  const form = document.getElementById("cs-form");
  const resultsEl = document.getElementById("cs-results");
  const restorePrompt = document.querySelector(".cs-restore-prompt");
  if (!form || !resultsEl) return;

  const teamId = new URL(window.location.href).searchParams.get("team");
  if (teamId) await setUpTeam(teamId, document.querySelector("[data-cs-banner]"), form);
  else setUpCreate(document.querySelector("[data-cs-team]"));

  form.addEventListener("change", () => updateCounter(form));
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    submitFlow(form, resultsEl);
  });

  const urlAnswers = decodeAnswers(new URL(window.location.href).searchParams.get("a"));
  if (urlAnswers) {
    setAnswersOnForm(form, urlAnswers);
    const totals = scoreInventory(urlAnswers);
    const style = determineStyle(totals);
    renderResults(resultsEl, totals, style);
  } else if (restorePrompt && loadAnswers()) {
    restorePrompt.hidden = false;
    restorePrompt.querySelector("[data-cs-restore]").addEventListener("click", (e) => {
      e.preventDefault();
      const saved = loadAnswers();
      if (!saved) return;
      setAnswersOnForm(form, saved);
      updateCounter(form);
      restorePrompt.hidden = true;
    });
  }

  updateCounter(form);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
