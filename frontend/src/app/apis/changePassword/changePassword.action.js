"use server";

import { getTokenFun } from "@/utilities/getTokenFun";

export async function changePassword(data) {
  const token = await getTokenFun();

  if (!token) {
    throw new Error("Unauthorized");
  }

  const body = {
    currentPassword: data.oldPassword,
    newPassword: data.newPassword,
    confirmPassword: data.confirmPassword,
  };

  const res = await fetch(
    `${process.env.API}auth/change-password`,
    {
      method: "PATCH",
      headers: {
        Authorization: `USER ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
      cache: "no-store",
    }
  );

  const payload = await res.json().catch(() => null);

  if (!res.ok) {
    const errorMessage = Array.isArray(payload?.message)
      ? payload.message.join(", ")
      : payload?.message;

    throw new Error(
      errorMessage || "Failed to change password"
    );
  }

  return payload;
}