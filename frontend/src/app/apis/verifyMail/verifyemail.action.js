"use server";

// Returns { success, message } instead of throwing: production hides the
// message of a thrown error, so the user would not see "invalid code".
export async function verifyEmailFn(formData) {
  try {
    const response = await fetch(`${process.env.API}auth/verify-email`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const payload = await response.json();

    if (!response.ok) {
      const message = Array.isArray(payload?.message)
        ? payload.message.join(", ")
        : payload?.message;

      return {
        success: false,
        message: message || "Email verification failed",
      };
    }

    return { success: true, message: payload?.message };
  } catch {
    return {
      success: false,
      message: "Something went wrong. Please try again.",
    };
  }
}
