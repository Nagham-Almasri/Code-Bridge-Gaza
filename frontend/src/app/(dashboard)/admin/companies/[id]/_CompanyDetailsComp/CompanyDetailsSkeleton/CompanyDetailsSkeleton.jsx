"use client";

import Skeleton from "react-loading-skeleton";

export default function CompanyDetailsSkeleton() {
  return (
    <div className="min-h-full bg-[#F8FAFD] px-4 py-6 sm:px-6 lg:px-8">

      <div className="mx-auto max-w-6xl space-y-6">

        <Skeleton width={130} height={16} />

        <div>
          <Skeleton width={210} height={30} />
          <Skeleton width="65%" height={14} />
        </div>

        {/* Profile Header */}
        <section className="overflow-hidden rounded-[24px] border border-slate-200 bg-white">

          <div className="h-28 bg-slate-200 sm:h-36" />

          <div className="relative px-5 pb-6 sm:px-8">

            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">

              <div className="flex flex-col gap-4 sm:flex-row sm:items-end">

                <div className="-mt-12 size-24 rounded-2xl border-[5px] border-white sm:-mt-14 sm:size-28">

                  <Skeleton
                    width="100%"
                    height="100%"
                    borderRadius={16}
                  />

                </div>

                <div>
                  <Skeleton width={180} height={24} />
                  <Skeleton width={120} height={14} />
                  <Skeleton width={150} height={12} />
                </div>

              </div>

              <div className="flex gap-2">
                <Skeleton width={70} height={30} borderRadius={30} />
                <Skeleton width={100} height={30} borderRadius={30} />
              </div>

            </div>

          </div>

        </section>

        {/* Main Content */}
        <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">

          <div className="space-y-6">

            <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">

              <Skeleton width={180} height={22} />

              <div className="mt-5">
                <Skeleton count={3} height={14} />
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">

                {Array.from({ length: 6 }).map((_, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4"
                  >
                    <Skeleton
                      width={40}
                      height={40}
                      borderRadius={12}
                    />

                    <div className="min-w-0 flex-1">
                      <Skeleton width="60%" height={12} />
                      <Skeleton width="90%" height={16} />
                    </div>

                  </div>
                ))}

              </div>

            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">

              <Skeleton width={190} height={22} />

              <div className="mt-5 divide-y divide-slate-100">

                {Array.from({ length: 3 }).map((_, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between gap-4 py-4"
                  >

                    <div className="min-w-0 flex-1">
                      <Skeleton width="65%" height={15} />
                      <Skeleton width="85%" height={12} />
                    </div>

                    <Skeleton
                      width={90}
                      height={28}
                      borderRadius={30}
                    />

                  </div>
                ))}

              </div>

            </section>

          </div>

          <aside className="space-y-5">

            <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5">

              <Skeleton width={160} height={22} />

              <Skeleton height={44} borderRadius={12} />
              <Skeleton height={44} borderRadius={12} />

              <div className="border-t border-slate-100 pt-4">
                <Skeleton width={100} height={14} />
                <Skeleton count={2} height={12} />
                <Skeleton height={44} borderRadius={12} />
              </div>

            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-5">
              <Skeleton width={150} height={18} />
              <Skeleton count={3} height={13} />
            </section>

          </aside>

        </div>

      </div>

    </div>
  );
}