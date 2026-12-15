
"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import {
  FiBriefcase,
  FiMapPin,
  FiArrowRight,
} from "react-icons/fi";
import { RecommendedJobsSkeleton } from "../DashboardSkeleton/DashboardSkeleton";
import StatesHandler from "@/app/_Components/StatesHandler/StatesHandler";

export default  function RecommendedJobs() {

  
  const {
    data: jobsData,
    isPending,
    isError,
  } = useQuery({
    queryKey: ["recommendedJobs"],
    queryFn: async () => {
      const response = await fetch("/api/user/recommendedJobs");
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch recommended jobs");
      }

      return data;
    },
  });

  const recommendedJobs =
    jobsData?.results?.filter(
      (item) => item?.job?._id && item?.job?.title
    ) || [];

  return (
    <section className="overflow-hidden rounded-[28px] border border-slate-200 bg-white">

      {/* Header */}
      <div className="sm:flex items-center justify-between border-b border-slate-100 px-7 py-7">
        <h2 className="font-extrabold text-slate-950">
          Recommended Jobs
        </h2>

        <Link
          href="/jobs"
          className="mt-3 sm:mt-0 flex items-center gap-2 text-sm font-semibold text-blue-600 transition hover:text-violet-600"
        >
          View All Jobs
          <FiArrowRight className="text-lg" />
        </Link>
      </div>

      {/* Jobs List */}
      <div className="px-8 py-7">
      {isPending ? (
  <RecommendedJobsSkeleton />
  ) : isError ? (
    <StatesHandler
      type="error"
      icon={FiBriefcase}
      title="Couldn't load recommended jobs"
      description="Something went wrong while loading job recommendations. Please try again later."
    />
  ) : recommendedJobs.length === 0 ? (
    <StatesHandler
      icon={FiBriefcase}
      title="No recommended jobs yet"
      description="New job opportunities matching your profile will appear here."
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
          <div className="space-y-7">
            {recommendedJobs.map((item) => {
              const job = item.job;

              return (
                <div
                  key={job._id}
                  className="sm:flex items-center justify-between rounded-[22px] border border-transparent px-5 py-4 transition-all duration-200 hover:border-[#D4E1FF] hover:bg-[#F7FAFF]"
                >
                  <div className="flex items-center gap-5">
                    {/* Icon */}
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-600">
                      <FiBriefcase className="text-[18px]" />
                    </div>

                    {/* Job Info */}
                    <div className="min-w-0 flex-1">
                      <h3 className="text-[14px] font-bold md:font-extrabold text-slate-950 capitalize">
                        {job.title}
                      </h3>

                      <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-2 text-[12px] font-medium text-slate-500">
                        <span>{job.companyName}</span>

                        <span className="flex items-center gap-1.5">
                          <FiMapPin className="text-[12px]" />
                          {job.location}
                        </span>

                        <span className="hidden sm:block rounded-full bg-blue-50 px-3 py-1 text-[12px] font-semibold text-blue-600 capitalize">
                          {job.employmentType}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* View Job */}
                  <Link
                    href={`job/${job._id}`}
                    className="mt-3 md:mt-0 flex shrink-0 items-center gap-2 text-[12px] font-semibold text-blue-600 transition hover:text-violet-600 duration-200"
                  >
                    View Job
                    <FiArrowRight className="text-lg" />
                  </Link>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
