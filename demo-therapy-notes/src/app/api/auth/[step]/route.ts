import { finishSignIn, signOut, startSignIn } from "@/lib/session";

export async function GET(req: Request, { params }: { params: Promise<{ step: string }> }) {
  const { step } = await params;
  const query = new URL(req.url).searchParams;
  if (step === "sign-in") return startSignIn(query.get("person"));
  if (step === "callback") return finishSignIn(query);
  if (step === "sign-out") return signOut();
  return new Response("Not found", { status: 404 });
}
