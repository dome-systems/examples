import { createServer } from "node:http";
import { timingSafeEqual } from "node:crypto";
import { readFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createAccountLogin } from "./lib/account-login.mjs";
import { handleMcp } from "./lib/mcp.mjs";
import { createIssuer } from "./lib/oidc.mjs";
import { createPeople, isInvalid } from "./lib/people.mjs";
import bakeryDocs from "./servers/bakery-docs.mjs";
import boxOffice from "./servers/box-office.mjs";
import calendar from "./servers/calendar.mjs";
import festival from "./servers/festival.mjs";
import greenhouse from "./servers/greenhouse.mjs";
import hotel from "./servers/hotel.mjs";
import hr from "./servers/hr.mjs";
import libraryDesk from "./servers/library-desk.mjs";
import lore from "./servers/lore.mjs";
import museum from "./servers/museum.mjs";
import pantry from "./servers/pantry.mjs";
import runningClub from "./servers/running-club.mjs";
import snacks from "./servers/snacks.mjs";
import therapyNotes from "./servers/therapy-notes.mjs";
import toolLibrary from "./servers/tool-library.mjs";
import trips from "./servers/trips.mjs";

/** One path per server, such as /therapy-notes/mcp. Sign-in is under /oidc. */
const SERVERS = Object.fromEntries(
  [bakeryDocs, boxOffice, calendar, festival, greenhouse, hotel, hr, libraryDesk, lore, museum, pantry, runningClub, snacks, therapyNotes, toolLibrary, trips].map((s) => [`/${s.name}/mcp`, s]),
);
const MAX_BODY = 64 * 1024;
const MIN_ADMIN_KEY = 12;
/** Wrong admin keys one visitor can try in a minute. */
const MAX_WRONG_KEYS = 5;

/** The admin page. It holds no data: that comes from /admin/users, with the key. */
const asset = (name, type) => ({ type, text: readFileSync(new URL(`./admin/${name}`, import.meta.url), "utf8") });
const PAGE = {
  "/": asset("index.html", "text/html; charset=utf-8"),
  "/admin/admin.css": asset("admin.css", "text/css; charset=utf-8"),
  "/admin/admin.js": asset("admin.js", "text/javascript; charset=utf-8"),
};
const PAGE_POLICY = "default-src 'none'; style-src 'self'; script-src 'self'; connect-src 'self'; img-src data:; base-uri 'none'; form-action 'none'; frame-ancestors 'none'";

async function readBody(req) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > MAX_BODY) return null;
    chunks.push(chunk);
  }
  return Buffer.concat(chunks).toString();
}

