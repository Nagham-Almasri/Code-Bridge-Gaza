
"use server";

import { getTokenFun } from "@/utilities/getTokenFun";


export async function uploadCompanyLogoFn(formData) {
    const token = await getTokenFun()
  try {
    

    const data = await fetch(`${process.env.API}company/upload-logo`, {
      method: "PATCH",
      headers: {
        Authorization:`COMPANY ${token}` ,
      },
      body: formData,
    });

    const payload = await data.json();
 
    if (!data.ok) {
      throw new Error(payload.message || "Upload failed");
    }

    return payload;

  } catch (error) {
    throw new Error(error.message || "Something went wrong");
  }
}
