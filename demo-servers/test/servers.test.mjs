import assert from "node:assert/strict";
import { createHash, createPublicKey, randomBytes, verify } from "node:crypto";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, before, test } from "node:test";
import { createPeople } from "../lib/people.mjs";
import { createDemoServer } from "../server.mjs";

const ADMIN = "an-admin-key-for-tests";
let server, base;
before(async () => {
  server = createDemoServer({ PUBLIC_URL: "https://demo.test", DEMO_MCP_TOKEN: "secret", DEMO_ADMIN_KEY: ADMIN });
  await new Promise((r) => server.listen(0, r));
  base = `http://localhost:${server.address().port}`;
});
after(() => server.close());

const rpc = (path, method, params, token = "secret") =>
  fetch(base + path, { method: "POST", headers: { "x-demo-token": token }, body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }) });

test("each MCP server lists its tools and refuses a bad token", async () => {
  const { mcp } = await (await fetch(`${base}/health`)).json();
  assert.equal(mcp.length, 16);
  // The calendar takes each person's own token instead. It has a test below.
  for (const path of mcp.filter((p) => p !== "/calendar/mcp")) {
    const { result } = await (await rpc(path, "tools/list")).json();
    assert.ok(result.tools.length > 0 && result.tools.every((t) => t.description && t.inputSchema.type === "object"), path);
    assert.equal((await rpc(path, "tools/list", {}, "wrong")).status, 401);
  }
});

test("records are returned whole, so a guard has something to remove", async () => {
  const { result } = await (await rpc("/therapy-notes/mcp", "tools/call", { name: "get_session_notes", arguments: { session_id: "S-101" } })).json();
  assert.equal(result.structuredContent.patient.full_name, "Rowan Ellery");
});

test("the HR tools keep the names the get started tutorials' rules use", async () => {
  const { result } = await (await rpc("/hr/mcp", "tools/list")).json();
  for (const name of ["hr/list_employees", "hr/get_employee", "finance/get_salary", "sales/get_customer"]) assert.ok(result.tools.some((t) => t.name === name), name);
  const called = await (await rpc("/hr/mcp", "tools/call", { name: "hr/get_employee", arguments: { employee_id: "E001" } })).json();
  assert.equal(JSON.parse(called.result.content[0].text).email, "alice.johnson@example.com");
});

test("sign-in returns a verifiable token, once", async () => {
  const verifier = randomBytes(32).toString("base64url");
  const redirect_uri = "http://localhost:3000/callback";
  const query = { client_id: "app", redirect_uri, response_type: "code", state: "s", code_challenge_method: "S256", code_challenge: createHash("sha256").update(verifier).digest("base64url") };
  const go = (q) => fetch(`${base}/oidc/authorize?${new URLSearchParams(q)}`, { redirect: "manual" });

  assert.match(await (await go(query)).text(), /Ben Okafor/);
  assert.equal((await go({ ...query, redirect_uri: "https://evil.test/cb", person: "demo-ben" })).status, 400);

  const to = new URL((await go({ ...query, person: "demo-ben" })).headers.get("location"));
  assert.equal(to.searchParams.get("state"), "s");
  const exchange = (code_verifier) =>
    fetch(`${base}/oidc/token`, { method: "POST", body: new URLSearchParams({ grant_type: "authorization_code", code: to.searchParams.get("code"), client_id: "app", redirect_uri, code_verifier }) });
  assert.equal((await exchange("wrong")).status, 400);
  const { id_token } = await (await exchange(verifier)).json();
  assert.equal((await exchange(verifier)).status, 400, "a code works once");

  const { keys } = await (await fetch(`${base}/oidc/jwks`)).json();
  const [h, p, s] = id_token.split(".");
  assert.ok(verify("sha256", Buffer.from(`${h}.${p}`), createPublicKey({ key: keys[0], format: "jwk" }), Buffer.from(s, "base64url")));
  const claims = JSON.parse(Buffer.from(p, "base64url"));
  assert.deepEqual([claims.iss, claims.aud, claims.sub, claims.roles], ["https://demo.test/oidc", "app", "demo-ben", ["pro"]]);
});

