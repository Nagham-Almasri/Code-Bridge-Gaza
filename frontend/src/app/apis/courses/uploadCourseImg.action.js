
"use server";
import { toActionError } from "@/utilities/actionResult";

import { getTokenFun } from "@/utilities/getTokenFun";

async function uploadCourseImageImpl(courseId, image) {
  try {
    const token = await getTokenFun();

    if (!token) {
      throw new Error("Authentication token not found");
    }

    const formData = new FormData();
    formData.append("image", image);

    const response = await fetch(
      `${process.env.API}admin/courses/${courseId}/image`,
      {
        method: "PATCH",
        headers: {
          Authorization: `ADMIN ${token}`,
        },
        body: formData,
      }
    );

    const payload = await response.json();

    if (!response.ok) {
      throw new Error(
        payload.message || "Failed to upload course image"
      );
    }

    return payload;
  } catch (error) {
    throw new Error(error.message || "Something went wrong");
  }
}

// Returns the error instead of throwing it: production hides thrown messages.
export async function uploadCourseImage(...args) {
  try {
    return await uploadCourseImageImpl(...args);
  } catch (error) {
    return toActionError(error);
  }
}
