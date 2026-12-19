"use server";

import { getTokenFun } from "@/utilities/getTokenFun";

export async function changePassword(data) {
  const token = await getTokenFun();

  if (!token) {
    throw new Error("Unauthorized");
  }

  const res = await fetch(
    `${process.env.API}auth/change-password`,
    {
      method: "PATCH",
      headers: {
        Authorization: `USER ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    }
  );

  const payload = await res.json().catch(() => null);

  if (!res.ok) {
    throw new Error(
      payload?.message || "Failed to change password"
    );
  }

  return payload;
}