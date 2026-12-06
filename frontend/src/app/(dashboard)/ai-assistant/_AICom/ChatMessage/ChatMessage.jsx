
import { FiUser } from "react-icons/fi";
import { HiOutlineSparkles } from "react-icons/hi2";

export default function ChatMessage({ message }) {
  const isUser = message.role === "user";

  return (
    <div
      className={`flex w-full gap-3 ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      {/* Assistant Avatar */}
      {!isUser && (
        <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 text-white shadow-sm">
          <HiOutlineSparkles className="text-lg" />
        </div>
      )}

      {/* Message */}
      <div
        className={`max-w-[85%] rounded-2xl px-4 py-3 shadow-sm md:max-w-[70%] ${
          isUser
            ? "rounded-br-md bg-gradient-to-br from-blue-500 to-violet-600 text-white"
            : "rounded-bl-md border border-slate-100 bg-white text-slate-700"
        }`}
      >
        <p className="whitespace-pre-wrap break-words text-sm leading-7">
          {message.content}
        </p>
      </div>

      {/* User Avatar */}
      {isUser && (
        <div className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-violet-100 bg-white text-violet-600">
          <FiUser className="text-base" />
        </div>
      )}
    </div>
  );
}
