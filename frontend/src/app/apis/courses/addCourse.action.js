
"use server";
import { toActionError } from "@/utilities/actionResult";

import { getTokenFun } from "@/utilities/getTokenFun";

async function addCourseImpl(formData) {
  try {
    const token = await getTokenFun();

    if (!token) {
      throw new Error("Authentication token not found");
    }

    const response = await fetch(
      `${process.env.API}admin/courses`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `ADMIN ${token}`,
        },
        body: JSON.stringify(formData),
      }
    );

    const payload = await response.json();

    if (!response.ok) {
      throw new Error(
        Array.isArray(payload.message)
          ? payload.message.join(", ")
          : payload.message || "Failed to add course"
      );
    }

    return payload;

  } catch (error) {
    throw new Error(error.message || "Something went wrong");
  }
}

// Returns the error instead of throwing it: production hides thrown messages.
export async function addCourse(...args) {
  try {
    return await addCourseImpl(...args);
  } catch (error) {
    return toActionError(error);
  }
}
