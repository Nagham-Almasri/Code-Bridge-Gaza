'use server'
export async function verifyEmailFn(formData) {
  const data = await fetch(`${process.env.API}auth/verify-email`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(formData),
  });

  const payload = await data.json();

  if (!data.ok) {
    throw new Error(payload.message || "Email verification failed");
  }

  return payload;
}