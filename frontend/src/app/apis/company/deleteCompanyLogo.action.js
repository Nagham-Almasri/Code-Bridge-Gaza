"use server";

import { getTokenFun } from "@/utilities/getTokenFun";

export async function deleteCompanyLogoFn() {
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