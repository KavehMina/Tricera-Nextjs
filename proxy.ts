import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { COOKIE_NAME, verifySessionToken } from "@/lib/auth/session";


export async function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const userId = await verifySessionToken(
    request.cookies.get(COOKIE_NAME)?.value
  );

  if (!userId)
    return NextResponse.redirect(new URL("/login", request.url));

  if (userId && path == "/")
    return NextResponse.redirect(new URL("/decks", request.url));

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/decks/:path*"],
};
