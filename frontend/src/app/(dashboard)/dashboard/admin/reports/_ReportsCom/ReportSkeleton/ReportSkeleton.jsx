
"use client";

import Skeleton from "react-loading-skeleton";

export default function ReportsSkeleton() {
  return (
    <div className="space-y-7">
      {/* Statistics */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <div
            key={index}
            className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
          >
            <Skeleton width={48} height={48} borderRadius={12} />
            <Skeleton className="mt-5" width={90} height={30} />
            <Skeleton className="mt-2" width={120} height={16} />
          </div>
        ))}
      </div>

      {/* Trends Chart */}
      <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        <Skeleton width={170} height={24} />
        <Skeleton className="mt-2" width={270} height={16} />

        <div className="mt-6 flex h-[300px] items-end gap-4 border-b border-l border-gray-100 px-4">
          {Array.from({ length: 10 }).map((_, index) => (
            <div
              key={index}
              className="flex flex-1 items-end gap-1"
            >
              <Skeleton height={`${35 + (index % 4) * 13}%`} />
              <Skeleton height={`${50 + (index % 3) * 12}%`} />
              <Skeleton height={`${25 + (index % 5) * 12}%`} />
            </div>
          ))}
        </div>

        <div className="mt-5 flex justify-center gap-5">
          <Skeleton width={65} height={14} />
          <Skeleton width={65} height={14} />
          <Skeleton width={90} height={14} />
        </div>
      </section>

      {/* Breakdown */}
      <section className="space-y-5">
        <div>
          <Skeleton width={190} height={24} />
          <Skeleton className="mt-2" width={280} height={16} />
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
            >
              <div className="mb-6 flex items-center justify-between">
                <Skeleton width={100} height={20} />
                <Skeleton width={65} height={30} borderRadius={8} />
              </div>

              <div className="space-y-6">
                {Array.from({ length: 4 }).map((_, row) => (
                  <div key={row}>
                    <div className="mb-2 flex justify-between">
                      <Skeleton width={100} height={14} />
                      <Skeleton width={40} height={14} />
                    </div>
                    <Skeleton height={8} borderRadius={20} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
