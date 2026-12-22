
"use server";
import { toActionError } from "@/utilities/actionResult";

import { getTokenFun } from "@/utilities/getTokenFun";

async function updateCourseStatusImpl(id, status) {
  const token = await getTokenFun();

  if (!token) {
    throw new Error("Authentication token not found");
  }

  const response = await fetch(
    `${process.env.API}admin/courses/${id}/status`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `ADMIN ${token}`,
      },
      body: JSON.stringify({ status }),
    }
  );

  const payload = await response.json();

  if (!response.ok) {
    throw new Error(
      payload.message || "Failed to update course status"
    );
  }

  return payload;
}

// Returns the error instead of throwing it: production hides thrown messages.
export async function updateCourseStatus(...args) {
  try {
    return await updateCourseStatusImpl(...args);
  } catch (error) {
    return toActionError(error);
  }
}
