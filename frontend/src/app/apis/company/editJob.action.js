"use server";

import { getTokenFun } from "@/utilities/getTokenFun";

export async function editJob({ id, data }) {
  const token = await getTokenFun();

  const res = await fetch(
    `${process.env.API}company/jobs/${id}`,
    {
      method: "PATCH",
      headers: {
        Authorization: `COMPANY ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    }
  );

  const payload = await res.json();

  if (!res.ok) {
    throw new Error(
      payload?.message || "Failed to update job"
    );
  }

  return payload;
}