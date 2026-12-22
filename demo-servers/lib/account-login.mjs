import { createHash, createHmac, randomBytes, randomUUID, timingSafeEqual } from "node:crypto";

const now = () => Math.floor(Date.now() / 1000);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const HOUR = 3600;

/**
 * The login of a mock outside service, such as a calendar. It stands in for
 * Google or GitHub: Dome registers itself, sends a person here once, and keeps
 * the token it gets back. There are no passwords, so ANYONE can pick ANY account.
 *
 * Everything it hands out is signed rather than stored. `secret` keeps links
 * alive across restarts.
 */
export function createAccountLogin({ base, name, accounts, secret }) {
  const key = createHash("sha256").update(`${name}:${secret ?? randomBytes(32).toString("hex")}`).digest();
  const mac = (body) => createHmac("sha256", key).update(body).digest("base64url");
  const seal = (kind, value, ttl) => {
    const body = Buffer.from(JSON.stringify({ ...value, kind, jti: randomUUID(), exp: now() + ttl })).toString("base64url");
    return `${body}.${mac(body)}`;
  };
  const open = (kind, token) => {
    const [body, given] = String(token ?? "").split(".");
    const a = Buffer.from(given ?? "");
    const b = Buffer.from(mac(body));
    if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
    const value = JSON.parse(Buffer.from(body, "base64url"));
    return value.kind === kind && value.exp > now() ? value : null;
  };
  const used = new Map();
  const bad = (error, status = 400) => ({ status, body: { error } });
  const tokens = (account) => ({ access_token: seal("access", { account }, HOUR), refresh_token: seal("refresh", { account }, 30 * 24 * HOUR), token_type: "Bearer", expires_in: HOUR });

  const metadata = {
    issuer: base,
    authorization_endpoint: `${base}/authorize`,
    token_endpoint: `${base}/token`,
    registration_endpoint: `${base}/register`,
    response_types_supported: ["code"],
    grant_types_supported: ["authorization_code", "refresh_token"],
    code_challenge_methods_supported: ["S256"],
    token_endpoint_auth_methods_supported: ["none"],
    scopes_supported: ["calendar"],
  };

  return {
    metadata,
    /** The account a request's bearer token belongs to, or null. */
    account: (authorization) => open("access", String(authorization ?? "").replace(/^Bearer /i, ""))?.account ?? null,

    handle(path, method, params) {
      if (path === "/register" && method === "POST") {
        const uris = params.redirect_uris;
        if (!Array.isArray(uris) || !uris.length || !uris.every((u) => /^https:\/\//.test(u) || /^http:\/\/localhost[:/]/.test(u))) return bad("invalid_redirect_uri");
        return { status: 201, body: { client_id: seal("client", { uris }, 365 * 24 * HOUR), redirect_uris: uris, token_endpoint_auth_method: "none", grant_types: ["authorization_code", "refresh_token"], response_types: ["code"] } };
      }

      // The email_off comments stop a Cloudflare tunnel from masking the addresses.
      if (path === "/authorize" && method === "GET") {
        const { client_id, redirect_uri, code_challenge, code_challenge_method, state = "", account } = params;
        const client = open("client", client_id);
        // Never redirect to an address that was not registered.
        if (!client?.uris.includes(redirect_uri)) return bad("invalid client_id or redirect_uri");
        if (!code_challenge || code_challenge_method !== "S256") return bad("PKCE with S256 is required");
        const back = new URL(redirect_uri);
        if (state) back.searchParams.set("state", state);
        if (account === "none") {
          back.searchParams.set("error", "access_denied");
          return { status: 302, location: back.href };
        }
        if (!Object.hasOwn(accounts, account ?? "")) {
          const link = (id, text) => `<a href="authorize?${esc(new URLSearchParams({ ...params, account: id }))}">${text}</a>`;
          return {
            status: 200,
            html: `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Sign in to ${esc(name)}</title><style>body{font:16px/1.6 system-ui;max-width:26rem;margin:4rem auto;padding:0 1rem;color:#1d2433}h1{font-size:1.5rem;margin:0}a{display:block;margin:.5rem 0;padding:.75rem 1rem;border:1px solid #d8dce6;border-radius:.75rem;color:inherit;text-decoration:none;font-weight:600}a:hover{background:#f4f6fb}small{display:block;font-weight:400;color:#5b6478}.cancel a{display:inline;border:0;padding:0;font-weight:400;text-decoration:underline}</style><h1>Sign in to ${esc(name)}</h1><p><strong>Dome</strong> wants to see and add events on your calendar. It returns you to ${esc(back.host)}. Which account is yours?</p>${Object.entries(accounts).map(([id, a]) => link(esc(id), `${esc(a.name)}<small><!--email_off-->${esc(id)}<!--/email_off--></small>`)).join("")}<p><small>A practice sign-in. The accounts are invented, and there is no password.</small></p><p class="cancel">${link("none", "Cancel")}</p></html>`,
          };
        }
        back.searchParams.set("code", seal("code", { account, client_id, redirect_uri, code_challenge }, 60));
        return { status: 302, location: back.href };
      }

      if (path === "/token" && method === "POST") {
        if (params.grant_type === "refresh_token") {
          const old = open("refresh", params.refresh_token);
          return old ? { status: 200, body: tokens(old.account) } : bad("invalid_grant");
        }
        if (params.grant_type !== "authorization_code") return bad("unsupported_grant_type");
        const code = open("code", params.code);
        const challenge = createHash("sha256").update(params.code_verifier ?? "").digest("base64url");
        for (const [id, exp] of used) if (exp <= now()) used.delete(id);
        if (!code || used.has(code.jti) || code.client_id !== params.client_id || code.redirect_uri !== params.redirect_uri || code.code_challenge !== challenge) return bad("invalid_grant");
        used.set(code.jti, code.exp);
        return { status: 200, body: tokens(code.account) };
      }
      return bad("not_found", 404);
    },
  };
}
