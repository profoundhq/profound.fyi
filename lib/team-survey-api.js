// The team survey API, independent of Netlify so it can be tested with an
// in-memory store. netlify/functions/team-survey.mjs wires it to Netlify
// Blobs. It serves two kinds of survey:
//
// - "foundations" (the team foundations survey): anonymous. Only the person
//   with the results key sees anything, and only averages once enough people
//   have answered
// - "styles" (communication styles): named. Each person gives the name they
//   want shown, and anyone with the team link sees the team map
//
//   POST   /api/team-surveys                      { name, type } → { id, key }
//   GET    /api/team-surveys/:id                  → { name, type }
//   DELETE /api/team-surveys/:id                  Bearer <key> → 204
//   POST   /api/team-surveys/:id/responses        { answers, name? } → { responseId, editKey }
//   DELETE /api/team-surveys/:id/responses/:rid   Bearer <editKey or key> → 204
//   GET    /api/team-surveys/:id/results          Bearer <key> → team summary (foundations)
//   GET    /api/team-surveys/:id/map              → everyone's scores and names (styles)
//
// A survey has a public id and a secret key. Each response has its own secret
// edit key, so a person can remove their own answers. Only hashes of keys are
// stored. Each response is its own blob, so answers arriving together cannot
// overwrite each other. Nothing else about the person answering is stored.
import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import * as foundations from "../js/team-foundations/survey.js";
import * as styles from "../js/communication-styles/scoring.js";

export const MAX_RESPONSES = 500;
const MAX_BODY = 2000;
const ID = /^[A-Za-z0-9_-]{12}$/;
const RESPONSE_ID = /^[a-z0-9]{1,12}-[A-Za-z0-9_-]{8}$/;

const token = (bytes) => randomBytes(bytes).toString("base64url");
const hash = (key) => createHash("sha256").update(key).digest();

function json(status, body) {
  return new Response(body === undefined ? null : JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}

const error = (status, message) => json(status, { error: message });

async function readJson(req) {
  const text = await req.text();
  if (text.length > MAX_BODY) return null;
  try {
    const body = JSON.parse(text);
    return body && typeof body === "object" ? body : null;
  } catch {
    return null;
  }
}

function cleanName(name, max) {
  if (typeof name !== "string") return "";
  return name.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, max);
}

function bearer(req) {
  const header = req.headers.get("authorization") || "";
  return header.startsWith("Bearer ") ? header.slice(7).trim() : "";
}

function matches(key, storedHash) {
  if (!key || !storedHash) return false;
  const given = hash(key);
  const stored = Buffer.from(storedHash, "base64");
  return given.length === stored.length && timingSafeEqual(given, stored);
}

async function responseKeys(store, id) {
  const { blobs } = await store.list({ prefix: `${id}/responses/` });
  return blobs.map((b) => b.key);
}

async function responses(store, id) {
  const list = [];
  for (const key of await responseKeys(store, id)) {
    const response = await store.get(key, { type: "json" });
    if (response) list.push({ id: key.split("/").pop(), ...response });
  }
  return list;
}

// What each kind of survey accepts as an answer.
const TYPES = {
  foundations: {
    accept(body) {
      return foundations.decodeAnswers(body?.answers) ? { answers: body.answers } : null;
    },
    invalid: "Answer every statement before sending.",
  },
  styles: {
    accept(body) {
      const name = cleanName(body?.name, 40);
      return styles.decodeAnswers(body?.answers) && name ? { answers: body.answers, name } : null;
    },
    invalid: "Answer every item and give the name your team will see.",
  },
};

