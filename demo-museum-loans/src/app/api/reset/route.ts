import { loans } from "@/loans";
import { browser, store } from "@/store";

/** Forget the loans asked for in this browser. The page clears its own chats. */
export async function POST() {
  await loans(store).reset(await browser());
  return Response.json({ ok: true });
}
