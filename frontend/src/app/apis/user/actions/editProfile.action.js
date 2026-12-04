
"use server";

import { getTokenFun } from "@/utilities/getTokenFun";


export async function editProfileData(formData) {
    const token = await getTokenFun()
  try {

    

    const data = await fetch(`${process.env.API}profile/me`, {
      method: "PATCH",
      headers: {
        Authorization:`USER ${token}` ,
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
