
"use client";

import { useState } from "react";
import { useMutation } from "@tanstack/react-query";

import ChatInput from "../ChatInput/ChatInput";
import ChatMessages from "../ChatMessages/ChatMessages";

import {
  handleNewChat,
  handleContinueChat,
} from "@/app/apis/aiAssestent/newChat.action";

import WelcomeMessage from "../WelcomeMessage/WelcomeMessage";

export default function AssistantContainer() {
  const [messages, setMessages] = useState([]);
  const [conversationId, setConversationId] = useState(null);
  const [lastMessage, setLastMessage] = useState("");

  const { mutate: sendMessage, isPending, reset } = useMutation({
    mutationFn: async (message) => {
      if (!conversationId) {
        return await handleNewChat(message);
      }

      return await handleContinueChat(conversationId, message);
    },

    onSuccess: (data) => {
      setConversationId(data.conversation.id);

      setMessages((prev) => [
        ...prev,
        {
          id: data.reply.id,
          role: "assistant",
          content: data.reply.content,
        },
      ]);

      setLastMessage("");
    },

    onError: (error) => {
      console.error(error);
    },
  });

  function handleSendMessage(message) {
    if (!message.trim() || isPending) return;

    reset();
    setLastMessage(message);

    setMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        role: "user",
        content: message,
      },
    ]);

    sendMessage(message);
  }

  function handleRetry() {
    if (!lastMessage || isPending) return;

    reset();

    setMessages((prev) => prev.slice(0, -1));

    sendMessage(lastMessage);
  }

  const hasStarted = messages.length > 0;

  return (
    <div className="relative z-10 mx-auto flex min-h-full w-full max-w-[1250px] flex-col">

      {!hasStarted ? (
        <div className="mt-7 flex flex-1 flex-col justify-center gap-10">
          <WelcomeMessage />
        </div>
      ) : (
        <ChatMessages
          messages={messages}
          isLoading={isPending}
        />
      )}

  
      <div className="mt-8 w-full">
        <ChatInput
          onSend={handleSendMessage}
          disabled={isPending}
        />
      </div>
    </div>
  );
}
