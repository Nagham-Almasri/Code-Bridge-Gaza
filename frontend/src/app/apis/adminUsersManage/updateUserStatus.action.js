"use server";
import { toActionError } from "@/utilities/actionResult";

import { getTokenFun } from "@/utilities/getTokenFun";

async function updateUserStatusImpl({ userId, status }) {
  const token = await getTokenFun();

  const res = await fetch(
    `${process.env.API}admin/users/${userId}/status`,
    {
      method: "PATCH",
      headers: {
        Authorization: `ADMIN ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ status }),
    }
  );

  const payload = await res.json().catch(() => null);

  if (!res.ok) {
    throw new Error(
      payload?.message || "Failed to update user status"
    );
  }

  return payload;
}

// Returns the error instead of throwing it: production hides thrown messages.
export async function updateUserStatus(...args) {
  try {
    return await updateUserStatusImpl(...args);
  } catch (error) {
    return toActionError(error);
  }
}
