
"use server";

import { getTokenFun } from "@/utilities/getTokenFun";

export async function uploadCV(formData) {
  try {
    const token = await getTokenFun();

    if (!token) {
      throw new Error("Authentication token not found");
    }

    const response = await fetch(`${process.env.API}cv/me`, {
      method: "POST",
      headers: {
        Authorization: `USER ${token}`,
      },
      body: formData,
    });

    const payload = await response.json();

   

    if (!response.ok) {
      throw new Error(
        payload.message || "Something went wrong"
      );
    }

    return payload;

  } catch (error) {
    throw new Error(error.message || "Something went wrong");
  }
}
