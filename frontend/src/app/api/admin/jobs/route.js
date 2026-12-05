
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

    const headers = {
      Authorization: `ADMIN ${token.accessToken}`,
    };

    // Fetch all job statuses in parallel
    const [pendingResponse, approvedResponse, rejectedResponse] =
      await Promise.all([
        fetch(`${process.env.API}admin/jobs`, { headers }),
        fetch(`${process.env.API}admin/jobs?approvalStatus=approved`, {
          headers,
        }),
        fetch(`${process.env.API}admin/jobs?approvalStatus=rejected`, {
          headers,
        }),
      ]);

    // Parse all responses
    const [pendingData, approvedData, rejectedData] =
      await Promise.all([
        pendingResponse.json(),
        approvedResponse.json(),
        rejectedResponse.json(),
      ]);

    // Handle failed requests
    const failedResponse = [
      { response: pendingResponse, data: pendingData },
      { response: approvedResponse, data: approvedData },
      { response: rejectedResponse, data: rejectedData },
    ].find(({ response }) => !response.ok);

    if (failedResponse) {
      return NextResponse.json(failedResponse.data, {
        status: failedResponse.response.status,
      });
    }

    // Return combined data
    return NextResponse.json({
      success: true,
      results: {
        pending: pendingData.results,
        approved: approvedData.results,
        rejected: rejectedData.results,
      },
    });
  } catch (error) {
    return NextResponse.json(
      { message: error.message || "Something went wrong" },
      { status: 500 }
    );
  }
}
