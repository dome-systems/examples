import { NextResponse, type NextRequest } from "next/server";

/**
 * This app has a public address so Dome can reach the stay booker. Anyone can
 * sign in to the mock issuer, so only the stay booker answers there. Everything
 * else works only at APP_URL.
 */
export function proxy(req: NextRequest) {
  // Hosted on Vercel, the whole app is public on purpose.
  if (process.env.VERCEL) return NextResponse.next();
  const own = new URL(process.env.APP_URL ?? "http://localhost:3000").host;
  if (req.headers.get("host") === own || req.nextUrl.pathname.startsWith("/api/stay-booker")) return NextResponse.next();
  return new NextResponse("Not found", { status: 404 });
}
