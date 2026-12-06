
"use server";

export async function handleResetPassword(formData) {
  try {
    const response = await fetch(
      `${process.env.API}auth/reset-password`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      }
    );

    const payload = await response.json();

    if (!response.ok) {
      throw new Error(
        Array.isArray(payload.message)
          ? payload.message.join(", ")
          : payload.message || "Failed to reset password"
      );
    }

    return payload;
  } catch (error) {
    throw new Error(error.message || "Something went wrong");
  }
}
