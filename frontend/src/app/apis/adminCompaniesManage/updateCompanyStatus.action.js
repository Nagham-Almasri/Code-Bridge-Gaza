"use server";
import { toActionError } from "@/utilities/actionResult";

import { getTokenFun } from "@/utilities/getTokenFun";

async function updateCompanyStatusImpl({ companyId, status }) {
  const token = await getTokenFun();

  if (!["active", "paused"].includes(status)) {
    throw new Error("Invalid company status");
  }

  const res = await fetch(
    `${process.env.API}admin/companies/${companyId}/status`,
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
      payload?.message || "Failed to update company status"
    );
  }

  return payload;
}

// Returns the error instead of throwing it: production hides thrown messages.
export async function updateCompanyStatus(...args) {
  try {
    return await updateCompanyStatusImpl(...args);
  } catch (error) {
    return toActionError(error);
  }
}
