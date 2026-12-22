"use server";
import { toActionError } from "@/utilities/actionResult";

import { getTokenFun } from "@/utilities/getTokenFun";

async function renameConversationImpl({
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

// Returns the error instead of throwing it: production hides thrown messages.
export async function renameConversation(...args) {
  try {
    return await renameConversationImpl(...args);
  } catch (error) {
    return toActionError(error);
  }
}
