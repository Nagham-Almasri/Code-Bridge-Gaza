
"use client";

import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export default function JobDetailsSkeleton() {
  return (
    <div className="mx-auto max-w-6xl space-y-6">

      {/* Back Link */}
      <div>
        <Skeleton width={120} height={18} />
      </div>

      {/* Job Hero */}
      <section className="relative overflow-hidden rounded-[25px] bg-gradient-to-r from-[#254495] via-[#4939A1] to-[#6230A0] p-6 md:p-9">

        <div className="flex flex-col gap-5 sm:flex-row sm:items-start">

          {/* Company Logo */}
          <div className="shrink-0">
            <Skeleton
              width={80}
              height={80}
              borderRadius={16}
            />
          </div>

          {/* Job Information */}
          <div className="min-w-0 flex-1 space-y-4">

            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex-1 space-y-3">
                <Skeleton
                  width="65%"
                  height={30}
                />

                <Skeleton
                  width={140}
                  height={16}
                />
              </div>

              <Skeleton
                width={90}
                height={32}
                borderRadius={30}
              />
            </div>

            {/* Location / Type / Openings */}
            <div className="flex flex-wrap gap-x-6 gap-y-3 pt-2">
              <Skeleton width={100} height={16} />
              <Skeleton width={110} height={16} />
              <Skeleton width={100} height={16} />
            </div>

          </div>
        </div>
      </section>

      {/* Main Layout */}
      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_330px]">

        {/* Left Column */}
        <div className="min-w-0 space-y-6">

          {/* Job Description */}
          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm md:p-7">

            <SectionSkeleton
              titleWidth={145}
              descriptionWidth={180}
            />

            <div className="space-y-3">
              <Skeleton height={14} />
              <Skeleton height={14} />
              <Skeleton width="90%" height={14} />
              <Skeleton width="75%" height={14} />
              <Skeleton width="85%" height={14} />
            </div>

          </section>

          {/* Required Skills */}
          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm md:p-7">

            <SectionSkeleton
              titleWidth={120}
              descriptionWidth={190}
            />

            <div className="flex flex-wrap gap-2.5">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton
                  key={i}
                  width={75 + (i % 3) * 15}
                  height={34}
                  borderRadius={30}
                />
              ))}
            </div>

          </section>

          {/* Experience Level */}
          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm md:p-7">

            <SectionSkeleton
              titleWidth={140}
              descriptionWidth={200}
            />

            <Skeleton
              width={115}
              height={34}
              borderRadius={30}
            />

          </section>

          {/* Contact Information */}
          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm md:p-7">

            <SectionSkeleton
              titleWidth={160}
              descriptionWidth={220}
            />

            <div className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4">

              <Skeleton
                width={40}
                height={40}
                borderRadius={12}
              />

              <div className="flex-1 space-y-2">
                <Skeleton width={100} height={12} />
                <Skeleton width="65%" height={16} />
              </div>

            </div>

          </section>

        </div>

        {/* Right Sidebar */}
        <aside className="min-w-0 space-y-5">

          {/* Job Overview */}
          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">

            <Skeleton width={130} height={19} />

            <div className="mt-2">
              <Skeleton width={175} height={13} />
            </div>

            {/* Overview Items */}
            <div className="mt-6 space-y-5">

              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3"
                >

                  <Skeleton
                    width={40}
                    height={40}
                    borderRadius={12}
                  />

                  <div className="min-w-0 flex-1 space-y-2">
                    <Skeleton width="45%" height={12} />
                    <Skeleton width="70%" height={15} />
                  </div>

                </div>
              ))}

            </div>

            {/* Action Buttons */}
            <div className="mt-6 space-y-3 border-t border-slate-100 pt-6">

              <Skeleton
                width="100%"
                height={48}
                borderRadius={12}
              />

              <Skeleton
                width="100%"
                height={48}
                borderRadius={12}
              />

            </div>

          </section>

          {/* Before You Apply */}
          <section className="rounded-2xl border border-violet-100 bg-gradient-to-br from-violet-50 to-blue-50 p-5">

            <div className="flex items-center gap-2">
              <Skeleton
                width={20}
                height={20}
                borderRadius={5}
              />

              <Skeleton width={130} height={16} />
            </div>

            <div className="mt-4 space-y-2">
              <Skeleton height={12} />
              <Skeleton height={12} />
              <Skeleton width="80%" height={12} />
            </div>

            <div className="mt-4">
              <Skeleton width={105} height={15} />
            </div>

          </section>

        </aside>

      </div>
    </div>
  );
}


// Reusable Section Header Skeleton
function SectionSkeleton({
  titleWidth,
  descriptionWidth,
}) {
  return (
    <div className="mb-6 flex items-center gap-3">

      <Skeleton
        width={44}
        height={44}
        borderRadius={12}
      />

      <div className="space-y-2">
        <Skeleton
          width={titleWidth}
          height={16}
        />

        <Skeleton
          width={descriptionWidth}
          height={12}
        />
      </div>

    </div>
  );
}