test("the greenhouse remembers water", async () => {
  const call = async (name, args = {}) => (await (await rpc("/greenhouse/mcp", "tools/call", { name, arguments: args })).json()).result.structuredContent;
  assert.equal((await call("water_bed", { bed: "tomatoes", litres: 2 })).moisture, 63);
  assert.equal((await call("read_beds")).beds[0].needs_litres, 0);
  assert.equal((await call("read_beds")).beds[2].needs_litres, 5);
});

test("each demo signs in only its own people", async () => {
  const page = async (client_id) => (await fetch(`${base}/oidc/authorize?${new URLSearchParams({ client_id, redirect_uri: "http://localhost:3000/callback", code_challenge: "x", code_challenge_method: "S256" })}`)).text();
  assert.match(await page("running-coach"), /Mina Kessler/);
  assert.match(await page("chess"), /Alex Rivera[\s\S]*Sam Doyle/);
  assert.match(await page("hr-desk"), /Eva Martinez[\s\S]*Alice Johnson[\s\S]*Carol Williams/);
  assert.doesNotMatch(await page("running-coach"), /Nadia|Ben Okafor/);
});

/** Each key is its own visitor, because wrong ones have to wait. */
const admin = async (method, path, body, key = ADMIN) => {
  const res = await fetch(base + path, { method, headers: { authorization: `Bearer ${key}`, "x-real-ip": key }, body: body && JSON.stringify(body) });
  return { status: res.status, ...(await res.json()) };
};
/** Signs in the way an app does, and returns what its token says. */
async function signIn(client_id, person) {
  const code_verifier = randomBytes(32).toString("base64url");
  const redirect_uri = "http://localhost:3000/callback";
  const query = { client_id, redirect_uri, person, code_challenge_method: "S256", code_challenge: createHash("sha256").update(code_verifier).digest("base64url") };
  const to = (await fetch(`${base}/oidc/authorize?${new URLSearchParams(query)}`, { redirect: "manual" })).headers.get("location");
  if (!to) return null;
  const res = await fetch(`${base}/oidc/token`, { method: "POST", body: new URLSearchParams({ grant_type: "authorization_code", code: new URL(to).searchParams.get("code"), client_id, redirect_uri, code_verifier }) });
  return JSON.parse(Buffer.from((await res.json()).id_token.split(".")[1], "base64url"));
}

test("users need the admin key, and the page itself holds none", async () => {
  for (const [method, path] of [["GET", "/admin/users"], ["POST", "/admin/users"], ["PUT", "/admin/users/sw-mina"], ["DELETE", "/admin/users/sw-mina"], ["POST", "/admin/reset"]]) {
    const res = await admin(method, path, method === "GET" ? undefined : {}, "wrong");
    assert.equal(res.status, 401);
    assert.equal(res.users, undefined);
  }
  assert.doesNotMatch(await (await fetch(base)).text(), /Mina|Nadia/);
  assert.equal((await fetch(`${base}/oidc`, { redirect: "manual" })).headers.get("location"), "/");

  const off = createDemoServer({ DEMO_ADMIN_KEY: "short" });
  await new Promise((r) => off.listen(0, r));
  assert.equal((await fetch(`http://localhost:${off.address().port}/admin/users`, { headers: { authorization: "Bearer short" } })).status, 503);
  off.close();
});

test("the user list works under sign-in, and guessing gets slower", async () => {
  const s = createDemoServer({ PUBLIC_URL: "https://demo.test", TOOLS_PATH: "/api", DEMO_ADMIN_KEY: ADMIN });
  await new Promise((r) => s.listen(0, r));
  const at = `http://localhost:${s.address().port}`;
  const list = (key, ip) => fetch(`${at}/oidc/admin/users`, { headers: { authorization: `Bearer ${key}`, "x-real-ip": ip } });
  try {
    assert.match(await (await fetch(`${at}/oidc/admin`)).text(), /Admin key/);
    for (const [file, type] of [["admin.css", "text/css"], ["admin.js", "text/javascript"]]) assert.match((await fetch(`${at}/oidc/admin/${file}`)).headers.get("content-type"), new RegExp(type));
    assert.equal((await fetch(`${at}/oidc/admin/`, { redirect: "manual" })).headers.get("location"), "/oidc/admin");
    const { users, kept } = await (await list(ADMIN, "1.1.1.1")).json();
    assert.ok(users.length > 10 && kept === false);
    for (let i = 0; i < 5; i++) assert.equal((await list("wrong", "2.2.2.2")).status, 401);
    assert.equal((await list(ADMIN, "2.2.2.2")).status, 429, "even the right key waits");
    assert.equal((await list(ADMIN, "1.1.1.1")).status, 200, "nobody else waits");
  } finally {
    s.close();
  }
});

