import { posts } from "@/lib/posts";

export const dynamic = "force-dynamic";

export function GET() {
  return Response.json({ posts });
}
