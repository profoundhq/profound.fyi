// Instruments search on /tools/instruments/. Without JavaScript the A to Z
// list shows and the search stays hidden. With it, typing fetches the index
// once and shows ranked results in place of the list.
import { indexRecord, parseQuery, search, snippet } from "./search.js";

const panel = document.querySelector("[data-instrument-filter]");
const list = document.querySelector("[data-instrument-list]");

if (panel && list) {
  const input = panel.querySelector("#instrument-search");
  const hasFile = panel.querySelector("#instrument-has-file");
  const count = panel.querySelector("[data-instrument-count]");
  const results = document.querySelector("[data-instrument-results]");
  const total = Number(list.dataset.total);
  const FIELD_NAMES = { authors: "author", background: "background", psychometrics: "psychometrics", references: "references" };

  let index = null;
  let loading = null;

  function load() {
    loading ??= fetch(list.dataset.index)
      .then((response) => {
        if (!response.ok) throw new Error(`search index: ${response.status}`);
        return response.json();
      })
      .then((records) => { index = records.map(indexRecord); })
      .catch(() => {
        count.textContent = "Search is not available right now. Browse the list below instead.";
      });
    return loading;
  }

  function el(tag, attrs = {}, ...children) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
    for (const child of children) if (child != null) node.append(child);
    return node;
  }

  function truncate(text, max) {
    if (!text || text.length <= max) return text;
    const cut = text.slice(0, max);
    return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
  }

  function resultItem({ record, field }, parsed) {
    const meta = [
      record.authors && truncate(record.authors, 90),
      record.items && `${record.items} items`,
      record.kinds.length && record.kinds.join(", "),
    ].filter(Boolean).join(" · ");
    let extract = null;
    if (FIELD_NAMES[field]) {
      const found = snippet(record[field], parsed);
      if (found) {
        extract = el("p", { class: "instrument-snippet" },
          el("span", { class: "instrument-snippet-label" }, `In the ${FIELD_NAMES[field]}: `),
          found.before, el("mark", {}, found.match), found.after);
      }
    }
    return el("li", {},
      el("h3", {}, el("a", { href: `/tools/instruments/${record.slug}/` }, record.title)),
      record.purpose ? el("p", {}, truncate(record.purpose, 220)) : null,
      extract,
      meta ? el("p", { class: "meta" }, meta) : null);
  }

  function showList(show) {
    list.hidden = !show;
    results.hidden = show;
  }

  function filterList() {
    let shown = 0;
    list.querySelectorAll("[data-instrument]").forEach((item) => {
      const match = !hasFile.checked || item.dataset.hasFile === "yes";
      item.hidden = !match;
      if (match) shown += 1;
    });
    list.querySelectorAll("[data-instrument-group]").forEach((group) => {
      group.hidden = !group.querySelector("[data-instrument]:not([hidden])");
    });
    return shown;
  }

  async function apply() {
    const query = input.value;
    const parsed = parseQuery(query);
    const url = new URL(location.href);
    if (query.trim()) url.searchParams.set("q", query.trim());
    else url.searchParams.delete("q");
    history.replaceState(null, "", url);

    if (!parsed.length) {
      const shown = filterList();
      showList(true);
      count.textContent = hasFile.checked ? `${shown} of ${total} instruments have a download` : "";
      return;
    }
    if (!index) {
      count.textContent = "Searching…";
      await load();
      if (!index) return;
      if (input.value !== query) return;
    }
    const found = search(index, query).filter((r) => !hasFile.checked || r.record.kinds.length);
    results.replaceChildren(...found.map((r) => resultItem(r, parsed)));
    showList(false);
    count.textContent = found.length
      ? `${found.length} ${found.length === 1 ? "instrument matches" : "instruments match"}, best first`
      : "No instruments match. Try fewer or broader words.";
  }

  let timer = null;
  input.addEventListener("input", () => {
    clearTimeout(timer);
    timer = setTimeout(apply, 120);
  });
  input.addEventListener("focus", load, { once: true });
  hasFile.addEventListener("change", apply);
  panel.addEventListener("submit", (event) => event.preventDefault());

  panel.hidden = false;
  const query = new URLSearchParams(location.search).get("q");
  if (query) {
    input.value = query;
    apply();
  }
}
