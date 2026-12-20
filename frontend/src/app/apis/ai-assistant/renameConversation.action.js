"use server";

import { getTokenFun } from "@/utilities/getTokenFun";

export async function renameConversation({
  conversationId,
  title,
}) {
  const token = await getTokenFun();

  if (!token) {
    throw new Error("Unauthorized");
  }

  if (!title?.trim()) {
    throw new Error("Conversation title is required");
  }

  const res = await fetch(
    `${process.env.API}ai-assistant/conversations/${conversationId}`,
    {
      method: "PATCH",
      headers: {
        Authorization: `USER ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: title.trim(),
      }),
    }
  );

  const payload = await res.json().catch(() => null);

  if (!res.ok) {
    throw new Error(
      payload?.message || "Failed to rename conversation"
    );
  }

  return payload;
}