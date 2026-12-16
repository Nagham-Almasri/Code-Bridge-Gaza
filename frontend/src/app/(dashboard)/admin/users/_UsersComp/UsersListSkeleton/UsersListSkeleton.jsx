"use client";

import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export default function UsersListSkeleton() {
  return (
    <div className="space-y-8">
      {/* Search & Filters */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[2fr_1fr_1fr_1fr]">
        {Array.from({ length: 4 }).map((_, index) => (
          <Skeleton key={index} height={52} borderRadius={16} />
        ))}
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-[26px] border border-slate-200 bg-white">
        <div className="grid grid-cols-4 gap-6 bg-slate-50 p-5">
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton key={index} width="70%" height={18} />
          ))}
        </div>

        {Array.from({ length: 7 }).map((_, index) => (
          <div
            key={index}
            className="grid grid-cols-4 items-center gap-6 border-t border-slate-100 p-5"
          >
            <div className="flex items-center gap-4">
              <Skeleton circle width={44} height={44} />
              <Skeleton width={110} height={16} />
            </div>

            <Skeleton width={100} height={16} />
            <Skeleton width={85} height={32} borderRadius={20} />
            <Skeleton width={100} height={16} />
          </div>
        ))}

        <div className="border-t border-slate-100 bg-slate-50/50 px-8 py-4">
          <Skeleton width={180} height={16} />
        </div>
      </div>
    </div>
  );
}