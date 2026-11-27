import { clerkMiddleware } from "@clerk/nextjs/server";

const publicRoutePrefixes = [
  "/projects",
  "/sign-in",
  "/sign-up",
  "/development",
  "/music",
  "/studio",
  "/learn",
  "/video",
  "/about",
];

export default clerkMiddleware(
  async (auth, request) => {
    const { pathname } = request.nextUrl;
    const isPublicRoute =
      pathname === "/" ||
      publicRoutePrefixes.some(
        (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
      );

    if (!isPublicRoute) {
      const signInUrl = new URL("/sign-in", request.url);
      signInUrl.searchParams.set("redirect_url", request.nextUrl.href);
      await auth.protect({ unauthenticatedUrl: signInUrl.toString() });
    }
  },
  { signInUrl: "/sign-in", signUpUrl: "/sign-up" },
);

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
    "/__clerk/(.*)",
  ],
};
