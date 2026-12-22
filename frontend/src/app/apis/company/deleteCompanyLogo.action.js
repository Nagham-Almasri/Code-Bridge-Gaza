"use server";
import { toActionError } from "@/utilities/actionResult";

import { getTokenFun } from "@/utilities/getTokenFun";

async function deleteCompanyLogoFnImpl() {
  const token = await getTokenFun();

  const res = await fetch(
    `${process.env.API}company/logo`,
    {
      method: "DELETE",
      headers: {
        Authorization: `COMPANY ${token}`,
      },
    }
  );

  const payload =
    res.status === 204 ? null : await res.json();

  if (!res.ok) {
    throw new Error(
      payload?.message || "Failed to delete company logo"
    );
  }

  return payload;
}

// Returns the error instead of throwing it: production hides thrown messages.
export async function deleteCompanyLogoFn(...args) {
  try {
    return await deleteCompanyLogoFnImpl(...args);
  } catch (error) {
    return toActionError(error);
  }
}
