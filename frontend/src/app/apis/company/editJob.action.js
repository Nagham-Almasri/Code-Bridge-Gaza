"use server";
import { toActionError } from "@/utilities/actionResult";

import { getTokenFun } from "@/utilities/getTokenFun";

async function editJobImpl({ id, data }) {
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

// Returns the error instead of throwing it: production hides thrown messages.
export async function editJob(...args) {
  try {
    return await editJobImpl(...args);
  } catch (error) {
    return toActionError(error);
  }
}
