"use server";
import { toActionError } from "@/utilities/actionResult";

import { getTokenFun } from "@/utilities/getTokenFun";

async function enrollCourseImpl(id) {
  try {
    const token = await getTokenFun();

   

    if (!token) {
      throw new Error("Authentication token not found");
    }

    const response = await fetch(
      `${process.env.API}courses/${id}/enroll`,
      {
        method: "POST",
        headers: {
          Authorization: `USER ${token}`,
        },
      }
    );

    const payload = await response.json();

    if (!response.ok) {
      throw new Error(payload.message || "Enrollment failed");
    }

    return payload;
  } catch (error) {
    throw new Error(error.message || "Something went wrong");
  }
}

// Returns the error instead of throwing it: production hides thrown messages.
export async function enrollCourse(...args) {
  try {
    return await enrollCourseImpl(...args);
  } catch (error) {
    return toActionError(error);
  }
}
