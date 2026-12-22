import "server-only";
import { createRemoteJWKSet, jwtVerify } from "jose";
import { converse, gateway, setting } from "@dome-demos/kit/server";
import type { Step } from "@dome-demos/kit/types";

const SYSTEM = `You are the stay booker at Detour. Another agent asks you for rooms on behalf of a traveller.
Search for stays in the town they name, and pick the one that best fits what they said. Hold a room only when they asked for a hold and said how many nights. Report the name, the price per night, the total, and the hold reference, in at most three short sentences of plain text. If a call is refused, say so.`;

let keys: ReturnType<typeof createRemoteJWKSet> | undefined;

/**
 * Dome signs a token for every call it passes on. Check it before doing any
 * work: anyone can find this address, but only Dome can sign for this agent.
 */
export async function fromDome(authorization: string | null) {
  const origin = new URL(setting("DOME_GATEWAY_URL") ?? "").origin;
  const token = authorization?.replace(/^Bearer /i, "") ?? "";
  keys ??= createRemoteJWKSet(new URL(`${origin}/.well-known/jwks.json`));
  await jwtVerify(token, keys, { issuer: origin, audience: setting("STAY_BOOKER_ID"), algorithms: ["ES256"], typ: "dome-caller+jwt" });
  return token;
}

/** Do the work with this agent's own key, still acting for the traveller. */
export async function answer(request: string, callerToken: string) {
  const steps: Step[] = [];
  const reply = await converse({
    // The token names the traveller and the planner above us, so Rules can read both.
    gateway: gateway({ key: setting("STAY_BOOKER_TOKEN"), person: callerToken, by: "stay-booker" }),
    system: SYSTEM,
    said: [{ role: "user", text: request }],
    onStep: (step) => steps.push(step),
  });
  return { reply, steps };
}
