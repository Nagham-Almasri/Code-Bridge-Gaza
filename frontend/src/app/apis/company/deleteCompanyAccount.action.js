"use server";
import { toActionError } from "@/utilities/actionResult";

import { getTokenFun } from "@/utilities/getTokenFun";

async function deleteCompanyAccountFnImpl(formData) {
  const token = await getTokenFun();

  const res = await fetch(`${process.env.API}company/me`, {
    method: "DELETE",

    headers: {
      Authorization: `COMPANY ${token}`,
      "Content-Type": "application/json",
    },

    body: JSON.stringify({
      password: formData.password,
    }),
  });

  const payload = 
    res.status === 204
      ? null
      : await res.json().catch(() => null);

  if (!res.ok) {
    throw new Error(
      payload?.message || "Failed to delete company account."
    );
  }

  return payload;
}

// Returns the error instead of throwing it: production hides thrown messages.
export async function deleteCompanyAccountFn(...args) {
  try {
    return await deleteCompanyAccountFnImpl(...args);
  } catch (error) {
    return toActionError(error);
  }
}