export function createHandler(store) {
  return async function handle(req) {
    const path = new URL(req.url).pathname.replace(/\/+$/, "");
    if (path !== "/api/team-surveys" && !path.startsWith("/api/team-surveys/")) return error(404, "No such survey.");
    const parts = path.split("/").slice(3);
    const [id, sub, rid] = parts;

    if (!id) {
      if (req.method !== "POST") return error(405, "Use POST to create a survey.");
      const body = await readJson(req);
      const name = cleanName(body?.name, 80);
      if (!name) return error(400, "Give the team a name.");
      const type = body?.type ?? "foundations";
      if (!TYPES[type]) return error(400, "Unknown kind of survey.");
      const newId = token(9);
      const key = token(24);
      await store.setJSON(`${newId}/meta`, {
        name,
        type,
        created: new Date().toISOString().slice(0, 10),
        keyHash: hash(key).toString("base64"),
      });
      return json(201, { id: newId, key });
    }

    if (!ID.test(id) || parts.length > 3) return error(404, "No such survey.");
    const meta = await store.get(`${id}/meta`, { type: "json" });
    if (!meta) return error(404, "No such survey. It may have been deleted.");
    const type = meta.type ?? "foundations";

    if (!sub) {
      if (req.method === "GET") return json(200, { name: meta.name, type });
      if (req.method === "DELETE") {
        if (!matches(bearer(req), meta.keyHash)) return error(403, "That link is not valid for deleting this survey.");
        for (const key of await responseKeys(store, id)) await store.delete(key);
        await store.delete(`${id}/meta`);
        return json(204);
      }
      return error(405, "Not allowed.");
    }

    if (sub === "responses" && rid) {
      if (req.method !== "DELETE") return error(405, "Not allowed.");
      if (!RESPONSE_ID.test(rid)) return error(404, "No such answer.");
      const response = await store.get(`${id}/responses/${rid}`, { type: "json" });
      if (!response) return error(404, "No such answer. It may already have been removed.");
      const key = bearer(req);
      if (!matches(key, response.editHash) && !matches(key, meta.keyHash)) return error(403, "You can only remove your own answers.");
      await store.delete(`${id}/responses/${rid}`);
      return json(204);
    }

    if (sub === "responses") {
      if (req.method !== "POST") return error(405, "Use POST to answer.");
      const accepted = TYPES[type].accept(await readJson(req));
      if (!accepted) return error(400, TYPES[type].invalid);
      if ((await responseKeys(store, id)).length >= MAX_RESPONSES) {
        return error(409, "This survey has reached its limit of answers.");
      }
      const responseId = `${Date.now().toString(36)}-${token(6)}`;
      const editKey = token(18);
      await store.setJSON(`${id}/responses/${responseId}`, { ...accepted, editHash: hash(editKey).toString("base64") });
      return json(201, { responseId, editKey });
    }

    if (sub === "results" && type === "foundations") {
      if (req.method !== "GET") return error(405, "Use GET for results.");
      if (!matches(bearer(req), meta.keyHash)) return error(403, "That results link is not valid for this survey.");
      const answers = (await responses(store, id)).map((r) => foundations.decodeAnswers(r.answers)).filter(Boolean);
      const base = { name: meta.name, created: meta.created, count: answers.length, minimum: foundations.MIN_RESPONSES };
      if (answers.length < foundations.MIN_RESPONSES) return json(200, { ...base, summary: null });
      return json(200, { ...base, summary: foundations.summariseTeam(answers) });
    }

    if (sub === "map" && type === "styles") {
      if (req.method !== "GET") return error(405, "Use GET for the map.");
      // Totals and names only, never the item-by-item answers.
      const people = (await responses(store, id))
        .map((r) => {
          const answers = styles.decodeAnswers(r.answers);
          return answers ? { id: r.id, name: r.name, totals: styles.scoreInventory(answers) } : null;
        })
        .filter(Boolean);
      return json(200, { name: meta.name, people });
    }

    return error(404, "No such survey.");
  };
}

// A store with the same methods as a Netlify Blobs store, kept in memory, for
// tests and local previews.
export function memoryStore() {
  const blobs = new Map();
  return {
    async get(key) {
      return blobs.has(key) ? JSON.parse(blobs.get(key)) : null;
    },
    async setJSON(key, value) {
      blobs.set(key, JSON.stringify(value));
    },
    async list({ prefix = "" } = {}) {
      return { blobs: [...blobs.keys()].filter((k) => k.startsWith(prefix)).sort().map((key) => ({ key })) };
    },
    async delete(key) {
      blobs.delete(key);
    },
    size: () => blobs.size,
  };
}
