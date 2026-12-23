
"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { FiArrowRight, FiFileText } from "react-icons/fi";
import { RecentApplicationsSkeleton } from "../DashboardSkeleton/DashboardSkeleton";
import StatesHandler from "@/app/_Components/StatesHandler/StatesHandler";

const statusStyles = {
  Pending: "border-amber-300 bg-amber-50 text-amber-600",
  Accepted: "border-emerald-300 bg-emerald-50 text-emerald-600",
  Rejected: "border-red-300 bg-red-50 text-red-600",
};

export default function RecentApplications() {
  const {
    data,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["user applications"],
    queryFn: async () => {
      const res = await fetch("/api/user/userApplications");
      const response = await res.json();

      if (!res.ok) {
        throw new Error(response.message || "Failed to fetch applications");
      }

      return response;
    },
  });

  const applications = data?.applications || [];

  return (
    <section className="overflow-hidden rounded-[28px] border border-slate-200 bg-white">

      {/* Header */}
      <div className="sm:flex items-center justify-between border-b border-slate-100 px-7 py-7">
        <h2 className="font-extrabold text-slate-950">
          Recent Applications
        </h2>

        <Link
          href="/jobs"
          className="mt-3 sm:mt-0 flex items-center gap-2 text-sm font-semibold text-blue-600 transition hover:text-violet-600"
        >
          View All
          <FiArrowRight className="text-lg" />
        </Link>
      </div>

      {/* Applications */}
      <div className="px-8 py-6">

        {isLoading ? (
  <RecentApplicationsSkeleton />
        ) : isError ? (
          <StatesHandler
            type="error"
            icon={FiFileText}
            title="Couldn't load applications"
            description="Something went wrong while fetching your applications. Please try again later."
          />

        ) : applications.length === 0 ? (
          <StatesHandler
            icon={FiFileText}
            title="No applications yet"
            description="Your job applications and their status will appear here once you start applying."
            action={
              <Link
                href="/jobs"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 px-5 py-2.5 text-xs font-bold text-white"
              >
                Explore Jobs
                <FiArrowRight />
              </Link>
            }
          />

        ) : (
          applications.slice(0, 3).map((application, index) => {
            const job = application.job || application.jobId || {};
            // The API sends lowercase statuses ("pending"); show "Pending".
            const rawStatus = String(application.status || "pending");
            const status =
              rawStatus.charAt(0).toUpperCase() + rawStatus.slice(1).toLowerCase();
            const companyName =
              application.company?.companyName || job.companyName;

            return (
              <div
                key={application._id}
                className={`flex items-center gap-5 py-5 ${
                  index !== Math.min(applications.length, 3) - 1
                    ? "border-b border-slate-100"
                    : ""
                }`}
              >

                {/* Application Info */}
                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-bold text-slate-950">
                    {job.title || "Job title unavailable"}
                  </h3>

                  <p className="mt-1 text-xs font-medium text-slate-500">
                    {companyName || "Company unavailable"}
                  </p>
                </div>

                {/* Status */}
                <span
                  className={`shrink-0 rounded-full border px-3 py-1.5 text-[11px] font-semibold ${
                    statusStyles[status] ||
                    "border-slate-300 bg-slate-50 text-slate-600"
                  }`}
                >
                  {status}
                </span>

                {/* View */}
                <Link
                  href={`/job/${job._id}`}
                  className="shrink-0 text-xs font-semibold text-blue-600 transition hover:text-violet-600"
                >
                  View
                </Link>

              </div>
            );
          })
        )}

      </div>
    </section>
  );
}
