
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

    const { searchParams } = new URL(request.url);

    // Get query parameters
    const search = searchParams.get("search") || "";
    const status = searchParams.get("status") || "";
    const major = searchParams.get("major") || "";
    const sort = searchParams.get("sort") || "newest";
    const page = searchParams.get("page") || "1";
    const limit = searchParams.get("limit") || "10";

    // Build backend query
    const query = new URLSearchParams({
      search,
      status,
      major,
      sort,
      page,
      limit,
    });

    const response = await fetch(
      `${process.env.API}admin/users?${query.toString()}`,
      {
        method: "GET",
        headers: {
          Authorization: `ADMIN ${token.accessToken}`,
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
    console.error("Admin users API error:", error);

    return NextResponse.json(
      { message: error.message || "Something went wrong" },
      { status: 500 }
    );
  }
}
