"use server";
import { toActionError } from "@/utilities/actionResult";

import { getTokenFun } from "@/utilities/getTokenFun";

async function dropCourseImpl(id) {
  try {
     const token = await getTokenFun();
    
    
        if (!token) {
          throw new Error("Authentication token not found");
        }
    
    const response = await fetch(`${process.env.API}courses/${id}/enroll`, {
      method: "DELETE",
      headers:{
        Authorization: `USER ${token}`
      }
    });

    const payload = await response.json();

    if (!response.ok) {
      throw new Error(payload.message || "Failed to drop course");
    }    

    return payload;
  } catch (error) {
    throw new Error(error.message || "Something went wrong");
  }
}

// Returns the error instead of throwing it: production hides thrown messages.
export async function dropCourse(...args) {
  try {
    return await dropCourseImpl(...args);
  } catch (error) {
    return toActionError(error);
  }
}
