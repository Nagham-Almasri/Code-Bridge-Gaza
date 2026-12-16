import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";

export async function proxy(req) {
  const token = await getToken({
    req,
    secret: process.env.NEXTAUTH_SECRET,
  });

  console.log("Proxy pathname:", req.nextUrl.pathname);
  console.log("Proxy token:", !!token?.accessToken);

  if (!token?.accessToken) {
    return NextResponse.redirect(new URL("/login", req.url));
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
    "/forgotpassword/:path*",
    "/admin/:path*",
    "/company/:path*",
  ],
};