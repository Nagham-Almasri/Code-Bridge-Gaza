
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

    // Forward all query parameters to backend
    const searchParams = request.nextUrl.searchParams.toString();

    const url = `${process.env.API}jobs${
      searchParams ? `?${searchParams}` : ""
    }`;

    const response = await fetch(url, {
      method: "GET",
      headers: {
        Authorization: `USER ${token.accessToken}`,
      },
      cache: "no-store",
    });

    const payload = await response.json();

    if (!response.ok) {
      return NextResponse.json(payload, {
        status: response.status,
      });
    }

    return NextResponse.json(payload);

  } catch (error) {
    console.error("User jobs API error:", error);

    return NextResponse.json(
      { message: "Something went wrong while fetching jobs." },
      { status: 500 }
    );
  }
}
