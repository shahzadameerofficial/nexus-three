import { NextResponse, type NextRequest } from "next/server";

/**
 * Optional, but recommended: page.tsx only replaces the home page ("/").
 * Your old routes (e.g. /services, /portfolio, /about) would still load.
 * This middleware sends every other page to "/" so only the holding page is visible.
 * Put this file in the project ROOT (next to package.json, or inside /src if you use a src folder).
 */
export function middleware(request: NextRequest) {
  return NextResponse.redirect(new URL("/", request.url), 308);
}

export const config = {
  // Run on everything EXCEPT the home page, Next.js internals and static files.
  matcher: ["/((?!_next/|api/|favicon\\.ico|robots\\.txt|sitemap\\.xml|.*\\.[a-zA-Z0-9]+$).+)"],
};