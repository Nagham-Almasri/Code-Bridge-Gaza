
"use client";

import { useForm } from "react-hook-form";
import { FiPaperclip, FiMic, FiSend } from "react-icons/fi";

export default function ChatInput({ onSend, disabled = false }) {
  const {
    register,
    handleSubmit,
    reset,
    watch,
  } = useForm({
    defaultValues: {
      message: "",
    },
  });

  const message = watch("message");

  function handleSendMessage(data)  {
    const trimmedMessage = data.message.trim();

    if (!trimmedMessage || disabled) return;

    onSend(trimmedMessage);
    reset();
  };

  function handleKeyDown (e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(handleSendMessage)();
    }
  };

  return (
    <form
      onSubmit={handleSubmit(handleSendMessage)}
      className="mx-auto w-full max-w-[950px]"
    >
      <div className="flex items-end gap-2 rounded-2xl border border-slate-200 bg-white p-3 shadow-lg shadow-violet-100/50 transition focus-within:border-violet-300">
        <button
          type="button"
          disabled={disabled}
          aria-label="Attach file"
          className="mb-2 hidden size-9 shrink-0 items-center justify-center rounded-xl text-slate-400 transition hover:bg-violet-50 hover:text-violet-600 disabled:opacity-40 sm:flex"
        >
          <FiPaperclip className="text-lg" />
        </button>

        <textarea
          rows={1}
          maxLength={2000}
          placeholder="Ask me anything about your career..."
          disabled={disabled}
          onKeyDown={handleKeyDown}
          {...register("message")}
          className="max-h-32 min-h-11 flex-1 resize-none bg-transparent px-2 py-3 text-sm text-slate-700 outline-none placeholder:text-slate-400 disabled:opacity-60"
        />

        <button
          type="button"
          disabled={disabled}
          aria-label="Voice input"
          className="mb-2 hidden size-9 shrink-0 items-center justify-center rounded-xl text-slate-400 transition hover:bg-violet-50 hover:text-violet-600 disabled:opacity-40 sm:flex"
        >
          <FiMic className="text-lg" />
        </button>

        <button
          type="submit"
          disabled={!message?.trim() || disabled}
          aria-label="Send message"
          className="mb-1 flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 text-white shadow-md shadow-violet-200 transition hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-40"
        >
          <FiSend className="text-base" />
        </button>
      </div>

      <p className="mt-2 text-center text-[11px] text-slate-400">
        Press Enter to send · Shift + Enter for a new line
      </p>
    </form>
  );
}
