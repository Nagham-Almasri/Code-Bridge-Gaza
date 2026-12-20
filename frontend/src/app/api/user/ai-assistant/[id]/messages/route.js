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

    if (!id) {
      return NextResponse.json(
        { message: "Conversation ID is required" },
        { status: 400 }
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
        method: "GET",
        headers: {
          Authorization: `USER ${token}`,
        },
        cache: "no-store",
      }
    );

    const payload = await res.json().catch(() => null);

    console.log("Conversation ID:", id);
    console.log("Messages API Status:", res.status);
    console.log(
      "Messages API Response:",
      JSON.stringify(payload, null, 2)
    );

    if (!res.ok) {
      return NextResponse.json(
        {
          message:
            payload?.message || "Failed to fetch messages",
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

  } catch (error) {
    console.error("Get Messages Error:", error);

    return NextResponse.json(
      { message: "Failed to fetch messages" },
      { status: 500 }
    );
  }
}