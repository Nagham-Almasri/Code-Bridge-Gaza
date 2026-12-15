
"use client";

import Skeleton from "react-loading-skeleton";

export function JobCardSkeleton() {
  return (
    <article className="rounded-[22px] border border-slate-200 bg-white p-4 shadow-sm md:p-6">
      <div className="flex gap-4">
        <Skeleton width={44} height={44} borderRadius={12} />

        <div className="min-w-0 flex-1 space-y-3">
          <Skeleton width="55%" height={22} />
          <Skeleton width="35%" height={16} />

          <div className="flex flex-wrap gap-3">
            <Skeleton width={75} height={14} />
            <Skeleton width={90} height={14} />
            <Skeleton width={85} height={14} />
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            <Skeleton width={65} height={25} borderRadius={20} />
            <Skeleton width={80} height={25} borderRadius={20} />
            <Skeleton width={70} height={25} borderRadius={20} />
          </div>

          <Skeleton width={90} height={24} borderRadius={20} />
        </div>
      </div>

      <div className="my-5 h-px bg-slate-100" />

      <div className="flex justify-end">
        <Skeleton width={110} height={36} borderRadius={12} />
      </div>
    </article>
  );
}

export default function JobSkeleton() {
  return (
    <div className="space-y-5">
      {Array.from({ length: 3 }).map((_, index) => (
        <JobCardSkeleton key={index} />
      ))}
    </div>
  );
}
