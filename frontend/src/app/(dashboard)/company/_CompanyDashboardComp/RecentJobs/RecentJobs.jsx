"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import {
  FiArrowUpRight,
  FiMapPin,
  FiUsers,
  FiBriefcase,
  FiCalendar,
  FiDollarSign,
  FiPlus,
} from "react-icons/fi";
import { LuBriefcaseBusiness } from "react-icons/lu";
import RecentJobsSkeleton from "../CompanyDashboardSkeleton/CompanyDashboardSkeleton";
import StatesHandler from "@/app/_Components/StatesHandler/StatesHandler";

export default function RecentJobs() {
  const {
    data: jobs = [],
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["companyJobs"],
    queryFn: async () => {
      const res = await fetch("/api/company/jobs");
      const payload = await res.json();

      if (!res.ok) {
        throw new Error(payload.message || "Failed to fetch jobs");
      }

      return payload.results || [];
    },
  });

  const recentJobs = jobs.slice(0, 5);

  const formatDate = (date) => {
    if (!date) return "Not specified";

    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const approvalStyles = {
    approved: "bg-emerald-50 text-emerald-700",
    pending: "bg-amber-50 text-amber-700",
    rejected: "bg-red-50 text-red-600",
  };

  return (
    <section>
      {/* Header */}
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold tracking-tight text-[#111827] md:text-2xl">
            Recent Job Listings
          </h2>

          <p className="mt-2 text-sm text-[#64748B]">
            Your latest opportunities and their current review status.
          </p>
        </div>

        <Link
          href="/company/jobs"
          className="inline-flex items-center gap-2 font-semibold text-[#5145F5] transition hover:gap-3"
        >
          View all
          <FiArrowUpRight size={19} />
        </Link>
      </div>

      {/* Loading State */}
      {isLoading ? (
        <StatesHandler type="loading" skeleton={<RecentJobsSkeleton />} />
      ) : isError ? (
        <StatesHandler
          type="error"
          title="Unable to load your jobs"
          description="Something went wrong while fetching your recent jobs."
          action={
            <button
              onClick={() => refetch()}
              className="rounded-xl bg-violet-600 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-violet-700"
            >
              Try Again
            </button>
          }
        />
      ) : recentJobs.length === 0 ? (
        <StatesHandler
            type="empty"
              icon={FiBriefcase}
              title="No job listings yet"
              description="You haven't published any jobs yet. Create your first job opportunity to start receiving applications."
              action={
                <Link
                  href="/company/jobs/new"
                  className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-violet-700"
                >
                  <FiPlus />
                  Post New Job
                </Link>
              }
        />
      ) : (
        /* Jobs List */
        <div className="grid gap-5 md:grid-cols-2">
          {recentJobs.map((job) => (
            <article
              key={job._id}
              className="group rounded-2xl border border-[#E9ECF3] bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#D8D2FF] hover:shadow-lg hover:shadow-indigo-100/40"
            >
              {/* Card Header */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#EEF2FF] to-[#F3EFFF] text-[#6355E8]">
                    <FiBriefcase size={21} />
                  </div>

                  <div className="min-w-0">
                    <h3 className="truncate font-bold text-[#182230] transition group-hover:text-[#5748EF]">
                      {job.title}
                    </h3>

                    <p className="mt-1 text-xs text-[#94A3B8]">
                      Posted {formatDate(job.createdAt)}
                    </p>
                  </div>
                </div>

                <span
                  className={`shrink-0 rounded-full px-3 py-1.5 text-[10px] font-bold capitalize ${
                    approvalStyles[job.approvalStatus] ||
                    "bg-gray-100 text-gray-600"
                  }`}
                >
                  {job.approvalStatus}
                </span>
              </div>

              {/* Job Information */}
              <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-4">
                <div className="flex min-w-0 items-center gap-2 text-sm text-[#64748B]">
                  <FiMapPin className="shrink-0 text-[#8375E9]" size={16} />
                  <span className="truncate">{job.location}</span>
                </div>

                <div className="flex min-w-0 items-center gap-2 text-sm text-[#64748B]">
                  <FiBriefcase className="shrink-0 text-[#8375E9]" size={16} />
                  <span className="truncate capitalize">
                    {job.employmentType}
                  </span>
                </div>

                <div className="flex min-w-0 items-center gap-2 text-sm text-[#64748B]">
                  <FiDollarSign className="shrink-0 text-[#8375E9]" size={16} />
                  <span className="truncate">
                    {job.salaryRange || "Not specified"}
                  </span>
                </div>

                <div className="flex min-w-0 items-center gap-2 text-sm text-[#64748B]">
                  <FiCalendar className="shrink-0 text-[#8375E9]" size={16} />
                  <span className="truncate">
                    {formatDate(job.applicationDeadline)}
                  </span>
                </div>
              </div>

              {/* Card Footer */}
              <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#F0F1F5] pt-4">
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F2F0FF] text-[#6859E8]">
                    <FiUsers size={17} />
                  </div>

                  <div>
                    <p className="text-sm font-bold text-[#182230]">
                      {job.applicationsCount || 0}
                    </p>

                    <p className="text-[10px] text-[#94A3B8]">Applicants</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span
                    className={`rounded-lg px-2.5 py-1 text-[10px] font-semibold capitalize ${
                      job.status === "active"
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {job.status}
                  </span>

                  <Link
                    href={`/company/jobs/${job._id}`}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[#5748EF] transition hover:text-[#4031D5]"
                  >
                    Details
                    <FiArrowUpRight size={15} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
