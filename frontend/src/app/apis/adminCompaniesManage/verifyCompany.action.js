"use server";

import { getTokenFun } from "@/utilities/getTokenFun";

export async function verifyCompany(companyId) {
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