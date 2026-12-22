"use server";
import { toActionError } from "@/utilities/actionResult";

import { getTokenFun } from "@/utilities/getTokenFun";

async function addProfileSkillImpl(skill) {
  try {
    const token = await getTokenFun();

    const response = await fetch(`${process.env.API}profile/me/skills`, {
      method: "POST",
      headers: {
        Authorization: `USER ${token}`
      },
      body: JSON.stringify({ skill }),
    });

    const payload = await response.json();

    if (!response.ok) {
      throw new Error(payload.message || "Failed to add skill");
    }
    

    return payload;
  } catch (error) {
    throw new Error(error.message || "Something went wrong");
  }
}

// Returns the error instead of throwing it: production hides thrown messages.
export async function addProfileSkill(...args) {
  try {
    return await addProfileSkillImpl(...args);
  } catch (error) {
    return toActionError(error);
  }
}
