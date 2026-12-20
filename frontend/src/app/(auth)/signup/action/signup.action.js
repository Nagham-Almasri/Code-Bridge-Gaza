"use server";

export async function handleSignup(formData) {
  try {
    const response = await fetch(`${process.env.API}auth/register`, {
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

      return { success: false, message };
    }

    return {
      success: true,
      email: payload?.results?.user?.email,
      message: payload?.results?.message,
    };
  } catch {
    return {
      success: false,
      message: "Something went wrong. Please try again.",
    };
  }
}
