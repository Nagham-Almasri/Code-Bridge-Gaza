
"use server";
import { toActionError } from "@/utilities/actionResult";

import { getTokenFun } from "@/utilities/getTokenFun";


async function uploadPhotoFnImpl(formData) {
    const token = await getTokenFun()
  try {
    

    const data = await fetch(`${process.env.API}profile/me/photo`, {
      method: "POST",
      headers: {
        Authorization:`USER ${token}` ,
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

// Returns the error instead of throwing it: production hides thrown messages.
export async function uploadPhotoFn(...args) {
  try {
    return await uploadPhotoFnImpl(...args);
  } catch (error) {
    return toActionError(error);
  }
}