test("an edit reaches the next token, and a reset takes it back", async () => {
  const mina = (await admin("GET", "/admin/users")).users.find((u) => u.sub === "sw-mina");
  const { users } = await admin("PUT", "/admin/users/sw-mina", { ...mina, groups: ["coaches"], attributes: { tier: "gold", level: 3 } });
  assert.equal(users.find((u) => u.sub === "sw-mina").changed, true);
  const claims = await signIn("running-coach", "sw-mina");
  assert.deepEqual([claims.groups, claims.tier, claims.level, claims.apps, claims.aud], [["coaches"], "gold", 3, undefined, "running-coach"]);

  await admin("POST", "/admin/users", { sub: "tess", name: "Tess", email: "tess@example.com", apps: ["running-coach", "my-app"] });
  assert.equal((await signIn("my-app", "tess")).sub, "tess");
  assert.equal(await signIn("library-desk", "tess"), null, "only the apps they are in");

  const after = (await admin("POST", "/admin/reset", {})).users;
  assert.deepEqual(after.find((u) => u.sub === "sw-mina"), mina);
  assert.ok(after.some((u) => u.sub === "tess"), "a reset keeps the people you added");
  assert.equal((await admin("DELETE", "/admin/users/sw-mina")).status, 400, "demo people are reset, not deleted");
  assert.equal((await admin("DELETE", "/admin/users/tess")).status, 200);
  assert.equal(await signIn("running-coach", "tess"), null);
});

test("an attribute cannot replace what the provider signs", async () => {
  const add = (extra) => admin("POST", "/admin/users", { sub: "x", name: "X", email: "x@example.com", ...extra });
  for (const attributes of [{ aud: "other" }, { sub: "kc-nadia" }, { exp: 9e9 }, { "bad name": 1 }, { deep: { a: 1 } }]) assert.equal((await add({ attributes })).status, 400);
  assert.equal((await add({ sub: "sw-mina" })).status, 400, "an ID is used once");
  assert.equal((await add({ email: "nope" })).status, 400);
});

test("changes survive a restart", () => {
  const dir = mkdtempSync(join(tmpdir(), "people-"));
  const file = join(dir, "data", "people.json");
  createPeople(file).add({ sub: "tess", name: "Tess", email: "tess@example.com" });
  assert.equal(createPeople(file).get("tess").name, "Tess");
  assert.equal(JSON.parse(readFileSync(file)).length, 1, "only changes are stored");
  rmSync(dir, { recursive: true });
});

test("the calendar opens only the account that signed in", async () => {
  const login = `${base}/calendar/login`;
  const redirect_uris = ["https://dome.test/oauth/callback"];
  const { client_id } = await (await fetch(`${login}/register`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ redirect_uris }) })).json();
  const code_verifier = randomBytes(32).toString("base64url");
  const query = { client_id, redirect_uri: redirect_uris[0], code_challenge_method: "S256", code_challenge: createHash("sha256").update(code_verifier).digest("base64url") };
  const go = (q) => fetch(`${login}/authorize?${new URLSearchParams(q)}`, { redirect: "manual" });
  assert.match(await (await go(query)).text(), /Nell Abara/);
  assert.equal((await go({ ...query, redirect_uri: "https://evil.test/cb", account: "nell@sundial.example" })).status, 400);

  const code = new URL((await go({ ...query, account: "nell@sundial.example" })).headers.get("location")).searchParams.get("code");
  const exchange = (body) => fetch(`${login}/token`, { method: "POST", body: new URLSearchParams(body) });
  const grant = { grant_type: "authorization_code", code, client_id, redirect_uri: redirect_uris[0], code_verifier };
  const { access_token, refresh_token } = await (await exchange(grant)).json();
  assert.equal((await exchange(grant)).status, 400, "a code works once");
  assert.ok((await (await exchange({ grant_type: "refresh_token", refresh_token })).json()).access_token);

  const list = (authorization) => fetch(`${base}/calendar/mcp`, { method: "POST", headers: { authorization }, body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/call", params: { name: "list_events" } }) });
  assert.equal((await (await list(`Bearer ${access_token}`)).json()).result.structuredContent.calendar, "nell@sundial.example");
  assert.equal((await list(`Bearer ${refresh_token}`)).status, 401);
  assert.equal((await list("Bearer nope")).status, 401);
});

