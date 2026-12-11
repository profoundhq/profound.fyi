// The team survey API, independent of Netlify so it can be tested with an
// in-memory store. netlify/functions/team-survey.mjs wires it to Netlify
// Blobs.
//
//   POST   /api/team-surveys                 { name } → { id, key }
//   GET    /api/team-surveys/:id             → { name }
//   POST   /api/team-surveys/:id/responses   { answers } → 201
//   GET    /api/team-surveys/:id/results     Authorization: Bearer <key> → team summary
//   DELETE /api/team-surveys/:id             Authorization: Bearer <key> → 204
//
// A survey has a public id, for answering, and a secret key, for results.
// Only a hash of the key is stored. Each response is its own blob, so
// answers arriving together cannot overwrite each other. Nothing about the
// person answering is stored: no name, address, or time more precise than
// the order of arrival.
import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { MIN_RESPONSES, decodeAnswers, summariseTeam } from "../js/team-foundations/survey.js";

export const MAX_RESPONSES = 500;
const MAX_BODY = 2000;
const ID = /^[A-Za-z0-9_-]{12}$/;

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

function cleanName(name) {
  if (typeof name !== "string") return "";
  return name.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, 80);
}

function keyMatches(req, meta) {
  const header = req.headers.get("authorization") || "";
  const key = header.startsWith("Bearer ") ? header.slice(7).trim() : "";
  if (!key) return false;
  const given = hash(key);
  const stored = Buffer.from(meta.keyHash, "base64");
  return given.length === stored.length && timingSafeEqual(given, stored);
}

async function responseKeys(store, id) {
  const { blobs } = await store.list({ prefix: `${id}/responses/` });
  return blobs.map((b) => b.key);
}

export function createHandler(store) {
  return async function handle(req) {
    const path = new URL(req.url).pathname.replace(/\/+$/, "");
    if (path !== "/api/team-surveys" && !path.startsWith("/api/team-surveys/")) return error(404, "No such survey.");
    const parts = path.split("/").slice(3);
    const [id, sub] = parts;

    if (!id) {
      if (req.method !== "POST") return error(405, "Use POST to create a survey.");
      const body = await readJson(req);
      const name = cleanName(body?.name);
      if (!name) return error(400, "Give the team a name.");
      const newId = token(9);
      const key = token(24);
      await store.setJSON(`${newId}/meta`, {
        name,
        created: new Date().toISOString().slice(0, 10),
        keyHash: hash(key).toString("base64"),
      });
      return json(201, { id: newId, key });
    }

    if (!ID.test(id) || parts.length > 2) return error(404, "No such survey.");
    const meta = await store.get(`${id}/meta`, { type: "json" });
    if (!meta) return error(404, "No such survey. It may have been deleted.");

    if (!sub) {
      if (req.method === "GET") return json(200, { name: meta.name });
      if (req.method === "DELETE") {
        if (!keyMatches(req, meta)) return error(403, "That results link is not valid for this survey.");
        for (const key of await responseKeys(store, id)) await store.delete(key);
        await store.delete(`${id}/meta`);
        return json(204);
      }
      return error(405, "Not allowed.");
    }

    if (sub === "responses") {
      if (req.method !== "POST") return error(405, "Use POST to answer.");
      const body = await readJson(req);
      const answers = decodeAnswers(body?.answers);
      if (!answers) return error(400, "Answer every statement before sending.");
      if ((await responseKeys(store, id)).length >= MAX_RESPONSES) {
        return error(409, "This survey has reached its limit of answers.");
      }
      await store.setJSON(`${id}/responses/${Date.now().toString(36)}-${token(6)}`, { answers: body.answers });
      return json(201, { ok: true });
    }

    if (sub === "results") {
      if (req.method !== "GET") return error(405, "Use GET for results.");
      if (!keyMatches(req, meta)) return error(403, "That results link is not valid for this survey.");
      const responses = [];
      for (const key of await responseKeys(store, id)) {
        const response = await store.get(key, { type: "json" });
        const answers = decodeAnswers(response?.answers);
        if (answers) responses.push(answers);
      }
      const base = { name: meta.name, created: meta.created, count: responses.length, minimum: MIN_RESPONSES };
      if (responses.length < MIN_RESPONSES) return json(200, { ...base, summary: null });
      return json(200, { ...base, summary: summariseTeam(responses) });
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
