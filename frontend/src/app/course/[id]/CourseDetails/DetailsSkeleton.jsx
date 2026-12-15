
"use client";

import Skeleton from "react-loading-skeleton";

export default function CourseDetailsSkeleton() {
  return (
    <div>
      {/* Back Link */}
      <div className="mb-8">
        <Skeleton width={130} height={20} />
      </div>

      {/* Course Hero Card */}
      <div className="overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-sm">
        {/* Image Skeleton */}
        <div className="relative h-[250px] w-full overflow-hidden bg-slate-100 md:h-[410px]">
          <Skeleton
            width="100%"
            height="100%"
            borderRadius={0}
          />

          <div className="absolute bottom-8 left-8 right-8 space-y-3">
            <Skeleton width={85} height={28} borderRadius={30} />
            <Skeleton width="65%" height={38} />
          </div>
        </div>

        {/* Course Details */}
        <div className="px-8 py-8">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            <Skeleton width={140} height={18} />
            <Skeleton width={110} height={18} />
            <Skeleton width={95} height={18} />
            <Skeleton width={100} height={18} />
          </div>

          {/* Description */}
          <div className="mt-7 space-y-3">
            <Skeleton height={15} />
            <Skeleton height={15} />
            <Skeleton width="75%" height={15} />
          </div>

          {/* Enrollment Button */}
          <div className="mt-7">
            <Skeleton width={165} height={48} borderRadius={12} />
          </div>
        </div>
      </div>

      {/* Curriculum */}
      <section className="mt-10">
        <div className="mb-6">
          <Skeleton width={190} height={28} />
        </div>

        <div className="overflow-hidden rounded-[22px] border border-slate-200 bg-white">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="flex h-[78px] items-center justify-between border-b border-slate-100 px-8 last:border-none"
            >
              <div className="flex items-center gap-5">
                <Skeleton circle width={40} height={40} />
                <Skeleton width={100} height={18} />
              </div>

              <Skeleton circle width={18} height={18} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
