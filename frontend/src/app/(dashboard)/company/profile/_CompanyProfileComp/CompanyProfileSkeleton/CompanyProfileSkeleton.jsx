"use client";

import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export default function CompanyProfileSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading company profile"
      className="grid grid-cols-1 items-start gap-5 lg:grid-cols-3"
    >
      {/* Left Profile Card */}
      <div className="min-w-0 lg:col-span-1">
        <section className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm">

          {/* Company Logo */}
          <div className="flex flex-col items-center">
            <Skeleton circle width={160} height={160} />

            {/* Company Name */}
            <div className="mt-9">
              <Skeleton width={140} height={28} />
            </div>

            {/* Company Role */}
            <div className="mt-2">
              <Skeleton width={120} height={18} />
            </div>

            {/* Account Status */}
            <div className="mt-4">
              <Skeleton width={75} height={26} borderRadius={20} />
            </div>
          </div>

          <div className="my-8 h-px bg-slate-200" />

          {/* Contact Information */}
          <div className="space-y-6">
            {Array.from({ length: 3 }).map((_, index) => (
              <div
                key={index}
                className="flex items-center gap-4"
              >
                {/* Icon */}
                <div className="shrink-0">
                  <Skeleton
                    width={40}
                    height={40}
                    borderRadius={12}
                  />
                </div>

                {/* Label and Value */}
                <div className="min-w-0 flex-1">
                  <Skeleton width="45%" height={14} />

                  <div className="mt-1">
                    <Skeleton width="85%" height={17} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Right Profile Content */}
      <div className="min-w-0 space-y-5 lg:col-span-2">

        {/* About Company Card */}
        <section className="rounded-[30px] border border-slate-100 bg-white p-5 shadow-sm md:p-8">

          {/* Badge */}
          <Skeleton
            width={155}
            height={36}
            borderRadius={30}
          />

          {/* Company Name */}
          <div className="mt-7">
            <Skeleton width="45%" height={32} />
          </div>

          {/* About Company Title */}
          <div className="mt-4">
            <Skeleton width={165} height={24} />
          </div>

          {/* Description */}
          <div className="mt-8">
            <Skeleton count={2} height={17} />
            <Skeleton width="65%" height={17} />
          </div>

          {/* Edit Profile Button */}
          <div className="mt-10">
            <Skeleton
              width={160}
              height={56}
              borderRadius={12}
            />
          </div>
        </section>

        {/* Account Information Card */}
        <section className="rounded-[30px] border border-slate-100 bg-white p-5 shadow-sm md:p-8">

          {/* Card Heading */}
          <div className="mb-6 flex items-center gap-4">
            <div className="shrink-0">
              <Skeleton
                width={52}
                height={52}
                borderRadius={16}
              />
            </div>

            <div className="min-w-0 flex-1">
              <Skeleton width="65%" height={24} />

              <div className="mt-1">
                <Skeleton width="85%" height={15} />
              </div>
            </div>
          </div>

          {/* Account Information Rows */}
          <div className="divide-y divide-slate-100">
            {Array.from({ length: 3 }).map((_, index) => (
              <div
                key={index}
                className="flex items-center justify-between gap-3 py-5"
              >
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  <div className="shrink-0">
                    <Skeleton
                      width={20}
                      height={20}
                      borderRadius={5}
                    />
                  </div>

                  <div className="w-full max-w-[150px]">
                    <Skeleton height={16} />
                  </div>
                </div>

                {/* Status Badge */}
                <div className="shrink-0">
                  <Skeleton
                    width={90}
                    height={30}
                    borderRadius={20}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}