"use client";

import Skeleton from "react-loading-skeleton";

export default function ProfileSkeleton() {
  return (
    <div className="p-3 md:p-6">
      <div className="lg:flex gap-4">
        {/* Left Profile Card */}
        <div className="lg:w-1/3">
          <section className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm">
            <div className="flex flex-col items-center">
              <Skeleton circle width={160} height={160} />

              <div className="mt-9 w-2/3">
                <Skeleton height={25} />
              </div>

              <div className="mt-2 w-1/2">
                <Skeleton height={18} />
              </div>
            </div>

            <div className="my-8 h-px bg-slate-200" />

            <div className="flex items-center gap-4">
              <Skeleton width={40} height={40} borderRadius={12} />
              <div className="flex-1">
                <Skeleton width={60} height={14} />
                <Skeleton className="mt-1" height={18} />
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <Skeleton height={90} borderRadius={20} />
              <Skeleton height={90} borderRadius={20} />
            </div>
          </section>
        </div>

        {/* Main Profile Content */}
        <div className="mt-6 lg:mt-0 lg:w-2/3 space-y-4">
          <section className="rounded-[30px] border border-slate-100 bg-white p-8 shadow-sm">
            <Skeleton width={100} height={32} borderRadius={30} />
            <Skeleton className="mt-7" width="45%" height={30} />
            <Skeleton className="mt-4" width="30%" height={24} />
            <div className="mt-8 space-y-2">
              <Skeleton height={16} />
              <Skeleton height={16} width="85%" />
              <Skeleton height={16} width="65%" />
            </div>
            <Skeleton className="mt-10" width={160} height={55} borderRadius={12} />
          </section>

          <section className="rounded-[30px] border border-slate-100 bg-white p-8 shadow-sm">
            <Skeleton width={180} height={28} />
            <div className="mt-4 flex flex-wrap gap-3">
              {Array.from({ length: 5 }).map((_, index) => (
                <Skeleton key={index} width={90} height={38} borderRadius={14} />
              ))}
            </div>
          </section>

          <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {[1, 2].map((item) => (
              <div
                key={item}
                className="rounded-[28px] border border-slate-100 bg-white p-6 shadow-sm"
              >
                <Skeleton width="60%" height={28} />
                <div className="mt-6 space-y-3">
                  <Skeleton height={18} />
                  <Skeleton width="70%" height={15} />
                  <Skeleton width="45%" height={13} />
                  <Skeleton height={40} />
                </div>
              </div>
            ))}
          </section>
        </div>
      </div>
    </div>
  );
}