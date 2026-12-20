
import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";

export async function GET(request) {
  try {
    const token = await getToken({
      req: request,
      secret: process.env.NEXTAUTH_SECRET,
    });

    if (!token?.accessToken) {
      return NextResponse.json(
        { message: "Please login first" },
        { status: 401 }
      );
    }

    const searchParams = request.nextUrl.searchParams;

    const page = searchParams.get("page") || "1";
    const limit = searchParams.get("limit") || "10";

    const response = await fetch(
      `${process.env.API}courses/recommended?page=${page}&limit=${limit}`,
      {
        method: "GET",
        headers: {
          Authorization: `USER ${token.accessToken}`,
        },
        cache: "no-store",
      }
    );

    const payload = await response.json();

    if (!response.ok) {
      return NextResponse.json(payload, {
        status: response.status,
      });
    }

    return NextResponse.json(payload);

  } catch (error) {
    console.error("Recommended courses error:", error);

    return NextResponse.json(
      { message: "Failed to fetch recommended courses" },
      { status: 500 }
    );
  }
}
