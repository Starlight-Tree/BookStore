import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import worker from "../src/index.js";

const realFetch = globalThis.fetch;
afterEach(() => {
  globalThis.fetch = realFetch;
});

function capture() {
  const seen = {};
  globalThis.fetch = async (target, init) => {
    seen.target = String(target);
    seen.init = init;
    return new Response("ok", { status: 200 });
  };
  return seen;
}

test("パスとクエリを Cloud Run へ転送し、公開側のホスト名を渡す", async () => {
  const seen = capture();
  const res = await worker.fetch(
    new Request("https://bookstore.starlight-tree.workers.dev/book?page=2&sort=new", {
      headers: { Cookie: "a=1" },
    }),
  );
  assert.equal(res.status, 200);
  assert.equal(seen.target, "https://bookstore-mdvhutkdtq-an.a.run.app/book?page=2&sort=new");
  assert.equal(seen.init.headers.get("X-Forwarded-Host"), "bookstore.starlight-tree.workers.dev");
  assert.equal(seen.init.headers.get("Cookie"), "a=1");
  assert.equal(seen.init.method, "GET");
  assert.equal(seen.init.redirect, "manual");
});

test("クライアントが付けた X-Forwarded-Host は、公開側のホスト名で上書きする", async () => {
  const seen = capture();
  await worker.fetch(
    new Request("https://bookstore.starlight-tree.workers.dev/", {
      headers: { "X-Forwarded-Host": "evil.example" },
    }),
  );
  assert.equal(seen.init.headers.get("X-Forwarded-Host"), "bookstore.starlight-tree.workers.dev");
});

test("POST は本文と方法をそのまま渡す", async () => {
  const seen = capture();
  await worker.fetch(
    new Request("https://bookstore.starlight-tree.workers.dev/login", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: "email=a%40example.com",
    }),
  );
  assert.equal(seen.init.method, "POST");
  assert.equal(await new Response(seen.init.body).text(), "email=a%40example.com");
});
