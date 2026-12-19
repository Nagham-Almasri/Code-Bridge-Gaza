"use client";

import Skeleton from "react-loading-skeleton";

export default function CompaniesListSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2 2xl:block 2xl:divide-y 2xl:divide-slate-100 2xl:p-0">

      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="grid grid-cols-1 gap-4 rounded-xl border border-slate-100 p-4 2xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_90px_120px_100px_190px] 2xl:items-center 2xl:gap-3 2xl:rounded-none 2xl:border-0 2xl:px-6 2xl:py-5"
        >

          <div className="flex min-w-0 items-center gap-3">

            <Skeleton
              width={48}
              height={48}
              borderRadius={12}
            />

            <div className="min-w-0 flex-1">
              <Skeleton width="80%" height={16} />
              <Skeleton width="65%" height={12} />
            </div>

          </div>

          <Skeleton width="80%" height={14} />

          <Skeleton
            width={70}
            height={26}
            borderRadius={30}
          />

          <Skeleton
            width={90}
            height={26}
            borderRadius={30}
          />

          <Skeleton width={85} height={14} />

          <div className="flex gap-2 2xl:justify-end">

            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton
                key={i}
                width={38}
                height={38}
                borderRadius={10}
              />
            ))}

          </div>

        </div>
      ))}

    </div>
  );
}