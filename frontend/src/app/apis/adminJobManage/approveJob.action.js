"use server";

import { getTokenFun } from "@/utilities/getTokenFun";

export async function approveJob(jobId) {
  try {
    const token = await getTokenFun();

   

    if (!token) {
      throw new Error("Authentication token not found");
    }

    const response = await fetch(
      `${process.env.API}admin/jobs/${jobId}/approve`,
      {
        method: "PATCH",
        headers: {
          Authorization: `ADMIN ${token}`
        },
      }
    );



    const payload = await response.json();
    if (!response.ok) {
      throw new Error(payload.message || "Approvement failed");
    }


    return payload;
  } catch (error) {
    throw new Error(error.message || "Something went wrong");
  }
}