

import { NextResponse } from "next/server";
import { getTokenFun } from "@/utilities/getTokenFun";

export async function GET(request) {
  try {
    const token = await getTokenFun();

    if (!token) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    const searchParams = request.nextUrl.searchParams;

    const page = searchParams.get("page") || "1";
    const limit = searchParams.get("limit") || "20";

    const params = new URLSearchParams({
      page,
      limit,
    });

    const res = await fetch(
      `${process.env.API}ai-assistant/conversations?${params}`,
      {
        headers: {
          Authorization: `USER ${token}`,
        },
        cache: "no-store",
      }
    );

    const payload = await res.json().catch(() => null);
    console.log("Conversations Status:", res.status);
console.log(
  "Conversations Response:",
 payload
);

    if (!res.ok) {
      return NextResponse.json(
        {
          message:
            payload?.message ||
            "Failed to fetch conversations",
        },
        { status: res.status }
      );
    }

    if (!payload) {
      return NextResponse.json(
        { message: "Invalid server response" },
        { status: 502 }
      );
    }

    return NextResponse.json(payload);

  } catch {
    return NextResponse.json(
      { message: "Failed to fetch conversations" },
      { status: 500 }
    );
  }
}