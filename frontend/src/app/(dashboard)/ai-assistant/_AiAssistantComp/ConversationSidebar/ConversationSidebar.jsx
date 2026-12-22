
"use client";

import { useState } from "react";

import {
  FiPlus,
  FiSearch,
  FiMessageSquare,
  FiMoreHorizontal,
  FiEdit2,
  FiTrash2,
  FiCheck,
  FiX,
  FiLoader,
  FiSidebar,
} from "react-icons/fi";

import { LuSparkles } from "react-icons/lu";

import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import { toast } from "react-toastify";

import StatesHandler from "@/app/_Components/StatesHandler/StatesHandler";

import { renameConversation } from "@/app/apis/ai-assistant/renameConversation.action";
import { unwrapAction } from "@/utilities/actionResult";
import { deleteConversation } from "@/app/apis/ai-assistant/deleteConversation.action";

import ConversationSidebarSkeleton from "../ConversationSidebarSkeleton/ConversationSidebarSkeleton";

export default function ConversationSidebar({
  conversations = [],
  activeConversationId,
  isLoading,
  isError,
  refetch,
  onSelect,
  onNewChat,
  onDeleted,
  onClose,
  disabled,
}) {
  const [search, setSearch] = useState("");

  // Search Conversations
  const filteredConversations = conversations.filter(
    (conversation) =>
      (conversation.title || "New Conversation")
        .toLowerCase()
        .includes(search.trim().toLowerCase())
  );

  return (
    <div className="flex h-full min-h-0 flex-col bg-[#F8FAFC]">

      {/* Sidebar Header */}
      <div className="shrink-0 space-y-4 border-b border-slate-100 p-4">

        <div className="flex items-center justify-between">

          <h2 className="text-sm font-bold text-slate-800">
            Conversations
          </h2>

          <button
            type="button"
            aria-label="Close sidebar"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-200 hover:text-slate-700"
          >
            <FiSidebar size={18} />
          </button>

        </div>

        {/* New Chat */}
        <button
          type="button"
          disabled={disabled}
          onClick={onNewChat}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#4939A1] to-[#7950D5] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <FiPlus size={19} />
          New Chat
        </button>

        {/* Search */}
        <div className="relative">

          <FiSearch
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            aria-label="Search conversations"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search conversations..."
            className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 text-xs text-slate-700 outline-none placeholder:text-slate-400 focus:border-violet-400 focus:ring-2 focus:ring-violet-100"
          />

        </div>

      </div>

      {/* Conversations List */}
      <div className="min-h-0 flex-1 overflow-y-auto p-3">

        <p className="mb-3 px-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
          Recent Chats
        </p>

        {isLoading ? (

          <ConversationSidebarSkeleton />

        ) : isError ? (

          <StatesHandler
            type="error"
            title="Unable to load chats"
            description="Something went wrong while loading conversations."
            action={
              <button
                type="button"
                onClick={() => refetch()}
                className="text-xs font-semibold text-violet-600"
              >
                Try Again
              </button>
            }
          />

        ) : filteredConversations.length === 0 ? (

          <StatesHandler
            type="empty"
            icon={FiMessageSquare}
            title={
              search
                ? "No matching chats"
                : "No conversations yet"
            }
            description={
              search
                ? "Try another search."
                : "Start a new chat with your AI assistant."
            }
          />

        ) : (

          <div className="space-y-1">

            {filteredConversations.map((conversation) => (

              <ConversationItem
                key={conversation.id}
                conversation={conversation}
                isActive={
                  activeConversationId === conversation.id
                }
                onSelect={onSelect}
                onDeleted={onDeleted}
                disabled={disabled}
              />

            ))}

          </div>

        )}

      </div>

      {/* Sidebar Footer */}
      <div className="shrink-0 border-t border-slate-100 p-4">

        <div className="rounded-xl border border-violet-100 bg-gradient-to-br from-violet-50 to-blue-50 p-4">

          <LuSparkles
            size={22}
            className="text-violet-600"
          />

          <h3 className="mt-3 text-xs font-bold text-violet-800">
            Your Career Companion
          </h3>

          <p className="mt-2 text-[11px] leading-5 text-slate-500">
            Learn new skills, explore opportunities and
            build your professional future.
          </p>

        </div>

      </div>

    </div>
  );
}


// ========================================
// Conversation Item
// ========================================

