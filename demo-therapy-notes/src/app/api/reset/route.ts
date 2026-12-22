import { browser } from "@/lib/cache";
import { approvals, keep } from "@/lib/store";

/** Clear this browser's requests. The page clears its own chats. */
export async function POST() {
  const id = await browser();
  const mine = await approvals(id);
  mine.reset();
  await keep(id, mine);
  return Response.json({ ok: true });
}
