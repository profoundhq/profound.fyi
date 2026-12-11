// The team foundations survey page. On its own (/tools/team-foundations/)
// it scores one person's answers in the browser and offers to create a team
// survey. With ?team=<id> it sends the answers to that team's survey too.
import { QUESTIONS, focusArea, encodeAnswers, scoreResponse } from "./survey.js";
import { API, answerLink, copyButtons, el, renderFocus, renderPyramid, renderScores, resultsLink, saveSurvey, savedSurveys } from "./render.js";

const TOTAL = QUESTIONS.length;
const answeredKey = (id) => `profound-team-foundations-answered-${id}`;

function readAnswers(form) {
  return QUESTIONS.map((q) => {
    const checked = form.querySelector(`input[name="q${q.id}"]:checked`);
    return checked ? Number(checked.value) : null;
  });
}

function updateCounter(form) {
  const answered = readAnswers(form).filter((a) => a !== null).length;
  form.querySelector("[data-tf-counter]").textContent = String(answered);
  form.querySelector("[data-tf-submit]").disabled = answered < TOTAL;
}

function scrollTo(node) {
  const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  node.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
}

function remember(key, value) {
  try {
    if (value === null) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, value);
  } catch {
    // Storage blocked: only the duplicate warning is lost.
  }
}

function recalled(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function showResults(results, answers, sentTo) {
  const scores = scoreResponse(answers);
  const focus = focusArea(scores);
  renderPyramid(results.querySelector("[data-tf-pyramid]"), scores, focus.id);
  renderScores(results.querySelector("[data-tf-scores]"), scores);
  renderFocus(results.querySelector("[data-tf-focus]"), results.querySelector("[data-tf-ideas]"), focus, " in your view", results.querySelector("[data-tf-links]"));
  const sent = results.querySelector("[data-tf-sent]");
  sent.hidden = !sentTo;
  if (sentTo) sent.textContent = `Thank you. Your answers have gone to ${sentTo}'s survey, without your name. Below is your own view, which only you can see.`;
  document.getElementById("tf-form").hidden = true;
  results.hidden = false;
  scrollTo(results);
}

function showMine(team) {
  const mine = savedSurveys();
  const section = team.querySelector("[data-tf-mine]");
  section.hidden = !mine.length;
  team.querySelector("[data-tf-mine-list]").replaceChildren(
    ...mine.map((s) => el("li", {}, el("a", { href: resultsLink(s.id, s.key) }, `${s.name}: see the results`))),
  );
}

function setUpCreate(team) {
  const form = team.querySelector("[data-tf-create]");
  const status = team.querySelector("[data-tf-create-status]");
  team.hidden = false;
  copyButtons(team);
  showMine(team);

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const name = form.elements.name.value.trim();
    if (!name) {
      status.textContent = "Give the team a name first.";
      return;
    }
    const button = form.querySelector("button");
    button.disabled = true;
    status.textContent = "Creating…";
    try {
      const response = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error || "Something went wrong.");
      saveSurvey({ id: body.id, key: body.key, name });
      team.querySelector("[data-tf-links-name]").textContent = name;
      team.querySelector("[data-tf-answer-link]").value = answerLink(body.id);
      team.querySelector("[data-tf-results-link]").value = resultsLink(body.id, body.key);
      team.querySelector("[data-tf-links]").hidden = false;
      form.hidden = true;
      status.textContent = "";
      showMine(team);
    } catch (err) {
      status.textContent = `The survey could not be created. ${err.message} Try again in a moment.`;
    } finally {
      button.disabled = false;
    }
  });
}

async function setUpTeam(id, banner, form) {
  banner.hidden = false;
  banner.textContent = "Loading the team's survey…";
  try {
    const response = await fetch(`${API}/${encodeURIComponent(id)}`);
    if (!response.ok) throw new Error();
    const { name } = await response.json();
    banner.replaceChildren(
      "You are answering for ",
      el("strong", {}, name),
      ". Your answers are anonymous: the team sees only averages, and only once several people have answered.",
    );
    if (recalled(answeredKey(id))) {
      form.hidden = true;
      const again = el("a", { href: "#" }, "Answer again");
      again.addEventListener("click", (event) => {
        event.preventDefault();
        remember(answeredKey(id), null);
        note.remove();
        form.hidden = false;
      });
      const note = el("p", { class: "tf-banner" }, "You have already answered this survey in this browser. If someone else is using this device, they can ", again, ".");
      banner.after(note);
    }
    return name;
  } catch {
    banner.textContent = "This team survey could not be found. It may have been deleted, or the link may be incomplete. You can still take the survey on your own below.";
    return null;
  }
}

async function init() {
  const form = document.getElementById("tf-form");
  const results = document.getElementById("tf-results");
  const team = document.querySelector("[data-tf-team]");
  const banner = document.querySelector("[data-tf-banner]");
  if (!form || !results) return;

  const id = new URLSearchParams(location.search).get("team");
  const teamName = id ? await setUpTeam(id, banner, form) : null;
  if (!id) setUpCreate(team);

  form.addEventListener("change", () => updateCounter(form));
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const answers = readAnswers(form);
    if (answers.some((a) => a === null)) return;
    if (!teamName) {
      showResults(results, answers, null);
      return;
    }
    const status = form.querySelector("[data-tf-send-status]");
    const button = form.querySelector("[data-tf-submit]");
    button.disabled = true;
    status.textContent = "Sending your answers…";
    try {
      const response = await fetch(`${API}/${encodeURIComponent(id)}/responses`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers: encodeAnswers(answers) }),
      });
      if (!response.ok) throw new Error((await response.json()).error || "");
      remember(answeredKey(id), "yes");
      status.textContent = "";
      showResults(results, answers, teamName);
    } catch (err) {
      status.textContent = `Your answers could not be sent. ${err.message} Try again in a moment.`;
      button.disabled = false;
    }
  });

  results.querySelector("[data-tf-reset]").addEventListener("click", (event) => {
    event.preventDefault();
    form.reset();
    results.hidden = true;
    if (!teamName || !recalled(answeredKey(id))) form.hidden = false;
    updateCounter(form);
    scrollTo(teamName ? banner : form);
  });

  updateCounter(form);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
