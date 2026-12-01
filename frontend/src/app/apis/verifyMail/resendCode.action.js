'use server'
export async function resendCodeFn(email) {
  const data = await fetch(`${process.env.API}auth/resend-otp`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email }),
  });

  const payload = await data.json();

  if (!data.ok) {
    throw new Error(payload.message || "Failed to resend OTP");
  }

  return payload;
}
