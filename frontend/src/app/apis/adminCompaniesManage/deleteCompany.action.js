"use server";
import { toActionError } from "@/utilities/actionResult";

import { getTokenFun } from "@/utilities/getTokenFun";

async function deleteCompanyImpl(companyId) {
  const token = await getTokenFun();

  const res = await fetch(
    `${process.env.API}admin/companies/${companyId}`,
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
      payload?.message || "Failed to delete company"
    );
  }

  return payload;
}

// Returns the error instead of throwing it: production hides thrown messages.
export async function deleteCompany(...args) {
  try {
    return await deleteCompanyImpl(...args);
  } catch (error) {
    return toActionError(error);
  }
}
