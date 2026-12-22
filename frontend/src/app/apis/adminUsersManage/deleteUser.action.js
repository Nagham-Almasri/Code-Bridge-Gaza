"use server";
import { toActionError } from "@/utilities/actionResult";

import { getTokenFun } from "@/utilities/getTokenFun";

async function deleteUserImpl(userId) {
  const token = await getTokenFun();

  const res = await fetch(
    `${process.env.API}admin/users/${userId}`,
    {
      method: "DELETE",
      headers: {
        Authorization: `ADMIN ${token}`,
      },
    }
  );

  const payload = await res.json().catch(() => null);

  if (!res.ok) {
    throw new Error(
      payload?.message || "Failed to delete user"
    );
  }

  return payload;
}

// Returns the error instead of throwing it: production hides thrown messages.
export async function deleteUser(...args) {
  try {
    return await deleteUserImpl(...args);
  } catch (error) {
    return toActionError(error);
  }
}
