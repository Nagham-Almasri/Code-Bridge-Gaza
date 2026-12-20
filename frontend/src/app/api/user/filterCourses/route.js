import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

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

    const params = new URLSearchParams();

    const search = searchParams.get("search");
    const category = searchParams.get("category");
    const level = searchParams.get("level");

    if (search?.trim()) {
      params.set("search", search.trim());
    }

    if (category) {
      params.set("category", category);
    }

    if (level) {
      params.set("level", level);
    }

    const query = params.toString();

    const response = await fetch(
      `${process.env.API}courses${query ? `?${query}` : ""}`,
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
    console.error("Courses API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch courses",
      },
      { status: 500 }
    );
  }
}