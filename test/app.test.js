import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { createApp } from "../src/app.js";

let server;
let baseUrl;

before(async () => {
  const app = createApp();
  await new Promise((resolve) => {
    server = app.listen(0, "127.0.0.1", resolve);
  });
  const { port } = server.address();
  baseUrl = `http://127.0.0.1:${port}`;
});

after(() => {
  server?.close();
});

test("GET /api/health reports ok", async () => {
  const res = await fetch(`${baseUrl}/api/health`);
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.status, "ok");
  assert.equal(typeof body.uptime, "number");
});

test("GET /api/greeting defaults to world", async () => {
  const res = await fetch(`${baseUrl}/api/greeting`);
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.message, "Hello, world!");
  assert.equal(body.name, "world");
});

test("GET /api/greeting uses the provided name", async () => {
  const res = await fetch(`${baseUrl}/api/greeting?name=Ada`);
  const body = await res.json();
  assert.equal(body.message, "Hello, Ada!");
  assert.equal(body.name, "Ada");
});

test("serves the static index page", async () => {
  const res = await fetch(`${baseUrl}/`);
  assert.equal(res.status, 200);
  const html = await res.text();
  assert.match(html, /<title>main/);
});
