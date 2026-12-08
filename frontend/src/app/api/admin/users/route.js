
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

    const sort = searchParams.get("sort") || "newest";
    const page = searchParams.get("page") || "1";
    const limit = searchParams.get("limit") || "10";

    const query = new URLSearchParams({
      sort,
      page,
      limit,
    });

    const response = await fetch(
      `${process.env.API}admin/users?${query.toString()}`,
      {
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
      { message: "Something went wrong" },
      { status: 500 }
    );
  }
}