function sameToken(given, expected) {
  const a = Buffer.from(given ?? "");
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

/** Slows down guessing. It answers whether a visitor has to wait, and counts a wrong key. */
function guesses() {
  const wrong = new Map();
  const recent = (who) => (wrong.get(who) ?? []).filter((t) => t > Date.now() - 60_000);
  return {
    tooMany: (who) => recent(who).length >= MAX_WRONG_KEYS,
    count(who) {
      if (wrong.size > 1000) for (const key of wrong.keys()) if (!recent(key).length) wrong.delete(key);
      wrong.set(who, [...recent(who), Date.now()]);
    },
  };
}

/** Reads and changes the people who can sign in. Every answer is the whole list. */
function admin(people, method, path, input) {
  const sub = path.startsWith("/admin/users/") ? decodeURIComponent(path.slice("/admin/users/".length)) : undefined;
  if (path === "/admin/users" && method === "POST") people.add(input);
  else if (path === "/admin/reset" && method === "POST") people.reset(input?.sub);
  else if (sub && method === "PUT") people.update(sub, input);
  else if (sub && method === "DELETE") people.remove(sub);
  else if (path !== "/admin/users" || method !== "GET") return { status: 404, body: { error: "not found" } };
  return { status: 200, body: { users: people.list() } };
}

/** `peopleFile` keeps changes to the invented people. Without it they last until the server stops. */
export function createDemoServer(env = process.env, { peopleFile } = {}) {
  const people = createPeople(peopleFile);
  const adminKey = env.DEMO_ADMIN_KEY ?? "";
  const attempts = guesses();
  const publicUrl = env.PUBLIC_URL?.replace(/\/$/, "");
  // Where the tool servers live when something else has the root, such as /api. Sign-in stays at /oidc.
  const under = env.TOOLS_PATH ?? "";
  const issuer = publicUrl
    ? createIssuer({ publicUrl, privateJwk: env.OIDC_PRIVATE_JWK || undefined, redirectUris: (env.OIDC_REDIRECT_URIS ?? "").split(",").filter(Boolean), people })
    : null;
  // An outside service with its own accounts signs people in at /<server>/login.
  const logins = new Map(
    Object.values(SERVERS)
      .filter((s) => s.login && publicUrl)
      .map((s) => [s.name, createAccountLogin({ base: `${publicUrl}${under}/${s.name}/login`, ...s.login, secret: env.OIDC_PRIVATE_JWK || undefined })]),
  );

  return createServer(async (req, res) => {
    const send = ({ status, body, html, location }) => {
      const headers = { "cache-control": "no-store", "x-content-type-options": "nosniff" };
      if (location) headers.location = location;
      if (html) headers["content-type"] = "text/html; charset=utf-8";
      else if (body !== undefined) headers["content-type"] = "application/json";
      res.writeHead(status, headers).end(html ?? (body === undefined ? undefined : JSON.stringify(body)));
    };
    try {
      const url = new URL(req.url, "http://localhost");
      if (under) url.pathname = url.pathname.replace(under, "") || "/";
      if (url.pathname === "/health") return send({ status: 200, body: { ok: true, mcp: Object.keys(SERVERS), oidc: issuer?.issuer ?? null } });

      // The user list also lives under sign-in, for when something else has the root.
      if (url.pathname === "/oidc/admin/") return send({ status: 302, location: "/oidc/admin" });
      if (url.pathname === "/oidc/admin") url.pathname = "/";
      else if (url.pathname.startsWith("/oidc/admin/")) url.pathname = url.pathname.slice("/oidc".length);

      if (PAGE[url.pathname] && req.method === "GET") {
        const { type, text } = PAGE[url.pathname];
        res.writeHead(200, { "content-type": type, "content-security-policy": PAGE_POLICY, "cache-control": "no-store", "x-content-type-options": "nosniff", "referrer-policy": "no-referrer" });
        return res.end(text);
      }
      if (url.pathname.startsWith("/admin/")) {
        if (adminKey.length < MIN_ADMIN_KEY) return send({ status: 503, body: { error: `The admin page is off. To use it, set DEMO_ADMIN_KEY to at least ${MIN_ADMIN_KEY} characters, then restart the server.` } });
        // A header, not a cookie, so another website cannot act for you.
        const visitor = req.headers["x-real-ip"] ?? req.socket?.remoteAddress ?? "";
        if (attempts.tooMany(visitor)) return send({ status: 429, body: { error: "That is too many wrong keys. Wait a minute, then try again." } });
        if (!sameToken(req.headers.authorization, `Bearer ${adminKey}`)) {
          attempts.count(visitor);
          return send({ status: 401, body: { error: "That key is not right." } });
        }
        const raw = await readBody(req);
        if (raw === null) return send({ status: 413, body: { error: "That is too much text." } });
        try {
          const { status, body } = admin(people, req.method, url.pathname, raw ? JSON.parse(raw) : undefined);
          return send({ status, body: { ...body, kept: Boolean(peopleFile) } });
        } catch (err) {
          if (err instanceof SyntaxError || err instanceof URIError) return send({ status: 400, body: { error: "The request could not be read." } });
          if (isInvalid(err)) return send({ status: 400, body: { error: err.message } });
          throw err;
        }
      }

      // Puts back what a demo's tools changed. The calendar's own sign-in does not apply here.
      const restore = url.pathname.endsWith("/reset") && SERVERS[url.pathname.replace(/reset$/, "mcp")]?.reset;
      if (restore) {
        if (req.method !== "POST") return send({ status: 405, body: { error: "use POST" } });
        if (env.DEMO_MCP_TOKEN && !sameToken(req.headers["x-demo-token"], env.DEMO_MCP_TOKEN)) return send({ status: 401, body: { error: "unauthorized" } });
        await restore();
        return send({ status: 200, body: { ok: true } });
      }

      const server = SERVERS[url.pathname];
      if (server) {
        const caller = {};
        if (req.method !== "POST") return send({ status: 405, body: { error: "use POST" } });
        const login = logins.get(server.name);
        if (server.login) {
          caller.account = login?.account(req.headers.authorization);
          if (!caller.account) return send({ status: 401, body: { error: "sign in to this account first" } });
        } else if (env.DEMO_MCP_TOKEN && !sameToken(req.headers["x-demo-token"], env.DEMO_MCP_TOKEN)) return send({ status: 401, body: { error: "unauthorized" } });
        if (server.personFrom) caller.person = issuer?.verify(req.headers[server.personFrom.header] ?? "", server.personFrom.audience);
        const raw = await readBody(req);
        if (raw === null) return send({ status: 413, body: { error: "body too large" } });
        let message;
        try {
          message = JSON.parse(raw);
        } catch {
          return send({ status: 400, body: { jsonrpc: "2.0", id: null, error: { code: -32700, message: "invalid JSON" } } });
        }
        return send(await handleMcp(server, message, caller));
      }

      const [, service, step] = url.pathname.match(/^\/([a-z-]+)\/login(\/[a-z]+)$/) ?? [];
      if (logins.has(service)) {
        const raw = req.method === "POST" ? await readBody(req) : "";
        const asJson = req.headers["content-type"]?.startsWith("application/json");
        let params;
        try {
          params = req.method !== "POST" ? Object.fromEntries(url.searchParams) : asJson ? JSON.parse(raw) : Object.fromEntries(new URLSearchParams(raw ?? ""));
        } catch {
          return send({ status: 400, body: { error: "invalid_request" } });
        }
        return send(logins.get(service).handle(step, req.method, params ?? {}));
      }
      // Where a client looks for a service's login.
      const [, described] = url.pathname.match(/^\/\.well-known\/oauth-authorization-server\/([a-z-]+)\/login$/) ?? [];
      if (logins.has(described)) return send({ status: 200, body: logins.get(described).metadata });
      const [, guarded] = url.pathname.match(/^\/\.well-known\/oauth-protected-resource\/([a-z-]+)\/mcp$/) ?? [];
      if (logins.has(guarded)) return send({ status: 200, body: { resource: `${publicUrl}${under}/${guarded}/mcp`, authorization_servers: [`${publicUrl}${under}/${guarded}/login`] } });
      // The page about sign-in: the user list here, or the page something else serves when it has the root.
      if (url.pathname === "/oidc" || url.pathname === "/oidc/") return send({ status: 302, location: under ? "/oidc" : "/" });
      if (url.pathname.startsWith("/oidc/")) {
        if (!issuer) return send({ status: 503, body: { error: "set PUBLIC_URL to use OIDC" } });
        const raw = req.method === "POST" ? await readBody(req) : "";
        const params = Object.fromEntries(req.method === "POST" ? new URLSearchParams(raw ?? "") : url.searchParams);
        return send(issuer.handle(url.pathname.slice("/oidc".length), req.method, params));
      }
      return send({ status: 404, body: { error: "not found" } });
    } catch (err) {
      console.error(err);
      if (!res.headersSent) send({ status: 500, body: { error: "internal error" } });
    }
  });
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const port = Number(process.env.PORT || 4000);
  const peopleFile = fileURLToPath(new URL("./.data/people.json", import.meta.url));
  createDemoServer(process.env, { peopleFile }).listen(port, () => {
    console.log(`Demo servers on http://localhost:${port}`);
    console.log(`  USERS http://localhost:${port}${process.env.DEMO_ADMIN_KEY ? "" : " (set DEMO_ADMIN_KEY to use it)"}`);
    for (const path of Object.keys(SERVERS)) console.log(`  MCP   ${path}`);
    console.log(process.env.PUBLIC_URL ? `  OIDC  ${process.env.PUBLIC_URL}/oidc` : "  OIDC  off (set PUBLIC_URL)");
    if (!process.env.DEMO_MCP_TOKEN) console.log("  DEMO_MCP_TOKEN is not set: the MCP servers accept any caller.");
  });
}
