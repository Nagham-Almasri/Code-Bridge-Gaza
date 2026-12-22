"use server";
import { toActionError } from "@/utilities/actionResult";

import { getTokenFun } from "@/utilities/getTokenFun";

async function deleteJobImpl(id) {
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

// Returns the error instead of throwing it: production hides thrown messages.
export async function deleteJob(...args) {
  try {
    return await deleteJobImpl(...args);
  } catch (error) {
    return toActionError(error);
  }
}
