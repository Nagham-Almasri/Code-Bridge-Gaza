"use server";

import { getTokenFun } from "@/utilities/getTokenFun";

export async function chatFn({ message, conversationId }) {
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

console.log("Chat API Status:", res.status);
console.log("Chat API Response:", JSON.stringify(payload, null, 2));

  if (!res.ok) {
    throw new Error(
      payload?.message || "Failed to send message"
    );
  }

  return payload;
}