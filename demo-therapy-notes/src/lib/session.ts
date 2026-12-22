import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { createRemoteJWKSet, jwtVerify } from "jose";
import { base } from "./base";
import { appUrl, setting } from "./setting";
import { personFrom, type Person } from "./people";

/** Sign-in with OpenID Connect: authorization code with PKCE. */
const CLIENT_ID = "therapy-notes";
const SESSION = "kc_session";
const PENDING = "kc_signin";

const issuer = () => (setting("OIDC_ISSUER") ?? "").replace(/\/$/, "");
const redirectUri = () => `${appUrl()}/api/auth/callback`;
const cookie = () => ({ httpOnly: true, sameSite: "lax" as const, secure: appUrl().startsWith("https:"), path: base || "/" });

let keys: { issuer: string; get: ReturnType<typeof createRemoteJWKSet> } | undefined;

async function verify(token: string) {
  if (keys?.issuer !== issuer()) keys = { issuer: issuer(), get: createRemoteJWKSet(new URL(`${issuer()}/jwks`)) };
  return (await jwtVerify(token, keys.get, { issuer: issuer(), audience: CLIENT_ID, algorithms: ["RS256"] })).payload;
}

export async function startSignIn(person: string | null) {
  if (!issuer()) return new Response("Set OIDC_ISSUER in .env.local, then restart the app.", { status: 503 });
  const verifier = randomBytes(32).toString("base64url");
  const state = randomBytes(16).toString("base64url");
  const nonce = randomBytes(16).toString("base64url");
  const query = new URLSearchParams({
    client_id: CLIENT_ID, redirect_uri: redirectUri(), response_type: "code", scope: "openid profile email", state, nonce,
    code_challenge_method: "S256", code_challenge: createHash("sha256").update(verifier).digest("base64url"),
  });
  // Only the mock issuer understands this. A real one shows its own sign-in page.
  if (person) query.set("person", person);
  (await cookies()).set(PENDING, JSON.stringify({ verifier, state, nonce }), { ...cookie(), maxAge: 300 });
  return Response.redirect(`${issuer()}/authorize?${query}`);
}

export async function finishSignIn(params: URLSearchParams) {
  const jar = await cookies();
  const pending = JSON.parse(jar.get(PENDING)?.value ?? "{}");
  jar.delete({ name: PENDING, path: base || "/" });
  if (!pending.state || params.get("state") !== pending.state) return new Response("This sign-in expired. Go back and try again.", { status: 400 });
  const res = await fetch(`${issuer()}/token`, {
    method: "POST",
    body: new URLSearchParams({ grant_type: "authorization_code", code: params.get("code") ?? "", client_id: CLIENT_ID, redirect_uri: redirectUri(), code_verifier: pending.verifier }),
  });
  const { id_token } = await res.json().catch(() => ({}));
  if (!id_token) return new Response("Sign-in failed.", { status: 400 });
  const claims = await verify(id_token);
  if (claims.nonce !== pending.nonce) return new Response("Sign-in failed.", { status: 400 });
  jar.set(SESSION, id_token, { ...cookie(), expires: new Date((claims.exp ?? 0) * 1000) });
  return Response.redirect(appUrl());
}

export async function signOut() {
  (await cookies()).delete({ name: SESSION, path: base || "/" });
  return Response.redirect(appUrl());
}

/**
 * Who is signed in, and the token that proves it. The signature is checked on
 * every request, because this app decides who may approve from these claims.
 */
export async function session(): Promise<{ person: Person; token: string } | null> {
  const token = (await cookies()).get(SESSION)?.value;
  if (!token || !issuer()) return null;
  try {
    const person = personFrom(await verify(token));
    return person && { person, token };
  } catch {
    return null;
  }
}
