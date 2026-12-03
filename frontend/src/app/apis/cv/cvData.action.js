
"use server";

import { getTokenFun } from "@/utilities/getTokenFun";

export async function handleCVData(formData) {
  try {
    const token = await getTokenFun();

    if (!token) {
      throw new Error("Authentication token not found");
    }

    const response = await fetch(`${process.env.API}cv/me`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `USER ${token}`,
      },
      body: JSON.stringify(formData),
    });

    const payload = await response.json();

    console.log("CV Data:", payload);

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
