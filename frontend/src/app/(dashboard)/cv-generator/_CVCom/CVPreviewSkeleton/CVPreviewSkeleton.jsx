
"use client";

import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export default function CVPreviewSkeleton() {
  return (
    <div className="min-h-screen bg-[#f3f4f6] px-4 py-8">

      {/* Actions Skeleton */}
      <div className="mx-auto mb-6 flex max-w-[850px] flex-wrap justify-end gap-3">

        <Skeleton
          width={105}
          height={44}
          borderRadius={8}
        />

        <Skeleton
          width={115}
          height={44}
          borderRadius={8}
        />

        <Skeleton
          width={160}
          height={44}
          borderRadius={8}
        />

      </div>

      {/* CV Paper Skeleton */}
      <div className="mx-auto w-full max-w-[794px] overflow-hidden bg-white shadow-md">

        <div className="min-h-[1123px] px-[65px] py-[70px]">

          {/* Header */}
          <header className="mb-8">

            <Skeleton width="55%" height={34} />

            <div className="mb-2 mt-1">
              <Skeleton width="35%" height={15} />
            </div>

            <div className="flex flex-wrap items-center gap-x-3">
              <Skeleton width={90} height={11} />
              <Skeleton width={110} height={11} />
              <Skeleton width={150} height={11} />
            </div>

          </header>

          {/* Professional Summary */}
          <section className="mb-7">

            <SectionTitleSkeleton width={155} />

            <div className="space-y-1">
              <Skeleton height={12} />
              <Skeleton height={12} />
              <Skeleton width="85%" height={12} />
              <Skeleton width="65%" height={12} />
            </div>

          </section>

          {/* Experience */}
          <section className="mb-7">

            <SectionTitleSkeleton width={85} />

            <div className="space-y-5">

              {Array.from({ length: 2 }).map((_, index) => (
                <div key={index}>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Skeleton width={220} height={12} />
                    <Skeleton width={100} height={11} />
                  </div>

                  <div className="mt-1">
                    <Skeleton width={100} height={11} />
                  </div>

                  <div className="mt-2 space-y-1 pl-5">
                    <Skeleton height={11} />
                    <Skeleton width="90%" height={11} />
                    <Skeleton width="75%" height={11} />
                  </div>

                </div>
              ))}

            </div>

          </section>

          {/* Education */}
          <section className="mb-7">

            <SectionTitleSkeleton width={80} />

            <div className="space-y-4">

              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Skeleton width={180} height={12} />
                  <Skeleton width={90} height={11} />
                </div>

                <div className="mt-1">
                  <Skeleton width={220} height={11} />
                </div>

                <div className="mt-1">
                  <Skeleton width={65} height={11} />
                </div>
              </div>

            </div>

          </section>

          {/* Skills */}
          <section className="mb-7">

            <SectionTitleSkeleton width={50} />

            <div className="space-y-1 pl-5">
              {Array.from({ length: 5 }).map((_, index) => (
                <Skeleton
                  key={index}
                  width={90 + (index % 3) * 25}
                  height={11}
                />
              ))}
            </div>

          </section>

          {/* Languages */}
          <section className="mb-7">

            <SectionTitleSkeleton width={90} />

            <div className="space-y-1 pl-5">
              <Skeleton width={150} height={11} />
              <Skeleton width={120} height={11} />
            </div>

          </section>

        </div>
      </div>
    </div>
  );
}

function SectionTitleSkeleton({ width }) {
  return (
    <div className="mb-3 border-b border-slate-200 pb-2">
      <Skeleton width={width} height={14} />
    </div>
  );
}
