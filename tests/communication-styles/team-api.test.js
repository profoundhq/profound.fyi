import { test } from "node:test";
import assert from "node:assert/strict";
import { createHandler, memoryStore } from "../../lib/team-survey-api.js";

const BASE = "https://profound.fyi/api/team-surveys";

function setup() {
  const store = memoryStore();
  const handle = createHandler(store);
  const call = async (method, path = "", { body, key } = {}) => {
    const headers = { "Content-Type": "application/json" };
    if (key) headers.Authorization = `Bearer ${key}`;
    const res = await handle(new Request(BASE + path, { method, headers, body: body === undefined ? undefined : JSON.stringify(body) }));
    const text = await res.text();
    return { status: res.status, body: text ? JSON.parse(text) : null };
  };
  return { store, call };
}

const answers = (digit) => String(digit).repeat(18);

async function team(call) {
  return (await call("POST", "", { body: { name: "Platform team", type: "styles" } })).body;
}

test("a styles survey says what kind it is", async () => {
  const { call } = setup();
  const { id } = await team(call);
  assert.deepEqual((await call("GET", `/${id}`)).body, { name: "Platform team", type: "styles" });
});

test("an unknown kind of survey is refused", async () => {
  const { call } = setup();
  assert.equal((await call("POST", "", { body: { name: "X", type: "horoscope" } })).status, 400);
});

test("a styles answer needs all 18 items and a name", async () => {
  const { call } = setup();
  const { id } = await team(call);
  assert.equal((await call("POST", `/${id}/responses`, { body: { answers: answers(1) } })).status, 400);
  assert.equal((await call("POST", `/${id}/responses`, { body: { answers: answers(4), name: "Sam" } })).status, 400);
  assert.equal((await call("POST", `/${id}/responses`, { body: { answers: "123", name: "Sam" } })).status, 400);
  const ok = await call("POST", `/${id}/responses`, { body: { answers: answers(1), name: "  Sam\n" } });
  assert.equal(ok.status, 201);
  assert.ok(ok.body.responseId && ok.body.editKey);
});

test("anyone with the team link sees names and totals, never item-by-item answers", async () => {
  const { call } = setup();
  const { id } = await team(call);
  await call("POST", `/${id}/responses`, { body: { answers: answers(0), name: "Sam" } });
  await call("POST", `/${id}/responses`, { body: { answers: answers(3), name: "Ana" } });
  const map = await call("GET", `/${id}/map`);
  assert.equal(map.status, 200);
  assert.equal(map.body.name, "Platform team");
  assert.deepEqual(map.body.people.map((p) => p.name).sort(), ["Ana", "Sam"]);
  const sam = map.body.people.find((p) => p.name === "Sam");
  assert.deepEqual(sam.totals, { open: 15, guarded: 12, direct: 12, indirect: 15 });
  assert.ok(!JSON.stringify(map.body).includes(answers(0)));
  assert.ok(!JSON.stringify(map.body).includes("editHash"));
});

test("a person can remove their own answers with their edit key, and only theirs", async () => {
  const { call } = setup();
  const { id } = await team(call);
  const sam = (await call("POST", `/${id}/responses`, { body: { answers: answers(0), name: "Sam" } })).body;
  const ana = (await call("POST", `/${id}/responses`, { body: { answers: answers(3), name: "Ana" } })).body;
  assert.equal((await call("DELETE", `/${id}/responses/${sam.responseId}`)).status, 403);
  assert.equal((await call("DELETE", `/${id}/responses/${sam.responseId}`, { key: ana.editKey })).status, 403);
  assert.equal((await call("DELETE", `/${id}/responses/${sam.responseId}`, { key: sam.editKey })).status, 204);
  assert.deepEqual((await call("GET", `/${id}/map`)).body.people.map((p) => p.name), ["Ana"]);
});

test("the survey key can remove anyone's answers, and delete the survey", async () => {
  const { call, store } = setup();
  const { id, key } = await team(call);
  const sam = (await call("POST", `/${id}/responses`, { body: { answers: answers(0), name: "Sam" } })).body;
  assert.equal((await call("DELETE", `/${id}/responses/${sam.responseId}`, { key })).status, 204);
  await call("POST", `/${id}/responses`, { body: { answers: answers(2), name: "Ana" } });
  assert.equal((await call("DELETE", `/${id}`, { key })).status, 204);
  assert.equal(store.size(), 0);
});

test("each kind of survey only serves its own view", async () => {
  const { call } = setup();
  const styles = await team(call);
  const anon = (await call("POST", "", { body: { name: "Anon" } })).body;
  assert.equal((await call("GET", `/${styles.id}/results`, { key: styles.key })).status, 404);
  assert.equal((await call("GET", `/${anon.id}/map`)).status, 404);
});
