// A team's communication styles map, at /tools/communication-styles/team/
// ?team=<id>. Anyone with the link sees names and positions. The creator's
// key (after #key= or saved in this browser) can remove people and delete
// the map. A person's own edit key, saved when they answered, can remove
// them.
import { determineStyle } from "./scoring.js";
import { STYLE_COPY, STYLE_ORDER } from "./styles.js";
import { API, copyButtons, el, forgetSurvey, myResponse, rememberResponse, savedSurveys } from "../team-surveys/client.js";

const KIND = "communication-styles";
const SVG_NS = "http://www.w3.org/2000/svg";

function svg(tag, attrs = {}, text) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  if (text !== undefined) node.textContent = text;
  return node;
}

const stylesOf = (totals) => [...new Set(determineStyle(totals).style.split(" / "))].filter((s) => STYLE_COPY[s]);

function position(totals) {
  const x = (totals.direct - totals.indirect) / 27;
  const y = (totals.open - totals.guarded) / 27;
  return { cx: 50 + x * 45, cy: 50 - y * 45 };
}

// Everyone on one quadrant. People at the same spot share a dot and a label.
function quadrant(people, meId) {
  const root = svg("svg", { class: "cs-quadrant cs-team-map", viewBox: "0 0 100 100", role: "img", "aria-labelledby": "cs-map-title" });
  root.append(svg("title", { id: "cs-map-title" }, `Team map of ${people.length} people. The same people are listed by style below.`));
  root.append(svg("rect", { x: "0", y: "0", width: "100", height: "100", fill: "none", stroke: "currentColor", "stroke-width": "0.4" }));
  root.append(svg("line", { x1: "50", y1: "0", x2: "50", y2: "100", stroke: "currentColor", "stroke-width": "0.2", opacity: "0.4" }));
  root.append(svg("line", { x1: "0", y1: "50", x2: "100", y2: "50", stroke: "currentColor", "stroke-width": "0.2", opacity: "0.4" }));
  root.append(svg("text", { x: "4", y: "8", class: "cs-quad-label" }, "Relater"));
  root.append(svg("text", { x: "96", y: "8", class: "cs-quad-label", "text-anchor": "end" }, "Socialiser"));
  root.append(svg("text", { x: "4", y: "96", class: "cs-quad-label" }, "Thinker"));
  root.append(svg("text", { x: "96", y: "96", class: "cs-quad-label", "text-anchor": "end" }, "Director"));
  root.append(svg("text", { x: "50", y: "99", class: "cs-quad-axis", "text-anchor": "middle" }, "Direct →"));
  root.append(svg("text", { x: "50", y: "3", class: "cs-quad-axis", "text-anchor": "middle" }, "↑ Open"));

  const spots = new Map();
  for (const p of people) {
    const { cx, cy } = position(p.totals);
    const key = `${cx.toFixed(1)},${cy.toFixed(1)}`;
    if (!spots.has(key)) spots.set(key, { cx, cy, people: [] });
    spots.get(key).people.push(p);
  }
  // Dots first, then names on top, so no dot hides a name.
  for (const spot of spots.values()) {
    const mine = spot.people.some((p) => p.id === meId);
    root.append(svg("circle", { cx: spot.cx.toFixed(2), cy: spot.cy.toFixed(2), r: mine ? "2.2" : "1.6", class: `cs-quad-dot${mine ? " cs-quad-dot-me" : ""}` }));
  }
  for (const spot of spots.values()) {
    const mine = spot.people.some((p) => p.id === meId);
    const right = spot.cx > 68;
    root.append(svg("text", {
      x: (spot.cx + (right ? -2.8 : 2.8)).toFixed(2),
      y: (spot.cy + 1.1).toFixed(2),
      class: `cs-map-name${mine ? " cs-map-name-me" : ""}`,
      "text-anchor": right ? "end" : "start",
    }, spot.people.map((p) => p.name).join(", ")));
  }
  return root;
}

function styleCards(people) {
  return STYLE_ORDER.map((style) => {
    const copy = STYLE_COPY[style];
    const members = people.filter((p) => stylesOf(p.totals).includes(style));
    const card = el("article", { class: "cs-style-card" }, el("h3", {}, `${copy.display} (${members.length})`));
    if (members.length) {
      card.append(
        el("p", { class: "cs-team-names" }, members.map((p) => p.name).join(", ")),
        el("p", { class: "cs-portrait" }, copy.portrait),
        el("p", {}, el("strong", {}, "At their best: "), copy.bestAt),
        el("p", {}, el("strong", {}, "Working with them: "), copy.flexToward.replace(/^When working with an? [^,]+, /, "").replace(/^./, (c) => c.toUpperCase())),
      );
    } else {
      card.append(
        el("p", { class: "cs-portrait" }, copy.portrait),
        el("p", {}, `Nobody on the team leads with this style. Teams without it can miss ${copy.missing}. Who could bring that when you need it?`),
      );
    }
    return card;
  });
}

