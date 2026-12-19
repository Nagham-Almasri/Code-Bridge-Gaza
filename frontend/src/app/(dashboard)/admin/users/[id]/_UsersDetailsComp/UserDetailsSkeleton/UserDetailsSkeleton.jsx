"use client";

import Skeleton from "react-loading-skeleton";

export default function UserDetailsSkeleton() {
  return (
    <div className="min-h-full bg-[#F8FAFD] px-4 py-6 sm:px-6 lg:px-8">

      <div className="mx-auto max-w-6xl space-y-6">

        {/* Back Link */}
        <Skeleton width={110} height={16} />

        {/* Page Title */}
        <div>
          <Skeleton width={190} height={30} />

          <div className="mt-2 max-w-sm">
            <Skeleton height={14} />
          </div>
        </div>

        {/* Profile Header */}
        <section className="overflow-hidden rounded-[24px] border border-slate-200/70 bg-white shadow-sm">

          <div className="h-28 bg-slate-200 sm:h-36" />

          <div className="relative px-5 pb-6 sm:px-8">

            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">

              <div className="flex flex-col gap-4 sm:flex-row sm:items-end">

                <div className="-mt-12 size-24 shrink-0 rounded-full border-[5px] border-white sm:-mt-14 sm:size-28">
                  <Skeleton
                    circle
                    width="100%"
                    height="100%"
                  />
                </div>

                <div className="space-y-1 sm:pb-1">
                  <Skeleton width={180} height={24} />
                  <Skeleton width={100} height={14} />
                  <Skeleton width={150} height={12} />
                </div>

              </div>

              <div className="flex gap-2">
                <Skeleton
                  width={75}
                  height={30}
                  borderRadius={30}
                />

                <Skeleton
                  width={60}
                  height={30}
                  borderRadius={30}
                />
              </div>

            </div>

          </div>

        </section>

        {/* Main Content */}
        <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">

          <div className="space-y-6">

            {/* Personal Information */}
            <section className="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-sm sm:p-6">

              <SectionHeaderSkeleton />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                {Array.from({ length: 6 }).map((_, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/60 p-4"
                  >

                    <Skeleton
                      width={40}
                      height={40}
                      borderRadius={12}
                    />

                    <div className="min-w-0 flex-1">
                      <Skeleton width="60%" height={12} />

                      <Skeleton width="85%" height={16} />
                    </div>

                  </div>
                ))}

              </div>

            </section>

            {/* Account Information */}
            <section className="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-sm sm:p-6">

              <SectionHeaderSkeleton />

              <div className="divide-y divide-slate-100">

                {Array.from({ length: 3 }).map((_, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between gap-4 py-4"
                  >

                    <div className="min-w-0 flex-1">
                      <Skeleton width="60%" height={15} />
                      <Skeleton width="80%" height={12} />
                    </div>

                    <Skeleton
                      width={75}
                      height={27}
                      borderRadius={30}
                    />

                  </div>
                ))}

              </div>

            </section>

          </div>

          {/* Right Side */}
          <aside className="space-y-5">

            <section className="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-sm">

              <SectionHeaderSkeleton />

              <Skeleton height={45} borderRadius={12} />

              <div className="mt-5 space-y-2 border-t border-slate-100 pt-5">

                <Skeleton width={90} height={12} />

                <Skeleton count={2} height={12} />

                <Skeleton height={45} borderRadius={12} />

              </div>

            </section>

            <section className="rounded-2xl border border-slate-200/70 bg-white p-5">

              <Skeleton width={150} height={18} />

              <div className="mt-3">
                <Skeleton count={3} height={13} />
              </div>

            </section>

          </aside>

        </div>

      </div>

    </div>
  );
}


function SectionHeaderSkeleton() {
  return (
    <div className="mb-6 flex items-center gap-3">

      <Skeleton
        width={44}
        height={44}
        borderRadius={12}
      />

      <div className="min-w-0 flex-1">
        <Skeleton width="65%" height={18} />

        <Skeleton width="85%" height={12} />
      </div>

    </div>
  );
}