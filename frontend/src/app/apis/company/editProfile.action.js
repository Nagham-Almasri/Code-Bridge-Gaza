
"use server";
import { toActionError } from "@/utilities/actionResult";

import { getTokenFun } from "@/utilities/getTokenFun";


async function editCompanyProfileImpl(formData) {
    const token = await getTokenFun()
  try {

    

    const data = await fetch(`${process.env.API}company/update-company`, {
      method: "PATCH",
      headers: {
        Authorization:`COMPANY ${token}` ,
        'Content-type':'application/json'
      },
        body: JSON.stringify(formData),
    });

    const payload = await data.json();

    if (!data.ok) {
      throw new Error(payload.message || "Uploading data failed");
    }


    return payload;

  } catch (error) {
    throw new Error(error.message || "Something went wrong");
  }
}

// Returns the error instead of throwing it: production hides thrown messages.
export async function editCompanyProfile(...args) {
  try {
    return await editCompanyProfileImpl(...args);
  } catch (error) {
    return toActionError(error);
  }
}
