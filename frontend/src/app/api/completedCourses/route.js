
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

    const response = await fetch(
      `${process.env.API}courses/me/enrollments?status=completed`,
      {
        method: "GET",
        headers: {
          Authorization: `USER ${token.accessToken}`,
        }
      }
    );

    const payload = await response.json();
    console.log('completed courses', payload);
    

    if (!response.ok) {
      return NextResponse.json(payload, {
        status: response.status,
      });
    }

    return NextResponse.json(payload);
  } catch (error) {
    console.error("Completed Courses Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: error.message || "Server error",
      },
      { status: 500 }
    );
  }
}
