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

    const params = new URLSearchParams({
      search: searchParams.get("search") || "",
      status: searchParams.get("status") || "",
      verified: searchParams.get("verified") || "",
      sort: searchParams.get("sort") || "newest",
      page: searchParams.get("page") || "1",
      limit: searchParams.get("limit") || "10",
    });

    const res = await fetch(
      `${process.env.API}admin/companies?${params.toString()}`,
      {
        headers: {
          Authorization: `ADMIN ${token}`,
        },
        cache: "no-store",
      }
    );

    const payload = await res.json().catch(() => null);

    if (!res.ok) {
      return NextResponse.json(
        {
          message:
            payload?.message || "Failed to fetch companies",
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
      { message: "Failed to fetch companies" },
      { status: 500 }
    );
  }
}