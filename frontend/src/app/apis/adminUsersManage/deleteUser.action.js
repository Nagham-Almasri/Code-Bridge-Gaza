"use server";

import { getTokenFun } from "@/utilities/getTokenFun";

export async function deleteUser(userId) {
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
