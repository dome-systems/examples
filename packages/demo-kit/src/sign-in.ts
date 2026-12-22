import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { createRemoteJWKSet, jwtVerify } from "jose";
import { base } from "./base";
import { appUrl, setting } from "./setting";

/**
 * Sign-in with OpenID Connect: authorization code with PKCE. The token it
 * returns goes to Dome with every call, so Dome knows who is asking.
 * `clientId` must match oidc_expected_audience in dome/dome.tf.
 */
export function signIn(clientId: string) {
  const SESSION = `${clientId}_session`;
  const PENDING = `${clientId}_signin`;
  const issuer = () => (setting("OIDC_ISSUER") ?? "").replace(/\/$/, "");
  const redirectUri = () => `${appUrl()}/api/auth/callback`;
  const cookie = () => ({ httpOnly: true, sameSite: "lax" as const, secure: appUrl().startsWith("https:"), path: base || "/" });
  let keys: ReturnType<typeof createRemoteJWKSet> | undefined;

  async function verify(token: string) {
    keys ??= createRemoteJWKSet(new URL(`${issuer()}/jwks`));
    return (await jwtVerify(token, keys, { issuer: issuer(), audience: clientId, algorithms: ["RS256"] })).payload;
  }

  async function start(person: string | null) {
    if (!issuer()) return new Response("Set OIDC_ISSUER in .env.local, then restart the app.", { status: 503 });
    const verifier = randomBytes(32).toString("base64url");
    const state = randomBytes(16).toString("base64url");
    const nonce = randomBytes(16).toString("base64url");
    const query = new URLSearchParams({
      client_id: clientId, redirect_uri: redirectUri(), response_type: "code", scope: "openid profile email", state, nonce,
      code_challenge_method: "S256", code_challenge: createHash("sha256").update(verifier).digest("base64url"),
    });
    // Only the mock issuer understands this. A real one shows its own sign-in page.
    if (person) query.set("person", person);
    (await cookies()).set(PENDING, JSON.stringify({ verifier, state, nonce }), { ...cookie(), maxAge: 300 });
    return Response.redirect(`${issuer()}/authorize?${query}`);
  }

  async function finish(params: URLSearchParams) {
    const jar = await cookies();
    const pending = JSON.parse(jar.get(PENDING)?.value ?? "{}");
    jar.delete({ name: PENDING, path: base || "/" });
    if (!pending.state || params.get("state") !== pending.state) return new Response("This sign-in expired. Go back and try again.", { status: 400 });
    const res = await fetch(`${issuer()}/token`, {
      method: "POST",
      body: new URLSearchParams({ grant_type: "authorization_code", code: params.get("code") ?? "", client_id: clientId, redirect_uri: redirectUri(), code_verifier: pending.verifier }),
    });
    const { id_token } = await res.json().catch(() => ({}));
    const claims = id_token ? await verify(id_token).catch(() => null) : null;
    if (!claims || claims.nonce !== pending.nonce) return new Response("Sign-in failed.", { status: 400 });
    jar.set(SESSION, id_token, { ...cookie(), expires: new Date((claims.exp ?? 0) * 1000) });
    return Response.redirect(appUrl());
  }

  return {
    /** Who is signed in, and the token that proves it. */
    async session(): Promise<{ sub: string; name: string; email?: string; groups: string[]; token: string } | null> {
      const token = (await cookies()).get(SESSION)?.value;
      if (!token || !issuer()) return null;
      const claims = await verify(token).catch(() => null);
      return claims?.sub ? { sub: claims.sub, name: String(claims.name ?? claims.sub), email: typeof claims.email === "string" ? claims.email : undefined, groups: Array.isArray(claims.groups) ? claims.groups.map(String) : [], token } : null;
    },
    /** For app/api/auth/[step]/route.ts: sign-in, callback, and sign-out. */
    async GET(req: Request, { params }: { params: Promise<{ step: string }> }) {
      const { step } = await params;
      const query = new URL(req.url).searchParams;
      if (step === "sign-in") return start(query.get("person"));
      if (step === "callback") return finish(query);
      if (step !== "sign-out") return new Response("Not found", { status: 404 });
      (await cookies()).delete({ name: SESSION, path: base || "/" });
      return Response.redirect(appUrl());
    },
  };
}
