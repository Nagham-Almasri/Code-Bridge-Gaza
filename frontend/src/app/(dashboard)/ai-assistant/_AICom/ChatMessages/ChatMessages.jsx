
"use client";

import { useEffect, useRef } from "react";
import { HiOutlineSparkles } from "react-icons/hi2";

import ChatMessage from "../ChatMessage/ChatMessage";

export default function ChatMessages({ messages = [], isLoading = false }) {
  const messagesEndRef = useRef(null);

  useEffect(function () {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, isLoading]);

  return (
    <section className="flex min-h-[400px] flex-1 flex-col">
      <div className="mb-6 flex items-center gap-3 rounded-2xl border border-white/70 bg-white/80 px-5 py-4 shadow-sm backdrop-blur-md">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 text-white shadow-md shadow-violet-200">
          <HiOutlineSparkles className="text-2xl" />
        </div>

        <div className="min-w-0 flex-1">
          <h2 className="text-sm font-bold text-slate-900 md:text-base">
            CodeBridge AI
          </h2>

          <p className="text-xs text-slate-500">
            Your personal career assistant
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5">
          <span className="size-2 rounded-full bg-emerald-500" />
          <span className="text-xs font-medium text-emerald-700">
            Online
          </span>
        </div>
      </div>

      <div className="flex-1 space-y-6 overflow-y-auto px-1 py-4">
        {messages.map(function (message) {
          return (
            <ChatMessage
              key={message.id}
              message={message}
            />
          );
        })}

        {isLoading && (
          <div className="flex items-start gap-3">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 text-white">
              <HiOutlineSparkles className="text-lg" />
            </div>

            <div className="flex items-center gap-1 rounded-2xl rounded-bl-md border border-slate-100 bg-white px-5 py-4 shadow-sm">
              <span className="size-2 animate-bounce rounded-full bg-violet-400" />
              <span className="size-2 animate-bounce rounded-full bg-violet-400 [animation-delay:150ms]" />
              <span className="size-2 animate-bounce rounded-full bg-violet-400 [animation-delay:300ms]" />
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>
    </section>
  );
}
