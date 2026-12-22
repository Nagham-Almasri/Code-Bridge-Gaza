"use server";
import { toActionError } from "@/utilities/actionResult";

import { getTokenFun } from "@/utilities/getTokenFun";

async function verifyCompanyImpl(companyId) {
  const token = await getTokenFun();

  const res = await fetch(
    `${process.env.API}admin/companies/${companyId}/verify`,
    {
      method: "PATCH",
      headers: {
        Authorization: `ADMIN ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        verified: true,
      }),
    }
  );

  const payload = await res.json().catch(() => null);

  if (!res.ok) {
    throw new Error(
      payload?.message || "Failed to verify company"
    );
  }

  return payload;
}

// Returns the error instead of throwing it: production hides thrown messages.
export async function verifyCompany(...args) {
  try {
    return await verifyCompanyImpl(...args);
  } catch (error) {
    return toActionError(error);
  }
}
