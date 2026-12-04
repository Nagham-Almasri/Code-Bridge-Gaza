"use server";

import { getTokenFun } from "@/utilities/getTokenFun";

export async function applyJobFn(jobId) {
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
    console.log(response,'response apply');
    
    

    const payload = await response.json();
    if (!response.ok) {
      throw new Error(payload.message || "Application failed");
    }
    console.log(payload,'payload apply');

    return payload;
  } catch (error) {
    throw new Error(error.message || "Something went wrong");
  }
}