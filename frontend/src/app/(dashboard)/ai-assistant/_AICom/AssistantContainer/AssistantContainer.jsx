
"use client";

import { useState } from "react";
import { useMutation } from "@tanstack/react-query";

import AssistantHero from "../AssistantHero/AssistantHero";
import QuickActions from "../QuickActions/QuickActions";
import ChatInput from "../ChatInput/ChatInput";
import ChatMessages from "../ChatMessages/ChatMessages";

import {
  handleNewChat,
  handleContinueChat,
} from "@/app/apis/aiAssestent/newChat.action";

export default function AssistantContainer() {
  const [messages, setMessages] = useState([]);
  const [conversationId, setConversationId] = useState(null);

  const { mutate: sendMessage, isPending } = useMutation({
    mutationFn: sendChatMessage,

    onSuccess: function (data) {
      setConversationId(data.conversation.id);

      setMessages(function (prevMessages) {
        return [
          ...prevMessages,
          {
            id: data.reply.id,
            role: "assistant",
            content: data.reply.content,
          },
        ];
      });
    },

    onError: function (error) {
      setMessages(function (prevMessages) {
        return [
          ...prevMessages,
          {
            id: Date.now(),
            role: "assistant",
            content: error.message || "Something went wrong.",
          },
        ];
      });
    },
  });

  async function sendChatMessage(data) {
    if (!conversationId) {
      return await handleNewChat(data.message);
    }

    return await handleContinueChat(conversationId, data.message);
  }

  function handleSendMessage(message) {
    if (!message.trim() || isPending) return;

    const newMessage = {
      id: Date.now(),
      role: "user",
      content: message,
    };

    setMessages(function (prevMessages) {
      return [...prevMessages, newMessage];
    });

    sendMessage({ message: message });
  }

  const hasStarted = messages.length > 0;

  return (
    <div className="relative z-10 mx-auto flex min-h-full w-full max-w-[1250px] flex-col">
      {!hasStarted ? (
        <div className="flex flex-1 flex-col justify-center gap-10">
          <AssistantHero />
          <QuickActions onSelect={handleSendMessage} />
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
