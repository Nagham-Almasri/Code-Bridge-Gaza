"use server";

import { getTokenFun } from "@/utilities/getTokenFun";

export async function dropCourse(id) {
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
    console.log(payload,'drop payload');
    

    return payload;
  } catch (error) {
    throw new Error(error.message || "Something went wrong");
  }
}