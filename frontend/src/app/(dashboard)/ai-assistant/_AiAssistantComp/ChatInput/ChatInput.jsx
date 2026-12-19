"use client";

import { useEffect, useRef } from "react";

import {
  FiArrowUp,
  FiLoader,
} from "react-icons/fi";

import { LuSparkles } from "react-icons/lu";

export default function ChatInput({
  message,
  setMessage,
  onSend,
  isSending,
  disabled,
}) {
  const textareaRef = useRef(null);

  useEffect(() => {
    const textarea = textareaRef.current;

    if (!textarea) return;

    textarea.style.height = "auto";

    textarea.style.height = `${Math.min(
      textarea.scrollHeight,
      150
    )}px`;
  }, [message]);

  function handleSubmit(e) {
    e.preventDefault();

    if (!message.trim() || isSending || disabled) {
      return;
    }

    onSend();
  }

  function handleKeyDown(e) {
    if (
      e.key === "Enter" &&
      !e.shiftKey &&
      !e.nativeEvent.isComposing
    ) {
      e.preventDefault();

      if (message.trim() && !isSending && !disabled) {
        onSend();
      }
    }
  }

  return (
    <div className="shrink-0 border-t border-slate-100 bg-white px-3 pb-3 pt-4 sm:px-6 sm:pb-4">

      <div className="mx-auto max-w-[850px]">

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-slate-200 bg-white p-3 shadow-[0_4px_25px_rgba(50,40,100,0.05)] transition focus-within:border-violet-400 focus-within:ring-2 focus-within:ring-violet-100 sm:p-4"
        >

          <textarea
            ref={textareaRef}
            rows={1}
            aria-label="Chat message"
            value={message}
            disabled={isSending || disabled}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about your career, skills, or learning path..."
            className="max-h-[150px] min-h-[35px] w-full resize-none bg-transparent text-sm leading-6 text-slate-700 outline-none placeholder:text-slate-400 disabled:opacity-60"
          />

          <div className="mt-2 flex items-center justify-between gap-3">

            <div className="flex items-center gap-1.5 text-[11px] font-medium text-violet-500">

              <LuSparkles size={15} />

              CodeBridge AI

            </div>

            <button
              type="submit"
              aria-label="Send message"
              disabled={
                !message.trim() ||
                isSending ||
                disabled
              }
              className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#4939A1] to-[#7950D5] text-white shadow-sm transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
            >

              {isSending ? (
                <FiLoader
                  size={19}
                  className="animate-spin"
                />
              ) : (
                <FiArrowUp size={22} />
              )}

            </button>

          </div>

        </form>

        <p className="mt-3 text-center text-[10px] leading-4 text-slate-400 sm:text-[11px]">
          AI can make mistakes. Always verify important
          career and learning information.
        </p>

      </div>

    </div>
  );
}