function ConversationItem({
  conversation,
  isActive,
  onSelect,
  onDeleted,
  disabled,
}) {
  const queryClient = useQueryClient();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const [title, setTitle] = useState(
    conversation.title || ""
  );

  // IMPORTANT: API returns id, not _id
  const id = conversation.id;

  // Rename Conversation
  const {
    mutate: renameChat,
    isPending: isRenaming,
  } = useMutation({
    mutationFn: unwrapAction(renameConversation),

    onSuccess: async () => {
      toast.success("Conversation renamed");

      setIsEditing(false);
      setIsMenuOpen(false);

      await queryClient.invalidateQueries({
        queryKey: ["aiConversations"],
      });
    },

    onError: (error) => {
      toast.error(
        error?.message || "Failed to rename conversation"
      );
    },
  });

  // Delete Conversation
  const {
    mutate: removeChat,
    isPending: isDeleting,
  } = useMutation({
    mutationFn: unwrapAction(deleteConversation),

    onSuccess: async () => {
      toast.success("Conversation deleted");

      onDeleted(id);

      await queryClient.cancelQueries({
        queryKey: ["aiConversationMessages", id],
      });

      queryClient.removeQueries({
        queryKey: ["aiConversationMessages", id],
      });

      await queryClient.invalidateQueries({
        queryKey: ["aiConversations"],
      });
    },

    onError: (error) => {
      toast.error(
        error?.message || "Failed to delete conversation"
      );
    },
  });

  const isPending =
    disabled || isRenaming || isDeleting;

  // Rename
  function handleRename() {
    if (!title.trim() || isPending || !id) return;

    renameChat({
      conversationId: id,
      title: title.trim(),
    });
  }

  // Delete
  function handleDelete() {
    if (isPending || !id) return;

    removeChat(id);
  }

  // Start Editing
  function startEditing() {
    setTitle(conversation.title || "");
    setIsEditing(true);
    setIsMenuOpen(false);
  }

  return (
    <div className="min-w-0">

      {isEditing ? (

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleRename();
          }}
          className="flex items-center gap-1 rounded-xl border border-violet-200 bg-white p-2"
        >

          <input
            autoFocus
            aria-label="Conversation title"
            value={title}
            disabled={isPending}
            onChange={(e) => setTitle(e.target.value)}
            className="min-w-0 flex-1 bg-transparent px-1 text-xs text-slate-700 outline-none"
          />

          <button
            type="submit"
            title="Save title"
            disabled={isPending || !title.trim()}
            className="rounded-lg p-1.5 text-emerald-600 hover:bg-emerald-50 disabled:opacity-50"
          >
            {isRenaming ? (
              <FiLoader className="animate-spin" />
            ) : (
              <FiCheck size={16} />
            )}
          </button>

          <button
            type="button"
            title="Cancel"
            disabled={isPending}
            onClick={() => setIsEditing(false)}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 disabled:opacity-50"
          >
            <FiX size={16} />
          </button>

        </form>

      ) : (

        <div
          className={`group flex min-w-0 items-center gap-1 rounded-xl px-2 py-1.5 transition ${
            isActive
              ? "bg-[#EDE9FE] text-violet-700"
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >

          {/* Select Conversation */}
          <button
            type="button"
            disabled={isPending}
            onClick={() => onSelect(id)}
            className="flex min-w-0 flex-1 items-center gap-2.5 px-1 py-2 text-left disabled:opacity-50"
          >

            <FiMessageSquare
              size={16}
              className="shrink-0"
            />

            <span
              title={conversation.title}
              className="truncate text-xs font-medium"
            >
              {conversation.title || "New Conversation"}
            </span>

          </button>

          {/* More Actions */}
          <button
            type="button"
            aria-label="Conversation actions"
            aria-expanded={isMenuOpen}
            disabled={isPending}
            onClick={() =>
              setIsMenuOpen((previous) => !previous)
            }
            className="shrink-0 rounded-lg p-1.5 transition hover:bg-violet-100 disabled:opacity-50"
          >

            {isDeleting ? (
              <FiLoader
                size={17}
                className="animate-spin"
              />
            ) : (
              <FiMoreHorizontal size={17} />
            )}

          </button>

        </div>

      )}

      {/* Actions Menu */}
      {isMenuOpen && !isEditing && (

        <div className="my-1 space-y-1 rounded-xl border border-slate-200 bg-white p-1.5 shadow-sm">

          <button
            type="button"
            disabled={isPending}
            onClick={startEditing}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-left text-xs font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-50"
          >
            <FiEdit2 size={14} />
            Rename
          </button>

          <button
            type="button"
            disabled={isPending}
            onClick={handleDelete}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-left text-xs font-medium text-red-600 hover:bg-red-50 disabled:opacity-50"
          >

            {isDeleting ? (
              <FiLoader
                size={14}
                className="animate-spin"
              />
            ) : (
              <FiTrash2 size={14} />
            )}

            {isDeleting ? "Deleting..." : "Delete"}

          </button>

        </div>

      )}

    </div>
  );
}
