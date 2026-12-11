// A team's results, at /tools/team-foundations/results/#<id>.<key>. The key
// stays after the #, so it is never sent to the server as part of the address
// or passed on as a referrer. It goes only in the Authorization header.
import { SCALE, dividedStatements, lowestStatements } from "./survey.js";
import { API, answerLink, el, forgetSurvey, renderFocus, renderPyramid, renderScores } from "./render.js";

function statementItem(s) {
  const counts = s.counts
    .map((n, i) => (n ? `${n} ${SCALE[i].toLowerCase()}` : null))
    .filter(Boolean)
    .join(", ");
  return el("li", {}, s.text, el("span", { class: "tf-statement-meta" }, ` Average ${s.score.toFixed(1)}. ${counts}.`));
}

async function init() {
  const status = document.querySelector("[data-tf-results-status]");
  const page = document.querySelector("[data-tf-team-results]");
  if (!status || !page) return;

  const [id, key] = location.hash.slice(1).split(".");
  if (!id || !key) {
    status.textContent = "This results link is incomplete. Copy the whole link, including everything after the # sign.";
    return;
  }
  const auth = { Authorization: `Bearer ${key}` };

  let data;
  try {
    const response = await fetch(`${API}/${encodeURIComponent(id)}/results`, { headers: auth });
    data = await response.json();
    if (!response.ok) throw new Error(data.error || "");
  } catch (err) {
    status.textContent = `The results could not be loaded. ${err.message || "Try again in a moment."}`;
    return;
  }

  document.title = `${data.name}: team results - Profound`;
  status.hidden = true;
  page.hidden = false;
  const people = data.count === 1 ? "1 person has" : `${data.count} people have`;
  page.querySelector("[data-tf-results-intro]").textContent = `Team foundations survey for ${data.name}. ${people} answered so far.`;

  if (!data.summary) {
    page.querySelector("[data-tf-waiting]").hidden = false;
    page.querySelector("[data-tf-waiting-text]").textContent =
      `Results appear once at least ${data.minimum} people have answered, so that no one's answers can be picked out. Check back later.`;
    const link = page.querySelector("[data-tf-answer-link]");
    link.href = answerLink(id);
    link.textContent = answerLink(id);
  } else {
    const { summary } = data;
    page.querySelector("[data-tf-summary]").hidden = false;
    const scores = Object.fromEntries(Object.entries(summary.foundations).map(([dim, d]) => [dim, d.score]));
    renderPyramid(page.querySelector("[data-tf-pyramid]"), scores, summary.focus.id);
    renderScores(page.querySelector("[data-tf-team-scores]"), scores, summary.foundations);
    renderFocus(page.querySelector("[data-tf-team-focus]"), page.querySelector("[data-tf-team-ideas]"), summary.focus, " for the team as a whole", page.querySelector("[data-tf-team-links]"));
    page.querySelector("[data-tf-lowest]").replaceChildren(...lowestStatements(summary, 3).map(statementItem));
    const divided = dividedStatements(summary, 3);
    page.querySelector("[data-tf-divided-section]").hidden = !divided.length;
    page.querySelector("[data-tf-divided]").replaceChildren(...divided.map(statementItem));
  }

  // Two clicks to delete, without a browser dialog.
  const button = page.querySelector("[data-tf-delete]");
  const deleteStatus = page.querySelector("[data-tf-delete-status]");
  let armed = false;
  button.addEventListener("click", async () => {
    if (!armed) {
      armed = true;
      button.textContent = "Click again to delete for good";
      return;
    }
    button.disabled = true;
    deleteStatus.textContent = "Deleting…";
    try {
      const response = await fetch(`${API}/${encodeURIComponent(id)}`, { method: "DELETE", headers: auth });
      if (!response.ok) throw new Error();
      forgetSurvey(id);
      page.replaceChildren(el("p", {}, "The survey and all its answers have been deleted."));
    } catch {
      deleteStatus.textContent = "The survey could not be deleted. Try again in a moment.";
      button.disabled = false;
    }
  });
}

init();
