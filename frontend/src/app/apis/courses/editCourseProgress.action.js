
"use server";

import { getTokenFun } from "@/utilities/getTokenFun";

export async function editCourseProgress(id,progress) {
  try {
    const token = await getTokenFun();

    if (!token) {
      throw new Error("Authentication token not found");
    }

    const response = await fetch(
      `${process.env.API}courses/${id}/progress`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `USER ${token}`,
        },
        body: JSON.stringify(progress),
      }
    );

    const payload = await response.json();

    if (!response.ok) {
      throw new Error(
        Array.isArray(payload.message)
          ? payload.message.join(", ")
          : payload.message || "Failed to Update course progress"
      );
    }

    return payload;

  } catch (error) {
    throw new Error(error.message || "Something went wrong");
  }
}
