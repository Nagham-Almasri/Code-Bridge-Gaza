"use client";

import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export default function AdminCourseDetailsSkeleton() {
  return (
    <div className="space-y-6">
      {/* Top Actions */}
      <div className="flex items-center justify-between">
        <Skeleton width={130} height={20} />

        <div className="flex gap-2">
          <Skeleton width={120} height={40} borderRadius={12} />
          <Skeleton width={90} height={40} borderRadius={12} />
        </div>
      </div>

      {/* Hero */}
      <section className="rounded-2xl bg-white p-6 md:p-9">
        <div className="flex items-center gap-5">
          <Skeleton width={64} height={64} borderRadius={16} />

          <div className="flex-1 space-y-3">
            <Skeleton width="45%" height={28} />
            <Skeleton width="30%" height={16} />
            <Skeleton width={75} height={25} borderRadius={20} />
          </div>
        </div>
      </section>

      {/* Information Cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="rounded-2xl border border-slate-200 bg-white p-5"
          >
            <Skeleton width={40} height={40} borderRadius={12} />
            <Skeleton width={75} height={13} className="mt-4" />
            <Skeleton width="65%" height={17} className="mt-2" />
          </div>
        ))}
      </section>

      {/* Description */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 md:p-7">
        <Skeleton width={160} height={20} />
        <div className="mt-5 space-y-3">
          <Skeleton count={3} height={14} />
        </div>
      </section>

      {/* Course Link */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 md:p-7">
        <Skeleton width={100} height={20} />

        <div className="mt-4 flex items-center justify-between rounded-xl bg-slate-50 p-4">
          <Skeleton width="65%" height={16} />
          <Skeleton width={75} height={20} />
        </div>
      </section>
    </div>
  );
}