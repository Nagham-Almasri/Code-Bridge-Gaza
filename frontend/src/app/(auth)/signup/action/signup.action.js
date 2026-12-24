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

    if (!response.ok || payload?.success !== true) {
      const message = Array.isArray(payload?.message)
        ? payload.message.join(", ")
        : payload?.message;

      return {
        success: false,
        message:
          message ||
          (response.status === 409
            ? "This user already has an account"
            : "Registration failed"),
      };
    }

    return {
      success: true,
      email: payload?.results?.user?.email || formData.email,
      message:
        payload?.results?.message ||
        "Account created successfully",
    };

  } catch (error) {
    console.error("Signup error:", error);

    return {
      success: false,
      message: "Something went wrong. Please try again.",
    };
  }
}