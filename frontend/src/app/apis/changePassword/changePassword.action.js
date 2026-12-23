"use server";
import { toActionError } from "@/utilities/actionResult";

import { getRoleFun, getTokenFun } from "@/utilities/getTokenFun";

async function changePasswordImpl(data) {
  const token = await getTokenFun();
  // Users, companies and admins share this endpoint; the prefix picks the secret.
  const role = (await getRoleFun()) || "USER";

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
        Authorization: `${role} ${token}`,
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

// Returns the error instead of throwing it: production hides thrown messages.
export async function changePassword(...args) {
  try {
    return await changePasswordImpl(...args);
  } catch (error) {
    return toActionError(error);
  }
}
