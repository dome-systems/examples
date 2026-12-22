import "server-only";
import { signIn } from "@dome-demos/kit/server";
import type { UserProfile } from "@/lib/types";

/** Sign-in with OpenID Connect. The people for this client ID are in demo-servers/lib/people.mjs. */
export const auth = signIn("chess");

/** The demo's own players have a rating. Dome never sees it. */
const RATINGS: Record<string, number> = { alex: 1780, sam: 900 };

/**
 * Who is signed in, and how the coach treats them. Everything follows the groups
 * in the verified sign-in token, so a player you add to "club" is coached like Alex.
 */
export async function getCurrentUser(): Promise<UserProfile | null> {
  return (await signedIn())?.user ?? null;
}

/** The player, and the token that proves it. The token stays on the server. */
export async function signedIn(): Promise<{ user: UserProfile; token: string } | null> {
  const who = await auth.session();
  return who && { user: profile(who), token: who.token };
}

function profile(who: { sub: string; name: string; email?: string; groups: string[] }): UserProfile {
  const club = who.groups.includes("club");
  return {
    id: who.sub,
    name: who.name,
    email: who.email ?? "",
    groups: who.groups,
    level: club ? "Club player" : "Beginner",
    rating: RATINGS[who.sub],
    coachStyle: club
      ? "Terse and tactical. Names openings, gives concrete variations, assumes you know the notation."
      : "Plain language. Explains why a move is bad before what to play, avoids jargon and long variations.",
    maxDepth: club ? 16 : 10,
    tools: ["chess_engine"],
  };
}
