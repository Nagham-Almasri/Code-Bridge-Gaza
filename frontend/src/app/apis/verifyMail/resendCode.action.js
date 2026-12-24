"use server";

export async function resendCodeFn(email) {
  try {




    const response = await fetch(
      `${process.env.API}auth/resend-otp`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      }
    );

    const payload = await response.json();
    console.log(payload,'resend payload');
    


    if (!response.ok || payload?.success === false) {
      const message = Array.isArray(payload?.message)
        ? payload.message.join(", ")
        : payload?.message;

      return {
        success: false,
        message: message || "Failed to resend OTP",
      };
    }

    return {
      success: true,
      message: "A new verification code has been sent!",
    };

  } catch (error) {
    return {
      success: false,
      message: "Something went wrong. Please try again.",
    };
  }
}