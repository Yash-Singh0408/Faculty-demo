const test = require("node:test");
const assert = require("node:assert/strict");
const { randomBytes } = require("node:crypto");
const { once } = require("node:events");
process.env.SESSION_SECRET = randomBytes(32).toString("hex");
const app = require("../src/app");

test("a class note is validated, saved, listed, and associated with a session", async (t) => {
  const server = app.listen(0, "127.0.0.1");
  await once(server, "listening");
  t.after(() => new Promise(resolve => server.close(resolve)));
  const url = "http://127.0.0.1:" + server.address().port + "/notes";
  const post = title => fetch(url, {
    method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ title })
  });
  assert.equal((await post(" ")).status, 400);
  const created = await post("  Review the lecture  ");
  assert.equal(created.status, 201);
  assert.ok(created.headers.get("set-cookie"));
  const note = await created.json();
  assert.deepEqual(note, { id: 1, title: "Review the lecture" });
  assert.deepEqual(await (await fetch(url)).json(), [note]);
});