// A button that needs a second click to act, without a browser dialog.
function twoStep(button, again, action) {
  let armed = false;
  const label = button.textContent;
  button.addEventListener("click", async () => {
    if (!armed) {
      armed = true;
      button.textContent = again;
      setTimeout(() => { armed = false; button.textContent = label; }, 5000);
      return;
    }
    button.disabled = true;
    await action();
  });
}

async function init() {
  const status = document.querySelector("[data-cs-map-status]");
  const page = document.querySelector("[data-cs-map]");
  if (!status || !page) return;

  const id = new URLSearchParams(location.search).get("team");
  if (!id) {
    status.textContent = "This link is incomplete. It needs the team's code after ?team=.";
    return;
  }
  const hashKey = new URLSearchParams(location.hash.slice(1)).get("key");
  const key = hashKey || savedSurveys(KIND).find((s) => s.id === id)?.key || null;
  const team = `${API}/${encodeURIComponent(id)}`;

  let data;
  try {
    const response = await fetch(`${team}/map`);
    data = await response.json();
    if (!response.ok) throw new Error(data.error || "");
  } catch (err) {
    status.textContent = `The team map could not be loaded. ${err.message || "Try again in a moment."}`;
    return;
  }

  document.title = `${data.name}: team map - Profound`;
  status.hidden = true;
  page.hidden = false;
  copyButtons(page);
  const people = data.people;
  const me = myResponse(id);
  const meId = me && people.some((p) => p.id === me.responseId) ? me.responseId : null;

  page.querySelector("[data-cs-map-intro]").textContent =
    `Communication styles for ${data.name}. ${people.length === 1 ? "1 person is" : `${people.length} people are`} on the map so far.`;
  page.querySelector("[data-cs-share-link]").value = `${location.origin}/tools/communication-styles/?team=${encodeURIComponent(id)}`;

  page.querySelector("[data-cs-map-empty]").hidden = people.length > 0;
  page.querySelector("[data-cs-map-full]").hidden = people.length === 0;
  if (people.length) {
    page.querySelector("[data-cs-quadrant]").replaceChildren(quadrant(people, meId));
    page.querySelector("[data-cs-styles]").replaceChildren(...styleCards(people));
  }

  if (meId) {
    page.querySelector("[data-cs-me]").hidden = false;
    const removeStatus = page.querySelector("[data-cs-remove-status]");
    twoStep(page.querySelector("[data-cs-remove-me]"), "Click again to remove yourself", async () => {
      const response = await fetch(`${team}/responses/${meId}`, { method: "DELETE", headers: { Authorization: `Bearer ${me.editKey}` } });
      if (response.ok) {
        rememberResponse(id, null);
        location.reload();
      } else {
        removeStatus.textContent = "You could not be removed. Try again in a moment.";
      }
    });
  }

  if (key) {
    const manage = page.querySelector("[data-cs-manage]");
    manage.hidden = false;
    if (people.length) {
      const list = el("ul", { class: "cs-manage-list" });
      for (const p of people) {
        const button = el("button", { type: "button", class: "tf-delete" }, "Remove");
        twoStep(button, "Click again", async () => {
          const response = await fetch(`${team}/responses/${p.id}`, { method: "DELETE", headers: { Authorization: `Bearer ${key}` } });
          if (response.ok) location.reload();
          else button.textContent = "Could not remove";
        });
        list.append(el("li", {}, `${p.name} `, button));
      }
      manage.insertBefore(list, manage.lastElementChild);
    }
    const deleteStatus = page.querySelector("[data-cs-delete-status]");
    twoStep(page.querySelector("[data-cs-delete]"), "Click again to delete for good", async () => {
      const response = await fetch(team, { method: "DELETE", headers: { Authorization: `Bearer ${key}` } });
      if (response.ok) {
        forgetSurvey(KIND, id);
        page.replaceChildren(el("p", {}, "The team map and all its answers have been deleted."));
      } else {
        deleteStatus.textContent = "The map could not be deleted. Check you are using the link you were given when you created it.";
      }
    });
  }
}

init();
