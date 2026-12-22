
"use server";
import { toActionError } from "@/utilities/actionResult";

import { getTokenFun } from "@/utilities/getTokenFun";

async function addJobImpl(formData) {
  try {
    const token = await getTokenFun();

    if (!token) {
      throw new Error("Authentication token not found");
    }

    const response = await fetch(
      `${process.env.API}company/jobs`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `COMPANY ${token}`,
        },
        body: JSON.stringify(formData),
      }
    );

    const payload = await response.json();

    if (!response.ok) {
      throw new Error(
        Array.isArray(payload.message)
          ? payload.message.join(", ")
          : payload.message || "Failed to add Job"
      );
    }
    
  
    return payload;

  } catch (error) {
    throw new Error(error.message || "Something went wrong");
  }
}

// Returns the error instead of throwing it: production hides thrown messages.
export async function addJob(...args) {
  try {
    return await addJobImpl(...args);
  } catch (error) {
    return toActionError(error);
  }
}
