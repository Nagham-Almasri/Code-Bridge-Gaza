
"use server";

import { getTokenFun } from "@/utilities/getTokenFun";

async function sendChatRequest(body) {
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
        body: JSON.stringify(body),
        cache: "no-store",
      }
    );

    const payload = await response.json();

    if (!response.ok) {
      throw new Error(payload.message || "Failed to send message");
    }

    return payload;
  } catch (error) {
    throw new Error(error.message || "Something went wrong");
  }
}

export async function handleNewChat(message) {
  return sendChatRequest({ message });
}

export async function handleContinueChat(conversationId, message) {
  return sendChatRequest({ conversationId, message });
}




