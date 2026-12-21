
import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";

const roleRoutes = {
  USER: [
    "/profile",
    "/dashboard",
    "/jobs",
    "/job",
    "/courses",
    "/course",
    "/myEnrollment",
    "/settings",
    "/cv-generator",
    "/ai-assistant",
  ],

  ADMIN: [
    "/admin",
  ],

  COMPANY: [
    "/company",
  ],
};

function isAllowedRoute(pathname, routes) {
  return routes.some(
    (route) =>
      pathname === route ||
      pathname.startsWith(`${route}/`)
  );
}

export async function proxy(req) {
  const token = await getToken({
    req,
    secret: process.env.NEXTAUTH_SECRET,
  });

  const { pathname } = req.nextUrl;

  // Not logged in
  if (!token?.accessToken) {
    return NextResponse.redirect(
      new URL("/login", req.url)
    );
  }

  const role = token.role;

  // Unknown role
  if (!role || !roleRoutes[role]) {
    return NextResponse.redirect(
      new URL("/login", req.url)
    );
  }

  // Check access
  const allowed = isAllowedRoute(
    pathname,
    roleRoutes[role]
  );

  if (!allowed) {
    const fallbackRoutes = {
      USER: "/dashboard",
      ADMIN: "/admin",
      COMPANY: "/company",
    };

    return NextResponse.redirect(
      new URL(fallbackRoutes[role], req.url)
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/profile/:path*",
    "/dashboard/:path*",
    "/jobs/:path*",
    "/job/:path*",
    "/courses/:path*",
    "/course/:path*",
    "/myEnrollment/:path*",
    "/settings/:path*",
    "/cv-generator/:path*",
    "/ai-assistant/:path*",
    "/admin/:path*",
    "/company/:path*",
  ],
};
