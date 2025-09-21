// middleware.ts
import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

const isPublicRoute = createRouteMatcher([
  "/",               // landing page
  "/login(.*)",      // your custom login
  "/signup(.*)",     // your custom signup
  "/sign-in(.*)",    // fallback Clerk default
  "/sign-up(.*)",    // fallback Clerk default
]);

export default clerkMiddleware(async (auth, req) => {
  // allow public routes
  if (isPublicRoute(req)) return;

  // Protect private routes
  const { userId } = await auth(); // ✅ await here
  if (!userId) {
    // redirect to custom login page
    return NextResponse.redirect(new URL("/login", req.url));
  }

  // Optional: additional logic (roles, subscription, etc.)
});

export const config = {
  matcher: ["/((?!_next|.*\\..*).*)"], // match everything except static/_next
};
