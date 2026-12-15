
"use client";

import Skeleton from "react-loading-skeleton";

export default function JobDetailsSkeleton() {
  return (
    <div className="mx-auto max-w-4xl">
      {/* Back Button */}
      <div className="mb-6">
        <Skeleton width={110} height={18} />
      </div>

      {/* Job Details Card */}
      <div className="overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-sm">
        {/* Header */}
        <div className="border-b border-slate-200 bg-[#F5F5FF] px-6 py-7 md:px-9">
          <div className="flex items-start gap-5">
            <Skeleton width={56} height={56} borderRadius={12} />

            <div className="min-w-0 flex-1 space-y-3">
              <Skeleton width="65%" height={26} />
              <Skeleton width="35%" height={16} />

              <div className="flex flex-wrap gap-4 pt-2">
                <Skeleton width={85} height={14} />
                <Skeleton width={90} height={14} />
                <Skeleton width={95} height={14} />
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-8 px-6 py-8 md:px-9">
          {/* Experience */}
          <section>
            <Skeleton width={140} height={16} />
            <div className="mt-3">
              <Skeleton width={110} height={34} borderRadius={30} />
            </div>
          </section>

          {/* Skills */}
          <section>
            <Skeleton width={130} height={16} />
            <div className="mt-3 flex flex-wrap gap-2">
              {Array.from({ length: 5 }).map((_, index) => (
                <Skeleton
                  key={index}
                  width={80}
                  height={32}
                  borderRadius={30}
                />
              ))}
            </div>
          </section>

          {/* Description */}
          <section>
            <Skeleton width={150} height={16} />
            <div className="mt-3 space-y-3">
              <Skeleton height={14} />
              <Skeleton height={14} />
              <Skeleton width="85%" height={14} />
              <Skeleton width="65%" height={14} />
            </div>
          </section>

          {/* Contact */}
          <section className="rounded-2xl border border-slate-200 bg-[#F8FAFD] p-5">
            <Skeleton width={160} height={16} />
            <div className="mt-4">
              <Skeleton width="55%" height={18} />
            </div>
          </section>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap gap-4">
            <Skeleton width={140} height={52} borderRadius={12} />
            <Skeleton width={190} height={52} borderRadius={12} />
          </div>
        </div>
      </div>
    </div>
  );
}
