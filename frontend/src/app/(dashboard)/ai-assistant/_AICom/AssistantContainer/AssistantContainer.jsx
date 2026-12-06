
"use client";

import { useState } from "react";
import { useMutation } from "@tanstack/react-query";

import AssistantHero from "../AssistantHero/AssistantHero";
import QuickActions from "../QuickActions/QuickActions";
import ChatInput from "../ChatInput/ChatInput";
import ChatMessages from "../ChatMessages/ChatMessages";
import { handleNewChat } from "@/app/apis/aiAssestent/newChat.action";

export default function AssistantContainer() {
  const [messages, setMessages] = useState([]);

  const { mutate: sendMessage, isPending } = useMutation({
    mutationFn: handleNewChat,

    onSuccess: (data) => {
      console.log("AI response:", data);

      // سنضيف رد المساعد بعد تحديد شكل الـ response.
    },

    onError: (error) => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now(),
          role: "assistant",
          content: error.message || "Something went wrong. Please try again.",
        },
      ]);
    },
  });

  const handleSendMessage = (message) => {
    if (!message.trim() || isPending) return;

    setMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        role: "user",
        content: message,
      },
    ]);

    sendMessage({ message });
  };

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
