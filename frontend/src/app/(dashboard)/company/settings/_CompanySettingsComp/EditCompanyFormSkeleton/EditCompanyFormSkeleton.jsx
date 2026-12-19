"use client";

import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export default function EditCompanyFormSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading company information"
      className="mx-auto w-full max-w-5xl overflow-hidden rounded-[25px] border border-[#E9ECF3] bg-white shadow-sm"
    >
      {/* Company Banner */}
      <div className="flex flex-col items-center gap-6 bg-gradient-to-r from-[#254495] via-[#4939A1] to-[#6230A0] px-6 py-8 sm:flex-row md:px-8">

        {/* Company Logo */}
        <div className="size-28 shrink-0 overflow-hidden rounded-full border-4 border-white/40 md:size-32">
          <Skeleton
            circle
            width="100%"
            height="100%"
            baseColor="#ffffff26"
            highlightColor="#ffffff40"
            containerClassName="block h-full leading-none"
          />
        </div>

        {/* Company Information */}
        <div className="w-full min-w-0 flex-1 text-center sm:text-left">
          <Skeleton
            width="55%"
            height={30}
            baseColor="#ffffff26"
            highlightColor="#ffffff40"
          />

          <div className="mt-2">
            <Skeleton
              width="35%"
              height={18}
              baseColor="#ffffff26"
              highlightColor="#ffffff40"
            />
          </div>

          <div className="mt-4">
            <Skeleton
              width={170}
              height={16}
              baseColor="#ffffff26"
              highlightColor="#ffffff40"
            />
          </div>
        </div>
      </div>

      {/* Form Title */}
      <div className="px-5 pt-7 md:px-8">
        <Skeleton width={210} height={24} />

        <div className="mt-1">
          <Skeleton width="65%" height={16} />
        </div>

        <div className="mt-5 border-b border-slate-100" />
      </div>

      {/* Form Fields */}
      <div className="grid grid-cols-1 gap-x-6 gap-y-5 p-5 md:grid-cols-2 md:p-8">

        {/* Company Name */}
        <div>
          <Skeleton width={120} height={16} />

          <div className="mt-2.5">
            <Skeleton height={50} borderRadius={12} />
          </div>
        </div>

        {/* Company Email */}
        <div>
          <Skeleton width={120} height={16} />

          <div className="mt-2.5">
            <Skeleton height={50} borderRadius={12} />
          </div>
        </div>

        {/* Company Description */}
        <div className="md:col-span-2">
          <Skeleton width={160} height={16} />

          <div className="mt-2.5">
            <Skeleton height={110} borderRadius={12} />
          </div>
        </div>

        {/* Company Address */}
        <div className="md:col-span-2">
          <Skeleton width={130} height={16} />

          <div className="mt-2.5">
            <Skeleton height={50} borderRadius={12} />
          </div>
        </div>
      </div>

      {/* Form Actions */}
      <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 px-5 py-6 md:px-8">
        <Skeleton
          width={110}
          height={44}
          borderRadius={12}
        />

        <Skeleton
          width={160}
          height={44}
          borderRadius={12}
        />
      </div>
    </div>
  );
}