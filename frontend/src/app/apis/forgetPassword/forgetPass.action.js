
"use server";
import { toActionError } from "@/utilities/actionResult";

async function handleForgetPasswordImpl(formData) {
  try {
    const response = await fetch(
      `${process.env.API}auth/forget-password`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: formData.email.trim(),
        }),
      }
    );

    const payload = await response.json();

    if (!response.ok) {
      throw new Error(
        Array.isArray(payload.message)
          ? payload.message.join(", ")
          : payload.message || "Something went wrong"
      );
    }

    return payload;
  } catch (error) {
    throw new Error(error.message || "Failed to send reset code");
  }
}

// Returns the error instead of throwing it: production hides thrown messages.
export async function handleForgetPassword(...args) {
  try {
    return await handleForgetPasswordImpl(...args);
  } catch (error) {
    return toActionError(error);
  }
}