test("personal files need the person's own token, for this app", async () => {
  const token = async (client_id, person) => {
    const code_verifier = randomBytes(32).toString("base64url");
    const redirect_uri = "http://localhost:3000/callback";
    const to = (await fetch(`${base}/oidc/authorize?${new URLSearchParams({ client_id, redirect_uri, person, code_challenge_method: "S256", code_challenge: createHash("sha256").update(code_verifier).digest("base64url") })}`, { redirect: "manual" })).headers.get("location");
    return (await (await fetch(`${base}/oidc/token`, { method: "POST", body: new URLSearchParams({ grant_type: "authorization_code", code: new URL(to).searchParams.get("code"), client_id, redirect_uri, code_verifier }) })).json()).id_token;
  };
  const files = async (person) => (await (await fetch(`${base}/bakery-docs/mcp`, { method: "POST", headers: { "x-demo-token": "secret", "x-person": person }, body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/call", params: { name: "search_my_files", arguments: { query: "time off" } } }) })).json()).result;
  assert.equal((await files(await token("bakery-helper", "cc-bo"))).structuredContent.files_of, "cc-bo");
  for (const wrong of ["", "cc-bo", await token("running-coach", "sw-mina")]) assert.equal((await files(wrong)).isError, true);
});

test("the tool servers can live under a path, with sign-in beside them", async () => {
  const s = createDemoServer({ PUBLIC_URL: "https://demo.test", TOOLS_PATH: "/api" });
  await new Promise((r) => s.listen(0, r));
  const at = `http://localhost:${s.address().port}`;
  const get = async (path) => (await fetch(at + path)).json();
  try {
    const res = await fetch(`${at}/api/hotel/mcp`, { method: "POST", body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list" }) });
    assert.equal((await res.json()).result.tools.length, 3);
    assert.equal((await get("/oidc/.well-known/openid-configuration")).issuer, "https://demo.test/oidc");
    // The user list is not at the root here, so /oidc/ goes to the page about sign-in.
    assert.equal((await fetch(`${at}/oidc/`, { redirect: "manual" })).headers.get("location"), "/oidc");
    const { resource, authorization_servers: [login] } = await get("/.well-known/oauth-protected-resource/api/calendar/mcp");
    assert.deepEqual([resource, login], ["https://demo.test/api/calendar/mcp", "https://demo.test/api/calendar/login"]);
    assert.equal((await get("/.well-known/oauth-authorization-server/api/calendar/login")).issuer, login);
  } finally {
    s.close();
  }
});

test("a reset puts the greenhouse back, and needs the token", async () => {
  const call = async (name, args = {}) => (await (await rpc("/greenhouse/mcp", "tools/call", { name, arguments: args })).json()).result.structuredContent;
  const reset = (token) => fetch(`${base}/greenhouse/reset`, { method: "POST", headers: { "x-demo-token": token } });
  assert.equal((await reset("secret")).status, 200);
  const before = await call("read_beds");
  await call("water_bed", { bed: "orchid", litres: 5 });
  await call("write_journal", { entry: "Watered the Duchess." });
  assert.notDeepEqual(await call("read_beds"), before);
  assert.equal((await reset("wrong")).status, 401);
  assert.equal((await reset("secret")).status, 200);
  assert.deepEqual(await call("read_beds"), before);
  assert.equal((await call("read_journal")).journal.length, 1);
  assert.equal((await fetch(`${base}/museum/reset`, { method: "POST", headers: { "x-demo-token": "secret" } })).status, 404, "nothing to reset");
});
