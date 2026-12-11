import { test } from "node:test";
import assert from "node:assert/strict";
import { MAX_RESPONSES, createHandler, memoryStore } from "../../lib/team-survey-api.js";
import { QUESTIONS } from "../../js/team-foundations/survey.js";

const BASE = "https://profound.fyi/api/team-surveys";

function setup() {
  const store = memoryStore();
  const handle = createHandler(store);
  const call = async (method, path = "", { body, key } = {}) => {
    const headers = { "Content-Type": "application/json" };
    if (key) headers.Authorization = `Bearer ${key}`;
    const res = await handle(new Request(BASE + path, { method, headers, body: body === undefined ? undefined : JSON.stringify(body) }));
    const text = await res.text();
    return { status: res.status, body: text ? JSON.parse(text) : null, headers: res.headers };
  };
  return { store, call };
}

const answers = (digit) => String(digit).repeat(QUESTIONS.length);

async function created(call, name = "Platform team") {
  const { body } = await call("POST", "", { body: { name } });
  return body;
}

test("creating a survey returns a public id and a secret key", async () => {
  const { call } = setup();
  const res = await call("POST", "", { body: { name: "  Platform\nteam  " } });
  assert.equal(res.status, 201);
  assert.match(res.body.id, /^[A-Za-z0-9_-]{12}$/);
  assert.ok(res.body.key.length >= 32);
  assert.equal(res.headers.get("cache-control"), "no-store");
  assert.deepEqual((await call("GET", `/${res.body.id}`)).body, { name: "Platform team", type: "foundations" });
});

test("the secret key is stored only as a hash", async () => {
  const { store, call } = setup();
  const { id, key } = await created(call);
  const meta = await store.get(`${id}/meta`);
  assert.ok(!JSON.stringify(meta).includes(key));
});

test("a survey needs a name", async () => {
  const { call } = setup();
  assert.equal((await call("POST", "", { body: { name: "   " } })).status, 400);
  assert.equal((await call("POST", "", { body: {} })).status, 400);
});

test("an unknown or malformed id is not found", async () => {
  const { call } = setup();
  assert.equal((await call("GET", "/abcdefghijkl")).status, 404);
  assert.equal((await call("GET", "/../../etc")).status, 404);
  assert.equal((await call("POST", "/short/responses", { body: { answers: answers(3) } })).status, 404);
});

test("a response must answer every statement from 1 to 5", async () => {
  const { call } = setup();
  const { id } = await created(call);
  assert.equal((await call("POST", `/${id}/responses`, { body: { answers: "123" } })).status, 400);
  assert.equal((await call("POST", `/${id}/responses`, { body: { answers: answers(6) } })).status, 400);
  assert.equal((await call("POST", `/${id}/responses`, { body: { answers: answers(4) } })).status, 201);
});

test("results need the key", async () => {
  const { call } = setup();
  const { id } = await created(call);
  assert.equal((await call("GET", `/${id}/results`)).status, 403);
  assert.equal((await call("GET", `/${id}/results`, { key: "wrong" })).status, 403);
  const other = await created(call, "Other team");
  assert.equal((await call("GET", `/${id}/results`, { key: other.key })).status, 403);
});

test("results stay hidden until enough people have answered", async () => {
  const { call } = setup();
  const { id, key } = await created(call);
  await call("POST", `/${id}/responses`, { body: { answers: answers(2) } });
  await call("POST", `/${id}/responses`, { body: { answers: answers(4) } });
  const early = await call("GET", `/${id}/results`, { key });
  assert.equal(early.body.count, 2);
  assert.equal(early.body.summary, null);

  await call("POST", `/${id}/responses`, { body: { answers: answers(3) } });
  const ready = await call("GET", `/${id}/results`, { key });
  assert.equal(ready.body.count, 3);
  assert.equal(ready.body.name, "Platform team");
  assert.equal(ready.body.summary.foundations.safety.score, 3);
  assert.equal(ready.body.summary.foundations.safety.low, 2);
  assert.ok(!JSON.stringify(ready.body).includes(answers(2)), "no one's raw answers are returned");
});

test("each response is stored separately, so none overwrite each other", async () => {
  const { store, call } = setup();
  const { id } = await created(call);
  await Promise.all([1, 2, 3, 4, 5].map((d) => call("POST", `/${id}/responses`, { body: { answers: answers(d) } })));
  const { blobs } = await store.list({ prefix: `${id}/responses/` });
  assert.equal(blobs.length, 5);
});

test("a survey stops taking answers at its limit", async () => {
  const { store, call } = setup();
  const { id } = await created(call);
  for (let i = 0; i < MAX_RESPONSES; i++) await store.setJSON(`${id}/responses/${i}`, { answers: answers(3) });
  assert.equal((await call("POST", `/${id}/responses`, { body: { answers: answers(3) } })).status, 409);
});

test("deleting a survey with its key removes everything", async () => {
  const { store, call } = setup();
  const { id, key } = await created(call);
  const other = await created(call, "Keep me");
  await call("POST", `/${id}/responses`, { body: { answers: answers(3) } });
  assert.equal((await call("DELETE", `/${id}`)).status, 403);
  assert.equal((await call("DELETE", `/${id}`, { key })).status, 204);
  assert.equal((await call("GET", `/${id}`)).status, 404);
  assert.equal(store.size(), 1);
  assert.equal((await call("GET", `/${other.id}`)).status, 200);
});

test("oversized or broken bodies are refused", async () => {
  const { call, store } = setup();
  assert.equal((await call("POST", "", { body: { name: "x".repeat(5000) } })).status, 400);
  const res = await createHandler(store)(new Request(BASE, { method: "POST", body: "{not json" }));
  assert.equal(res.status, 400);
});
