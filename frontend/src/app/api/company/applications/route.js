import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";

// Every application the company received: ?status=&page=&limit=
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

    const params = new URLSearchParams();

    for (const key of ["status", "page", "limit"]) {
      const value = request.nextUrl.searchParams.get(key);
      if (value) params.set(key, value);
    }

    const response = await fetch(
      `${process.env.API}application/company/me?${params}`,
      {
        headers: {
          Authorization: `COMPANY ${token.accessToken}`,
        },
      }
    );

    const payload = await response.json();

    return NextResponse.json(payload, { status: response.status });
  } catch (error) {
    return NextResponse.json(
      { message: error.message || "Something went wrong" },
      { status: 500 }
    );
  }
}
