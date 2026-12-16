
"use server";

import { getTokenFun } from "@/utilities/getTokenFun";

export async function addJob(formData) {
  try {
    const token = await getTokenFun();

    if (!token) {
      throw new Error("Authentication token not found");
    }

    const response = await fetch(
      `${process.env.API}company/jobs`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `COMPANY ${token}`,
        },
        body: JSON.stringify(formData),
      }
    );

    const payload = await response.json();

    if (!response.ok) {
      throw new Error(
        Array.isArray(payload.message)
          ? payload.message.join(", ")
          : payload.message || "Failed to add Job"
      );
    }
    console.log(payload,'job payload');
    
  
    return payload;

  } catch (error) {
    throw new Error(error.message || "Something went wrong");
  }
}
