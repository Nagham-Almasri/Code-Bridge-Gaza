"use server";

import { getTokenFun } from "@/utilities/getTokenFun";

export async function addProfileSkill(skill) {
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
    console.log('add skill payload', payload);
    

    return payload;
  } catch (error) {
    throw new Error(error.message || "Something went wrong");
  }
}