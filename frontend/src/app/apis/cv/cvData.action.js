
"use server";
import { toActionError } from "@/utilities/actionResult";

import { getTokenFun } from "@/utilities/getTokenFun";

async function handleCVDataImpl(formData) {
  try {
    const token = await getTokenFun();

    if (!token) {
      throw new Error("Authentication token not found");
    }

    const response = await fetch(`${process.env.API}cv/me`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `USER ${token}`,
      },
      body: JSON.stringify(formData),
    });

    const payload = await response.json();

   

    if (!response.ok) {
      throw new Error(
        payload.message || "Something went wrong"
      );
    }

    return payload;

  } catch (error) {
    throw new Error(error.message || "Something went wrong");
  }
}

// Returns the error instead of throwing it: production hides thrown messages.
export async function handleCVData(...args) {
  try {
    return await handleCVDataImpl(...args);
  } catch (error) {
    return toActionError(error);
  }
}
