"use client";

import Skeleton from "react-loading-skeleton";

export function CourseCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-[22px] border border-slate-200 bg-white p-4 shadow-sm">
      {/* Image */}
      <Skeleton height={180} borderRadius={16} />

      {/* Content */}
      <div className="mt-5 space-y-3">
        <Skeleton width="75%" height={22} />
        <Skeleton width="45%" height={15} />

        {/* Badges */}
        <div className="flex gap-2 pt-2">
          <Skeleton width={85} height={28} borderRadius={20} />
          <Skeleton width={75} height={28} borderRadius={20} />
        </div>

        {/* Description */}
        <div className="space-y-2 pt-2">
          <Skeleton height={13} />
          <Skeleton width="80%" height={13} />
        </div>

        {/* Button */}
        <div className="pt-3">
          <Skeleton height={42} borderRadius={12} />
        </div>
      </div>
    </div>
  );
}

export default function CourseSkeleton({ count = 3 }) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: count }).map((_, index) => (
        <CourseCardSkeleton key={index} />
      ))}
    </div>
  );
}