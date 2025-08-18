import { NextResponse } from "next/server";
import { auth0 } from "./lib/auth0";

export async function middleware(request) {
  // Check for auth callback errors before processing
  if (request.nextUrl.pathname === "/auth/callback") {
    const error = request.nextUrl.searchParams.get("error");
    const errorDescription =
      request.nextUrl.searchParams.get("error_description");

    if (
      error === "access_denied" &&
      errorDescription?.includes("Signups are disabled")
    ) {
      return NextResponse.redirect(
        new URL("/auth/signup-disabled", request.url),
      );
    }

    if (error) {
      const errorUrl = new URL("/auth/error", request.url);
      errorUrl.searchParams.set("error", error);
      if (errorDescription) {
        errorUrl.searchParams.set("description", errorDescription);
      }
      return NextResponse.redirect(errorUrl);
    }
  }

  const authRes = await auth0.middleware(request);

  // authentication routes — let the middleware handle it
  if (request.nextUrl.pathname.startsWith("/auth")) {
    return authRes;
  }

  // public routes — no need to check for session
  if (request.nextUrl.pathname === "/") {
    return authRes;
  }

  const { origin } = new URL(request.url);
  const session = await auth0.getSession(request);

  // user does not have a session — redirect to login
  if (!session) {
    return NextResponse.redirect(`${origin}/auth/login`);
  }

  return authRes;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, sitemap.xml, robots.txt (metadata files)
     * - api (API routes)
     */
    "/((?!_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|api|images).*)",
  ],
};
