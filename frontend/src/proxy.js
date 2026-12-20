import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";

// Where each role lands after login.
const homeByRole = {
  USER: "/dashboard",
  ADMIN: "/admin",
  COMPANY: "/company",
};

// Areas that belong to a single role.
const roleByArea = {
  admin: "ADMIN",
  company: "COMPANY",
};

export async function proxy(req) {
  const token = await getToken({
    req,
    secret: process.env.NEXTAUTH_SECRET,
  });


  if (!token?.accessToken) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  // Someone with another role goes back to their own home page.
  const requiredRole = roleByArea[req.nextUrl.pathname.split("/")[1]];

  if (requiredRole && token.role !== requiredRole) {
    return NextResponse.redirect(
      new URL(homeByRole[token.role] || "/", req.url)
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