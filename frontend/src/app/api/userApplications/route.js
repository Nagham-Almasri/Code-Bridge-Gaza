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

    const response = await fetch(
      `${process.env.API}application/my-applications`,
      {
        headers: {
          Authorization: `USER ${token.accessToken}`,
          "Content-Type": "application/json",
        },
      }
    );

    const payload = await response.json();

    console.log("Backend status:", response.status);
    console.log("Backend payload:", payload);

    return NextResponse.json(payload, {
      status: response.status,
    });

  } catch (error) {
    console.error("User Applications API Error:", error);

    return NextResponse.json(
      { message: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}