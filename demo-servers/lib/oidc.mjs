import { createHash, createPrivateKey, createPublicKey, generateKeyPairSync, randomUUID, sign, verify } from "node:crypto";

const b64 = (v) => Buffer.from(typeof v === "string" ? v : JSON.stringify(v)).toString("base64url");
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const now = () => Math.floor(Date.now() / 1000);

/**
 * A mock OpenID Connect issuer: authorization code flow with PKCE, and a person
 * picker in place of a password. ANYONE can sign in as ANY of these people, so
 * trust it only from a throwaway Dome workspace that holds synthetic data.
 */
export function createIssuer({ publicUrl, privateJwk, redirectUris = [], people }) {
  const issuer = `${publicUrl}/oidc`;
  const key = privateJwk
    ? createPrivateKey({ key: JSON.parse(privateJwk), format: "jwk" })
    : generateKeyPairSync("rsa", { modulusLength: 2048 }).privateKey;
  const publicKey = createPublicKey(key);
  const { kty, n, e } = publicKey.export({ format: "jwk" });
  const kid = createHash("sha256").update(n).digest("base64url").slice(0, 16);
  const used = new Map();

  const mint = (claims, typ = "JWT") => {
    const body = `${b64({ alg: "RS256", typ, kid })}.${b64(claims)}`;
    return `${body}.${sign("sha256", Buffer.from(body), key).toString("base64url")}`;
  };
  const read = (token, typ) => {
    const [h, p, s] = String(token).split(".");
    if (!s || !verify("sha256", Buffer.from(`${h}.${p}`), publicKey, Buffer.from(s, "base64url"))) return null;
    const claims = JSON.parse(Buffer.from(p, "base64url"));
    return JSON.parse(Buffer.from(h, "base64url")).typ === typ && claims.exp > now() ? claims : null;
  };
  const allowedRedirect = (uri) => {
    if (redirectUris.includes(uri)) return true;
    try {
      const u = new URL(uri);
      return u.protocol === "http:" && ["localhost", "127.0.0.1"].includes(u.hostname);
    } catch {
      return false;
    }
  };
  const json = (body, status = 200) => ({ status, body });
  const bad = (error) => json({ error }, 400);

  return {
    issuer,
    /** The person a token was issued to, when it was issued here for `audience`. */
    verify(token, audience) {
      try {
        const claims = read(token, "JWT");
        return claims?.iss === issuer && claims.aud === audience ? claims : null;
      } catch {
        return null;
      }
    },
    handle(path, method, params) {
      if (path === "/.well-known/openid-configuration") {
        return json({
          issuer,
          authorization_endpoint: `${issuer}/authorize`,
          token_endpoint: `${issuer}/token`,
          jwks_uri: `${issuer}/jwks`,
          response_types_supported: ["code"],
          grant_types_supported: ["authorization_code"],
          subject_types_supported: ["public"],
          id_token_signing_alg_values_supported: ["RS256"],
          code_challenge_methods_supported: ["S256"],
          token_endpoint_auth_methods_supported: ["none"],
          scopes_supported: ["openid", "profile", "email"],
        });
      }
      if (path === "/jwks") return json({ keys: [{ kty, n, e, kid, use: "sig", alg: "RS256" }] });

      if (path === "/authorize" && method === "GET") {
        const { client_id, redirect_uri, code_challenge, code_challenge_method, state = "", nonce = "", person } = params;
        // Never redirect to an address that has not been checked.
        if (!client_id || !allowedRedirect(redirect_uri)) return bad("invalid client_id or redirect_uri");
        if (!code_challenge || code_challenge_method !== "S256") return bad("PKCE with S256 is required");
        const cast = people.forApp(client_id);
        const who = cast.find((p) => p.sub === person);
        if (!who) {
          const links = cast.map((p) => {
            const q = new URLSearchParams({ ...params, person: p.sub });
            return `<li><a href="authorize?${esc(q)}">${esc(p.name)}</a> ${esc([...p.groups, ...p.roles].join(", "))}</li>`;
          }).join("");
          return { status: 200, html: `<!doctype html><html lang="en"><meta name="viewport" content="width=device-width"><title>Demo sign-in</title><style>body{font:16px/1.6 system-ui;max-width:30rem;margin:4rem auto;padding:0 1rem}</style><h1>Demo sign-in</h1><p>Choose who to be. These people are invented and there is no password.</p><ul>${links}</ul></html>` };
        }
        const code = mint({ jti: randomUUID(), sub: who.sub, client_id, redirect_uri, code_challenge, nonce, exp: now() + 60 }, "code");
        const to = new URL(redirect_uri);
        to.searchParams.set("code", code);
        if (state) to.searchParams.set("state", state);
        return { status: 302, location: to.href };
      }

      if (path === "/token" && method === "POST") {
        if (params.grant_type !== "authorization_code") return bad("unsupported_grant_type");
        const code = read(params.code, "code");
        const challenge = createHash("sha256").update(params.code_verifier ?? "").digest("base64url");
        for (const [id, exp] of used) if (exp <= now()) used.delete(id);
        if (!code || used.has(code.jti) || code.client_id !== params.client_id || code.redirect_uri !== params.redirect_uri || code.code_challenge !== challenge) return bad("invalid_grant");
        used.set(code.jti, code.exp);
        // Read them again here: an admin may have changed or removed them since the redirect.
        const who = people.forApp(code.client_id).find((p) => p.sub === code.sub);
        if (!who) return bad("invalid_grant");
        const { apps, attributes, ...standard } = who;
        const claims = { ...attributes, iss: issuer, aud: code.client_id, iat: now(), exp: now() + 3600, ...standard, email_verified: true };
        const id_token = mint(code.nonce ? { ...claims, nonce: code.nonce } : claims);
        return json({ access_token: id_token, id_token, token_type: "Bearer", expires_in: 3600 });
      }
      return json({ error: "not_found" }, 404);
    },
  };
}
