"use client";

import { useState } from "react";
import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import { FiMenu, FiPlus } from "react-icons/fi";
import { LuSparkles } from "react-icons/lu";
import { toast } from "react-toastify";

import { chatFn } from "@/app/apis/ai-assistant/chat.action";

import ConversationSidebar from "../ConversationSidebar/ConversationSidebar";
import ChatMessages from "../ChatMessages/ChatMessages";
import ChatInput from "../ChatInput/ChatInput";
import WelcomeScreen from "../WelcomeScreen/WelcomeScreen";

export default function AiAssistantView() {
  const queryClient = useQueryClient();

  const [activeConversationId, setActiveConversationId] =
    useState(null);

  const [message, setMessage] = useState("");
  const [pendingMessage, setPendingMessage] = useState("");

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isDesktopSidebarOpen, setIsDesktopSidebarOpen] =
    useState(true);

  // Get Conversations
  const {
    data: conversationsData,
    isLoading: isConversationsLoading,
    isError: isConversationsError,
    refetch: refetchConversations,
  } = useQuery({
    queryKey: ["aiConversations"],

    queryFn: async ({ signal }) => {
      const res = await fetch(
        "/api/ai-assistant/conversations?page=1&limit=20",
        { signal }
      );

      const payload = await res.json();

      if (!res.ok) {
        throw new Error(
          payload.message || "Failed to fetch conversations"
        );
      }

      return payload;
    },
  });

  const conversations =
    conversationsData?.results || [];

  // Get Conversation Messages
  const {
    data: messages = [],
    isLoading: isMessagesLoading,
    isError: isMessagesError,
    refetch: refetchMessages,
  } = useQuery({
    queryKey: [
      "aiConversationMessages",
      activeConversationId,
    ],

    enabled: Boolean(activeConversationId),

    queryFn: async ({ signal }) => {
      const res = await fetch(
        `/api/ai-assistant/conversations/${activeConversationId}/messages?page=1&limit=50`,
        { signal }
      );

      const payload = await res.json();

      if (!res.ok) {
        throw new Error(
          payload.message || "Failed to fetch messages"
        );
      }

      return payload.results || [];
    },
  });

  // Send Message
  const {
    mutate: sendMessage,
    isPending: isSending,
  } = useMutation({
    mutationFn: chatFn,

    onSuccess: async (payload, variables) => {
      const conversationId =
        payload.conversationId ||
        variables.conversationId;

      if (!conversationId) {
        toast.error("Conversation ID was not returned");
        setPendingMessage("");
        return;
      }

      setActiveConversationId(conversationId);

      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["aiConversations"],
        }),

        queryClient.invalidateQueries({
          queryKey: [
            "aiConversationMessages",
            conversationId,
          ],
        }),
      ]);

      setPendingMessage("");
    },

    onError: (error, variables) => {
      toast.error(
        error.message || "Failed to send message"
      );

      setMessage(variables.message);
      setPendingMessage("");
    },
  });

  // Send Chat
  function handleSendMessage() {
    const trimmedMessage = message.trim();

    if (!trimmedMessage || isSending) return;

    setPendingMessage(trimmedMessage);
    setMessage("");

    sendMessage({
      message: trimmedMessage,
      conversationId: activeConversationId,
    });
  }

  // Start New Chat
  function handleNewChat() {
    if (isSending) return;

    setActiveConversationId(null);
    setMessage("");
    setPendingMessage("");
    setIsSidebarOpen(false);
  }

  // Select Conversation
  function handleSelectConversation(id) {
    if (isSending) return;

    setActiveConversationId(id);
    setMessage("");
    setPendingMessage("");
    setIsSidebarOpen(false);
  }

  // Delete Active Conversation
  function handleConversationDeleted(id) {
    if (activeConversationId === id) {
      handleNewChat();
    }
  }

  const activeConversation = conversations.find(
    (conversation) =>
      conversation._id === activeConversationId
  );

  const showWelcome =
    !activeConversationId && !pendingMessage;

  const sidebarProps = {
    conversations,
    activeConversationId,
    isLoading: isConversationsLoading,
    isError: isConversationsError,
    refetch: refetchConversations,
    onSelect: handleSelectConversation,
    onNewChat: handleNewChat,
    onDeleted: handleConversationDeleted,
    disabled: isSending,
  };

  return (
    <div className="flex h-full min-h-0 min-w-0 flex-col bg-[#F8FAFD] p-3 sm:p-5">

      <div className="relative flex min-h-0 flex-1 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        {/* Desktop Conversations Sidebar */}
        {isDesktopSidebarOpen && (
          <aside className="hidden w-[270px] shrink-0 border-r border-slate-200 lg:block xl:w-[290px]">

            <ConversationSidebar
              {...sidebarProps}
              onClose={() =>
                setIsDesktopSidebarOpen(false)
              }
            />

          </aside>
        )}

        {/* Mobile Overlay */}
        {isSidebarOpen && (
          <button
            type="button"
            aria-label="Close conversations"
            onClick={() => setIsSidebarOpen(false)}
            className="absolute inset-0 z-30 bg-slate-900/30 lg:hidden"
          />
        )}

        {/* Mobile Conversations Sidebar */}
        {isSidebarOpen && (
          <aside className="absolute inset-y-0 left-0 z-40 w-[280px] max-w-[85%] bg-white shadow-xl lg:hidden">

            <ConversationSidebar
              {...sidebarProps}
              onClose={() => setIsSidebarOpen(false)}
            />

          </aside>
        )}

        {/* Main Chat */}
        <main className="flex min-h-0 min-w-0 flex-1 flex-col">

          {/* Chat Header */}
          <header className="flex shrink-0 items-center justify-between gap-3 border-b border-slate-100 px-4 py-4 sm:px-6">

            <div className="flex min-w-0 items-center gap-3">

              <button
                type="button"
                aria-label="Open conversations"
                onClick={() => setIsSidebarOpen(true)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
              >
                <FiMenu size={21} />
              </button>

              {!isDesktopSidebarOpen && (
                <button
                  type="button"
                  aria-label="Open conversations"
                  onClick={() =>
                    setIsDesktopSidebarOpen(true)
                  }
                  className="hidden rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:block"
                >
                  <FiMenu size={21} />
                </button>
              )}

              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#3479E8] to-[#753FE0] text-white shadow-sm">

                <LuSparkles size={23} />

              </div>

              <div className="min-w-0">

                <h1 className="truncate text-sm font-bold text-slate-800 sm:text-base">
                  AI Career Assistant
                </h1>

                <p className="mt-1 truncate text-xs text-slate-400">
                  {activeConversation?.title ||
                    "Your personal career companion"}
                </p>

              </div>

            </div>

            <button
              type="button"
              disabled={isSending}
              onClick={handleNewChat}
              className="flex shrink-0 items-center gap-2 rounded-xl border border-violet-100 bg-violet-50 px-3 py-2.5 text-xs font-semibold text-violet-700 transition hover:bg-violet-100 disabled:opacity-50"
            >
              <FiPlus size={17} />

              <span className="hidden sm:inline">
                New Chat
              </span>

            </button>

          </header>

          {/* Chat Content */}
          {showWelcome ? (

            <WelcomeScreen
              onSelectPrompt={setMessage}
            />

          ) : (

            <ChatMessages
              messages={messages}
              conversationId={activeConversationId}
              pendingMessage={pendingMessage}
              isLoading={
                Boolean(activeConversationId) &&
                isMessagesLoading
              }
              isError={isMessagesError}
              isSending={isSending}
              refetch={refetchMessages}
            />

          )}

          {/* Message Input */}
          <ChatInput
            message={message}
            setMessage={setMessage}
            onSend={handleSendMessage}
            isSending={isSending}
            disabled={
              Boolean(activeConversationId) &&
              (isMessagesLoading || isMessagesError)
            }
          />

        </main>

      </div>

    </div>
  );
}