"use server";

export async function handleCompanySignup(formData) {
  try {
    const response = await fetch(`${process.env.API}company/add-company`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const payload = await response.json();
    const message = Array.isArray(payload?.message)
      ? payload.message.join(", ")
      : payload?.message;

    if (!response.ok) {
      return { success: false, message };
    }

    return {
      success: true,
      email: payload?.company?.email,
      message,
    };
  } catch {
    return {
      success: false,
      message: "Something went wrong. Please try again.",
    };
  }
}
