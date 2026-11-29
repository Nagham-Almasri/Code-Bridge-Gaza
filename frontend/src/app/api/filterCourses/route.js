import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

export async function GET(request) {
  try {
     const token = await getToken({ 
    req: request,
    secret: process.env.NEXTAUTH_SECRET,})

    const { searchParams } = new URL(request.url);

    const params = new URLSearchParams();

   
const search = searchParams.get("search");
const category = searchParams.get("category");
const level = searchParams.get("level");
const status = searchParams.get("status");

if (search) params.append("search", search);
if (category) params.append("category", category);
if (level) params.append("level", level);
if (status) params.append("status", status);


    const response = await fetch(
      `${process.env.API}courses?${params.toString()}`,
      {
        method: "GET",
        headers: {
          Authorization: `USER ${token?.accessToken}`,
        },
        cache: "no-store",
      }
    );

    const payload = await response.json();

    if (!response.ok) {
      return NextResponse.json(payload, {
        status: response.status,
      });
    }

    return NextResponse.json(payload);

  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: error.message || "Server error",
      },
      { status: 500 }
    );
  }
}