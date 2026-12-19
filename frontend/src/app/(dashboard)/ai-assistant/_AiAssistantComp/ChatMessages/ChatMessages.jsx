"use client";

import { useEffect, useRef, useState } from "react";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import ChatMessagesSkeleton from "../ChatMessagesSkeleton/ChatMessagesSkeleton";

import {
  FiUser,
  FiCopy,
  FiCheck,
  FiMessageCircle,
} from "react-icons/fi";

import { LuSparkles } from "react-icons/lu";

import StatesHandler from "@/app/_Components/StatesHandler/StatesHandler";

export default function ChatMessages({
  messages,
  conversationId,
  pendingMessage,
  isLoading,
  isError,
  isSending,
  refetch,
}) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [
    messages,
    pendingMessage,
    isSending,
    conversationId,
  ]);

  return (
    <div className="min-h-0 flex-1 overflow-y-auto bg-white">

      <div className="mx-auto max-w-[850px] space-y-7 px-4 py-6 sm:px-8 sm:py-8">

        {isLoading && !pendingMessage ? (

          <ChatMessagesSkeleton />

        ) : isError ? (

          <StatesHandler
            type="error"
            title="Unable to load messages"
            description="Something went wrong while loading this conversation."
            action={
              <button
                type="button"
                onClick={() => refetch()}
                className="rounded-xl bg-violet-50 px-4 py-2.5 text-xs font-semibold text-violet-700"
              >
                Try Again
              </button>
            }
          />

        ) : messages.length === 0 && !pendingMessage ? (

          <StatesHandler
            type="empty"
            icon={FiMessageCircle}
            title="Start a conversation"
            description="Send a message to your AI career assistant."
          />

        ) : (

          <>
            {messages.map((message, index) => (
              <MessageBubble
                key={message._id || index}
                message={message}
              />
            ))}

            {/* Temporary User Message */}
            {pendingMessage &&
              messages[messages.length - 1]?.content !==
                pendingMessage && (
                <MessageBubble
                  message={{
                    role: "user",
                    content: pendingMessage,
                  }}
                />
              )}

            {/* AI Thinking */}
            {isSending && <ThinkingIndicator />}

          </>

        )}

        <div ref={bottomRef} />

      </div>

    </div>
  );
}


// ========================================
// Message Bubble
// ========================================

function MessageBubble({ message }) {
  const [isCopied, setIsCopied] = useState(false);

  const isUser = message.role?.toLowerCase() === "user";

  const content = message.content || "";

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(content);

      setIsCopied(true);

      setTimeout(() => {
        setIsCopied(false);
      }, 1500);
    } catch {
      setIsCopied(false);
    }
  }

  if (isUser) {
    return (
      <div className="flex items-start justify-end gap-3">

        <div className="max-w-[85%] whitespace-pre-wrap break-words rounded-2xl rounded-tr-sm bg-[#F0EBFF] px-4 py-3.5 text-sm leading-7 text-[#373052] sm:max-w-[78%] sm:px-5">

          {content}

        </div>

        <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-500">

          <FiUser size={18} />

        </div>

      </div>
    );
  }

  return (
    <div className="flex min-w-0 items-start gap-3">

      {/* AI Avatar */}
      <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#3479E8] to-[#753FE0] text-white">

        <LuSparkles size={19} />

      </div>

      {/* AI Response */}
      <div className="min-w-0 flex-1">

        <h3 className="mb-2 text-xs font-bold text-slate-800">
          CodeBridge AI
        </h3>

        <div className="min-w-0 break-words text-sm leading-7 text-slate-700">

          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              h1: ({ children }) => (
                <h1 className="mb-3 mt-5 text-xl font-bold text-slate-900">
                  {children}
                </h1>
              ),

              h2: ({ children }) => (
                <h2 className="mb-3 mt-5 text-lg font-bold text-slate-900">
                  {children}
                </h2>
              ),

              h3: ({ children }) => (
                <h3 className="mb-2 mt-4 text-base font-bold text-slate-800">
                  {children}
                </h3>
              ),

              p: ({ children }) => (
                <p className="mb-3 leading-7">
                  {children}
                </p>
              ),

              ul: ({ children }) => (
                <ul className="mb-4 list-disc space-y-2 pl-5">
                  {children}
                </ul>
              ),

              ol: ({ children }) => (
                <ol className="mb-4 list-decimal space-y-2 pl-5">
                  {children}
                </ol>
              ),

              strong: ({ children }) => (
                <strong className="font-bold text-slate-900">
                  {children}
                </strong>
              ),

              blockquote: ({ children }) => (
                <blockquote className="my-4 border-l-4 border-violet-300 bg-violet-50 px-4 py-2 text-slate-600">
                  {children}
                </blockquote>
              ),

              pre: ({ children }) => (
                <pre className="my-4 max-w-full overflow-x-auto rounded-xl bg-[#1E293B] p-4 text-xs leading-6 text-slate-100">
                  {children}
                </pre>
              ),

              code: ({ children, className }) => (
                <code
                  className={
                    className ||
                    "rounded bg-slate-100 px-1 py-0.5 text-xs"
                  }
                >
                  {children}
                </code>
              ),

              a: ({ children, href }) => (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="break-all font-medium text-violet-600 underline"
                >
                  {children}
                </a>
              ),

              table: ({ children }) => (
                <div className="my-4 overflow-x-auto">
                  <table className="w-full border-collapse text-left text-xs">
                    {children}
                  </table>
                </div>
              ),

              th: ({ children }) => (
                <th className="border border-slate-200 bg-slate-50 p-3 font-bold">
                  {children}
                </th>
              ),

              td: ({ children }) => (
                <td className="border border-slate-200 p-3">
                  {children}
                </td>
              ),
            }}
          >
            {content}
          </ReactMarkdown>

        </div>

        {/* Copy Response */}
        <button
          type="button"
          onClick={handleCopy}
          className="mt-2 inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
        >
          {isCopied ? (
            <>
              <FiCheck className="text-emerald-500" />
              Copied
            </>
          ) : (
            <>
              <FiCopy size={14} />
              Copy
            </>
          )}
        </button>

      </div>

    </div>
  );
}


// ========================================
// Thinking Indicator
// ========================================

function ThinkingIndicator() {
  return (
    <div className="flex items-start gap-3">

      <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#3479E8] to-[#753FE0] text-white">

        <LuSparkles size={19} />

      </div>

      <div className="pt-1">

        <h3 className="text-xs font-bold text-slate-800">
          CodeBridge AI
        </h3>

        <div className="mt-3 flex items-center gap-3">

          <div className="flex items-center gap-1">

            <span className="size-2 animate-bounce rounded-full bg-violet-400 [animation-delay:-0.3s]" />

            <span className="size-2 animate-bounce rounded-full bg-violet-500 [animation-delay:-0.15s]" />

            <span className="size-2 animate-bounce rounded-full bg-violet-600" />

          </div>

          <span className="text-xs text-slate-400">
            Thinking...
          </span>

        </div>

      </div>

    </div>
  );
}


