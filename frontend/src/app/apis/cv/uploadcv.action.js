
"use server";
import { toActionError } from "@/utilities/actionResult";

import { getTokenFun } from "@/utilities/getTokenFun";

async function uploadCVImpl(formData) {
  try {
    const token = await getTokenFun();

    if (!token) {
      throw new Error("Authentication token not found");
    }

    const response = await fetch(`${process.env.API}cv/me`, {
      method: "POST",
      headers: {
        Authorization: `USER ${token}`,
      },
      body: formData,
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
export async function uploadCV(...args) {
  try {
    return await uploadCVImpl(...args);
  } catch (error) {
    return toActionError(error);
  }
}
