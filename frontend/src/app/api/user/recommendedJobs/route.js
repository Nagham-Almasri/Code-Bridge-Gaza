
import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";

export async function GET(request) {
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

  const response = await fetch(
    `${process.env.API}jobs/recommended?limit=10`,
    {
      headers: {
        Authorization: `USER ${token.accessToken}`,
      },
      cache: "no-store",
    }
  );

  const payload = await response.json();

  console.log("Recommended jobs status:", response.status);
  console.log("Recommended jobs payload:", payload);

  if (!response.ok) {
    return NextResponse.json(payload, {
      status: response.status,
    });
  }

  return NextResponse.json(payload);
}
