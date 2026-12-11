// Browser helpers shared by the team tools (team foundations and
// communication styles). DOM elements only, never innerHTML, as team and
// person names are typed by users.

export const API = "/api/team-surveys";

export function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  for (const child of children) if (child != null && child !== false) node.append(child);
  return node;
}

export function copyButtons(root) {
  root.querySelectorAll("[data-copy]").forEach((button) => {
    button.addEventListener("click", async () => {
      const input = document.getElementById(button.dataset.copy);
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

function read(key, fallback) {
  try {
    return JSON.parse(window.localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  try {
    if (value === null) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage blocked: the links on screen are the only copy.
  }
}

// Team surveys this browser created, so their private links are not lost.
// `kind` keeps each tool's list apart, as profound-<kind>-surveys.
export function savedSurveys(kind) {
  const list = read(`profound-${kind}-surveys`, []);
  return Array.isArray(list) ? list.filter((s) => s && s.id && s.key && s.name) : [];
}

export function saveSurvey(kind, survey) {
  write(`profound-${kind}-surveys`, [survey, ...savedSurveys(kind).filter((s) => s.id !== survey.id)]);
}

export function forgetSurvey(kind, id) {
  write(`profound-${kind}-surveys`, savedSurveys(kind).filter((s) => s.id !== id));
}

// The answer this browser sent to a team, with the key that can remove it.
export function myResponse(teamId) {
  const saved = read(`profound-team-response-${teamId}`, null);
  return saved && saved.responseId && saved.editKey ? saved : null;
}

export function rememberResponse(teamId, response) {
  write(`profound-team-response-${teamId}`, response);
}
