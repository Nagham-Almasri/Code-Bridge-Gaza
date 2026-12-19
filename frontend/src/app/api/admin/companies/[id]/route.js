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

    const res = await fetch(
      `${process.env.API}admin/companies/${id}`,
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
            payload?.message || "Failed to fetch company details",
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
      { message: "Failed to fetch company details" },
      { status: 500 }
    );
  }
}