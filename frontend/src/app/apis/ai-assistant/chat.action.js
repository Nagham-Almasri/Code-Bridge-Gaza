"use server";
import { toActionError } from "@/utilities/actionResult";

import { getTokenFun } from "@/utilities/getTokenFun";

async function chatFnImpl({ message, conversationId }) {
  const token = await getTokenFun();

  if (!token) {
    throw new Error("Unauthorized");
  }

  if (!message?.trim()) {
    throw new Error("Message is required");
  }

  const body = {
    message: message.trim(),
  };

  if (conversationId) {
    body.conversationId = conversationId;
  }

  const res = await fetch(
    `${process.env.API}ai-assistant/chat`,
    {
      method: "POST",
      headers: {
        Authorization: `USER ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    }
  );

  const payload = await res.json().catch(() => null);


  if (!res.ok) {
    throw new Error(
      payload?.message || "Failed to send message"
    );
  }

  return payload;
}

// Returns the error instead of throwing it: production hides thrown messages.
export async function chatFn(...args) {
  try {
    return await chatFnImpl(...args);
  } catch (error) {
    return toActionError(error);
  }
}
