"use server";
import { toActionError } from "@/utilities/actionResult";

import { getTokenFun } from "@/utilities/getTokenFun";

async function deleteConversationImpl(conversationId) {
  const token = await getTokenFun();

  if (!token) {
    throw new Error("Unauthorized");
  }

  const res = await fetch(
    `${process.env.API}ai-assistant/conversations/${conversationId}`,
    {
      method: "DELETE",
      headers: {
        Authorization: `USER ${token}`,
      },
    }
  );

  const payload = await res.json().catch(() => null);

  if (!res.ok) {
    throw new Error(
      payload?.message || "Failed to delete conversation"
    );
  }

  return payload;
}

// Returns the error instead of throwing it: production hides thrown messages.
export async function deleteConversation(...args) {
  try {
    return await deleteConversationImpl(...args);
  } catch (error) {
    return toActionError(error);
  }
}
