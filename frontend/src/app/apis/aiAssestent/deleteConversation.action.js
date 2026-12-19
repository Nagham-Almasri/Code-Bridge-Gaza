"use server";

import { getTokenFun } from "@/utilities/getTokenFun";

export async function deleteConversation(conversationId) {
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