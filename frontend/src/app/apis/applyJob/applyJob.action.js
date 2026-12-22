"use server";
import { toActionError } from "@/utilities/actionResult";

import { getTokenFun } from "@/utilities/getTokenFun";

async function applyJobFnImpl(jobId) {
  try {
    const token = await getTokenFun();

   

    if (!token) {
      throw new Error("Authentication token not found");
    }

    const response = await fetch(
      `${process.env.API}application/${jobId}/apply`,
      {
        method: "PATCH",
        headers: {
          Authorization: `USER ${token}`,
          'Content-type':'application/json'
        },
      }
    );
    
    
    

    const payload = await response.json();
    if (!response.ok) {
      throw new Error(payload.message || "Application failed");
    }
    


    return payload;
  } catch (error) {
    throw new Error(error.message || "Something went wrong");
  }
}

// Returns the error instead of throwing it: production hides thrown messages.
export async function applyJobFn(...args) {
  try {
    return await applyJobFnImpl(...args);
  } catch (error) {
    return toActionError(error);
  }
}
