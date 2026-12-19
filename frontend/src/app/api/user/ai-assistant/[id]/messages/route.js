import { NextResponse } from "next/server";
import { getTokenFun } from "@/utilities/getTokenFun";

export async function GET(request, { params }) {
  try {
    const { id } = await params;

    const token = await getTokenFun();

    if (!token) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    const searchParams = request.nextUrl.searchParams;

    const page = searchParams.get("page") || "1";
    const limit = searchParams.get("limit") || "50";

    const queryParams = new URLSearchParams({
      page,
      limit,
    });

    const res = await fetch(
      `${process.env.API}ai-assistant/conversations/${id}/messages?${queryParams}`,
      {
        headers: {
          Authorization: `USER ${token}`,
        },
        cache: "no-store",
      }
    );

    const payload = await res.json().catch(() => null);

    if (!res.ok) {
      return NextResponse.json(
        {
          message:
            payload?.message ||
            "Failed to fetch messages",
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
      { message: "Failed to fetch messages" },
      { status: 500 }
    );
  }
}