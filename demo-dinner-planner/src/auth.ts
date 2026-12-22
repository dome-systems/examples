import { signIn } from "@dome-demos/kit/server";

/** The same name as oidc_expected_audience in dome/dome.tf. */
export const auth = signIn("dinner-planner");
