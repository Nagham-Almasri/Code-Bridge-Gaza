"use client";

import Skeleton from "react-loading-skeleton";

export default function ConversationSidebarSkeleton() {
  const titleWidths = ["85%", "70%", "90%", "65%", "80%", "75%"];

  return (
    <div
      className="space-y-1"
      role="status"
      aria-label="Loading conversations"
      aria-busy="true"
    >
      {titleWidths.map((width, index) => (
        <div
          key={index}
          className="flex min-w-0 items-center gap-2.5 rounded-xl px-3 py-3"
        >
          {/* Conversation Icon */}
          <div className="shrink-0">
            <Skeleton
              width={16}
              height={16}
              borderRadius={4}
            />
          </div>

          {/* Conversation Title */}
          <div className="min-w-0 flex-1">
            <Skeleton
              width={width}
              height={12}
              borderRadius={4}
            />
          </div>

          {/* More Actions Icon */}
          <div className="shrink-0">
            <Skeleton
              width={17}
              height={17}
              borderRadius={5}
            />
          </div>
        </div>
      ))}
    </div>
  );
}