"use server";

import { getTokenFun } from "@/utilities/getTokenFun";

export async function deleteCourse(id) {
  try {
     const token = await getTokenFun();
    
       
    
        if (!token) {
          throw new Error("Authentication token not found");
        }
    
    const response = await fetch(`${process.env.API}admin/courses/${id}`, {
      method: "DELETE",
      headers:{
        Authorization: `ADMIN ${token}`
      }
    });

    const payload = await response.json();

    if (!response.ok) {
      throw new Error(payload.message || "Failed to delete course");
    }

    return payload;
  } catch (error) {
    throw new Error(error.message || "Something went wrong");
  }
}