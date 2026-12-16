"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { FiPlus, FiBriefcase } from "react-icons/fi";
import StatesHandler from "@/app/_Components/StatesHandler/StatesHandler";
import JobCard from "../JobCard/JobCard";
import JobsSkeleton from "../JobsSkeleton/JobsSkeleton";



export default function MainPage() {
const {
    data: jobs = [],
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["companyJobs"],
    queryFn: async ()=>{
  const res = await fetch("/api/company/jobs");

  const payload = await res.json();

  if (!res.ok) {
    throw new Error(payload.message || "Failed to fetch jobs");
  }

  return payload.results || [];
    },
  });
 
  

  return (
    <div className="min-h-full bg-[#F8FAFD] px-4 py-7 sm:px-6 lg:px-8">
      {/* Page Header */}
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            My Job Listings
          </h1>

          <p className="mt-1.5 text-sm text-slate-500">
            Manage job opportunities published by your company.
          </p>
        </div>

        <Link
          href="/company/jobs/new"
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-violet-200 transition hover:scale-[1.02] hover:shadow-lg"
        >
          <FiPlus className="text-lg" />
          Post New Job
        </Link>
      </div>

      {/* Jobs List */}
      <div className="space-y-5">
        {isLoading ? (
          <StatesHandler
            type="loading"
            skeleton={<JobsSkeleton />}
          />
        ) : isError ? (
          <div className="rounded-2xl border border-slate-200 bg-white">
            <StatesHandler
              type="error"
              title="Unable to load your jobs"
              description="Something went wrong while fetching your job listings."
              action={
                <button
                  onClick={() => refetch()}
                  className="rounded-xl bg-violet-600 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-violet-700"
                >
                  Try Again
                </button>
              }
            />
          </div>
        ) : jobs.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white">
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
          </div>
        ) : (
          jobs.map((job) => (
            <JobCard key={job._id} job={job} />
          ))
        )}
      </div>
    </div>
  );
}