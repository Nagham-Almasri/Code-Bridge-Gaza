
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
    `${process.env.API}application/my-applications`,
    {
      headers: {
        Authorization: `USER ${token.accessToken}`,
      },
 
    }
  );

  const payload = await response.json();

  console.log("application jobs status:", response.status);
  console.log("applications jobs payload:", payload);

  if (!response.ok) {
    return NextResponse.json(payload, {
      status: response.status,
    });
  }

  return NextResponse.json(payload);
}
