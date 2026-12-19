"use client";

import Skeleton from "react-loading-skeleton";

export default function ChatMessagesSkeleton() {
  return (
    <div
      className="space-y-8"
      role="status"
      aria-label="Loading messages"
      aria-busy="true"
    >
      <div className="ml-auto w-[70%]">
        <Skeleton height={65} borderRadius={16} />
      </div>

      <div className="flex items-start gap-3">
        <Skeleton
          width={36}
          height={36}
          borderRadius={12}
        />

        <div className="min-w-0 flex-1">
          <Skeleton width={110} height={15} />
          <Skeleton count={4} height={14} />
          <Skeleton width="65%" height={14} />
        </div>
      </div>

      <div className="ml-auto w-[55%]">
        <Skeleton height={45} borderRadius={16} />
      </div>
    </div>
  );
}