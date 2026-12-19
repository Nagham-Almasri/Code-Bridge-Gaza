"use server";

import { getTokenFun } from "@/utilities/getTokenFun";

export async function deleteJob(id) {
  const token = await getTokenFun();

  const res = await fetch(
    `${process.env.API}company/jobs/${id}`,
    {
      method: "DELETE",
      headers: {
        Authorization: `COMPANY ${token}`,
      },
    }
  );

  const payload = await res.json();

  if (!res.ok) {
    throw new Error(
      payload?.message || "Failed to delete job"
    );
  }

  return payload;
}