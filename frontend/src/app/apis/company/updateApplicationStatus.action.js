"use server";

import { getTokenFun } from "@/utilities/getTokenFun";

export async function updateApplicationStatus({
  applicationId,
  status,
}) {
  const token = await getTokenFun();

  const res = await fetch(
    `${process.env.API}application/${applicationId}/status`,
    {
      method: "PATCH",
      headers: {
        Authorization: `COMPANY ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ status }),
    }
  );
  console.log(res,'res');

  const payload = await res.json().catch(() => null);
   console.log(payload,'payload');
   
  if (!res.ok) {
    throw new Error(
      payload?.message || "Failed to update application status"
    );
  }

  return payload;
}