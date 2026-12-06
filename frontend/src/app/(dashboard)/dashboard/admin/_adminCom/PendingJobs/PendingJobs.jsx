
"use client";

import {
  FiEye,
  FiCheckCircle,
  FiXCircle,
  FiArrowRight,
  FiBriefcase,
} from "react-icons/fi";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";

export default function PendingJobs() {
  const { data: JobsData, isLoading, isError } = useQuery({
    queryKey: ["adminDashboard"],
    queryFn: async () => {
      const response = await fetch("/api/admin/dashboard");

      if (!response.ok) {
        throw new Error("Failed to fetch dashboard");
      }

      const payload = await response.json();
      return payload.results;
    },
  });

  const pendingJobs = JobsData?.recent?.pendingJobs?.slice(0, 5) ?? [];

  return (
    <section className="rounded-[26px] border border-slate-200/80 bg-white p-7 shadow-[0_10px_35px_rgba(30,50,100,0.05)]">

      <div className="mb-7 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-extrabold text-slate-900">
            Pending Job Requests
          </h2>

          <p className="mt-1 text-sm font-medium text-slate-500">
            Jobs awaiting your review ({pendingJobs.length})
          </p>
        </div>

        <Link
          href="/dashboard/admin/jobs"
          className="flex shrink-0 items-center gap-2 text-sm font-bold text-blue-600 hover:text-violet-600"
        >
          View All
          <FiArrowRight />
        </Link>
      </div>

      {isLoading ? (
        <p className="py-8 text-center text-sm text-slate-500">
          Loading pending jobs...
        </p>
      ) : isError ? (
        <p className="py-8 text-center text-sm text-red-500">
          Failed to load pending jobs.
        </p>
      ) : pendingJobs.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-10 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-500">
            <FiBriefcase className="text-2xl" />
          </div>

          <h3 className="mt-4 text-sm font-bold text-slate-800">
            No Pending Jobs
          </h3>

          <p className="mt-1 text-xs text-slate-500">
            All job requests have been reviewed.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {pendingJobs.map((job) => (
            <div
              key={job._id}
              className="flex flex-col gap-4 rounded-[18px] border border-slate-100 bg-slate-50/80 p-3 transition hover:border-violet-100 sm:flex-row sm:items-center"
            >
              <div className="flex min-w-0 flex-1 items-center gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-violet-600 text-md font-bold text-white">
                  {job.title?.charAt(0).toUpperCase()}
                </div>

                <div className="min-w-0">
                  <h3 className="truncate text-sm font-bold text-slate-900">
                    {job.title}
                  </h3>

                  <p className="mt-1 truncate text-xs font-medium text-slate-500">
                    {job.company?.name ?? job.companyName ?? "Company"} ·{" "}
                    {job.createdAt
                      ? new Date(job.createdAt).toLocaleDateString()
                      : ""}
                  </p>
                </div>
              </div>

              <span className="flex w-fit items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-bold text-amber-700">
                <span className="h-2 w-2 rounded-full bg-amber-500" />
                Pending
              </span>

              <div className="flex items-center gap-3 text-slate-400">
                <FiEye className="text-lg" />
                <FiCheckCircle className="text-lg" />
                <FiXCircle className="text-lg" />
              </div>
            </div>
          ))}
        </div>
      )}

    </section>
  );
}
