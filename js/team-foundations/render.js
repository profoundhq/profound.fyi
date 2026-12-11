// Rendering shared by the survey page (app.js) and the team results page
// (results.js). DOM elements only, never innerHTML, as team names are typed
// by whoever creates a survey.
import { BAND_LABELS, FOUNDATIONS, band } from "./survey.js";

export const API = "/api/team-surveys";

export function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  for (const child of children) if (child != null && child !== false) node.append(child);
  return node;
}

const percent = (score) => `${(((score - 1) / 4) * 100).toFixed(1)}%`;

// One row per foundation, from trust up. With `team`, each row also shows
// the range of individual scores and whether people are divided.
export function renderScores(target, scores, team = null) {
  target.replaceChildren();
  FOUNDATIONS.forEach((d, i) => {
    const score = scores[d.id];
    const level = band(score);
    const row = el("div", { class: `lc-score tf-score tf-${level}` });
    row.append(el("dt", {}, `${i + 1}. ${d.name}`));
    row.append(el("dd", { class: "lc-score-value" }, `${score.toFixed(1)} out of 5 · `, el("span", { class: "tf-band" }, BAND_LABELS[level])));
    const bar = el("dd", { class: "cs-subscore-bar tf-bar", "aria-hidden": "true" });
    if (team) {
      const range = el("span", { class: "tf-range" });
      range.style.left = percent(team[d.id].low);
      range.style.width = `calc(${percent(team[d.id].high)} - ${percent(team[d.id].low)})`;
      const mark = el("span", { class: "tf-mean" });
      mark.style.left = percent(score);
      bar.append(range, mark);
    } else {
      const fill = el("span", { class: "tf-fill" });
      fill.style.width = percent(score);
      bar.append(fill);
    }
    row.append(bar);
    const notes = [d.summary];
    if (team) {
      notes.push(`Individual scores ranged from ${team[d.id].low.toFixed(1)} to ${team[d.id].high.toFixed(1)}.`);
      if (team[d.id].divided) notes.push("People see this one very differently.");
    }
    row.append(el("dd", { class: "lc-score-summary" }, notes.join(" ")));
    target.append(row);
  });
}

export function renderFocus(textTarget, listTarget, focus, who) {
  const d = FOUNDATIONS.find((item) => item.id === focus.id);
  textTarget.textContent = focus.needsWork
    ? `Start with ${d.name.toLowerCase()}. It is the lowest foundation that needs work${who}, and the ones above it depend on it. Some ways to work on it:`
    : `Nothing scores below 3.5${who}, which is a good sign. The lowest score is ${d.name.toLowerCase()}, so that is the place to keep an eye on. Some ways to strengthen it:`;
  listTarget.replaceChildren(...d.ideas.map((idea) => el("li", {}, idea)));
}

export function copyButtons(root) {
  root.querySelectorAll("[data-tf-copy]").forEach((button) => {
    button.addEventListener("click", async () => {
      const input = document.getElementById(button.dataset.tfCopy);
      try {
        await navigator.clipboard.writeText(input.value);
        button.textContent = "Copied";
      } catch {
        input.select();
        button.textContent = "Press Ctrl+C or Cmd+C";
      }
      setTimeout(() => { button.textContent = "Copy"; }, 2500);
    });
  });
}

// Team surveys this browser created, so the results link is not lost.
const MINE_KEY = "profound-team-foundations-surveys";

export function savedSurveys() {
  try {
    const list = JSON.parse(window.localStorage.getItem(MINE_KEY) || "[]");
    return Array.isArray(list) ? list.filter((s) => s && s.id && s.key && s.name) : [];
  } catch {
    return [];
  }
}

export function saveSurvey(survey) {
  try {
    window.localStorage.setItem(MINE_KEY, JSON.stringify([survey, ...savedSurveys().filter((s) => s.id !== survey.id)]));
  } catch {
    // Storage blocked: the links on screen are the only copy.
  }
}

export function forgetSurvey(id) {
  try {
    window.localStorage.setItem(MINE_KEY, JSON.stringify(savedSurveys().filter((s) => s.id !== id)));
  } catch {
    // Nothing to forget.
  }
}

export const answerLink = (id) => `${location.origin}/tools/team-foundations/?team=${encodeURIComponent(id)}`;
export const resultsLink = (id, key) => `${location.origin}/tools/team-foundations/results/#${id}.${key}`;
