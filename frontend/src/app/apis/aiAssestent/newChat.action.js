"use server";

import { getTokenFun } from "@/utilities/getTokenFun";

export async function handleNewChat(message) {
  try {
    const token = await getTokenFun();

   

    if (!token) {
      throw new Error("Authentication token not found");
    }

    const response = await fetch(
      `${process.env.API}ai-assistant/chat`,
      {
        method: "POST",
         headers: {
          Authorization: `USER ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(message),
      }
    );
    console.log(response,'response ai');
    
    

    const payload = await response.json();
    if (!response.ok) {
      throw new Error(payload.message || "Application failed");
    }
    console.log(payload,'payload ai');

    return payload;
  } catch (error) {
    throw new Error(error.message || "Something went wrong");
  }
}