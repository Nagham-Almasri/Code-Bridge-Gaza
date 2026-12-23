"use server";

import { getTokenFun } from "@/utilities/getTokenFun";

// Returns the result instead of throwing: in production Next.js hides the
// message of an error thrown from a server action.
export async function approveJob(jobId) {
  try {
    const token = await getTokenFun();

    const res = await fetch(
      `${process.env.API}admin/jobs/${jobId}/approve`,
      {
        method: "PATCH",
        headers: {
          Authorization: `ADMIN ${token}`,
        },
      }
    );

    const payload = await res.json().catch(() => null);
    const message = Array.isArray(payload?.message)
      ? payload.message.join(", ")
      : payload?.message;

    if (!res.ok) {
      return { success: false, message: message || "Failed to approve job" };
    }

    return { success: true, message };
  } catch {
    return { success: false, message: "Failed to approve job" };
  }
}
