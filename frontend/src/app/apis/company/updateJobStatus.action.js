"use server";

import { getTokenFun } from "@/utilities/getTokenFun";

export async function updateJobStatus({ id, status }) {
  const token = await getTokenFun();

  if (!["active", "closed"].includes(status)) {
    throw new Error("Invalid job status");
  }

  const res = await fetch(
    `${process.env.API}company/jobs/${id}/status`,
    {
      method: "PATCH",
      headers: {
        Authorization: `COMPANY ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ status }),
    }
  );

  const payload = await res.json();

  if (!res.ok) {
    throw new Error(
      payload?.message || "Failed to update job status"
    );
  }

  return payload;
}