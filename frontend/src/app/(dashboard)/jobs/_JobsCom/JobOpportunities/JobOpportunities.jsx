
"use client";

import { useState, useDeferredValue } from "react";
import { useQuery } from "@tanstack/react-query";

import {
  FiSearch,
  FiBriefcase,
  FiChevronLeft,
  FiChevronRight,
  FiRefreshCw,
} from "react-icons/fi";
import JobCard from "../JobCard/JobCard";
import StatesHandler from "@/app/_Components/StatesHandler/StatesHandler";
import JobSkeleton from "../JobSkeleton/JobSkeleton";

const LIMIT = 10;

export default function JobOpportunities() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [selectedExperience, setSelectedExperience] = useState("");
  const [page, setPage] = useState(1);

  const deferredSearch = useDeferredValue(searchTerm);

  // Changing a filter goes back to the first page.
  function changeFilter(setter) {
    return (e) => {
      setter(e.target.value);
      setPage(1);
    };
  }

  const {
    data,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: [
      "jobs",
      deferredSearch,
      selectedType,
      selectedLocation,
      selectedExperience,
      page,
      LIMIT,
    ],

    queryFn: async () => {
      const params = new URLSearchParams();

      params.set("page", String(page));
      params.set("limit", String(LIMIT));

      if (deferredSearch.trim()) {
        params.set("search", deferredSearch.trim());
      }

      if (selectedType) {
        params.set("employmentType", selectedType);
      }

      if (selectedLocation) {
        params.set("location", selectedLocation);
      }

      if (selectedExperience) {
        params.set("experienceLevel", selectedExperience);
      }

      const res = await fetch(`/api/user/jobs?${params.toString()}`);

      const payload = await res.json();

      if (!res.ok) {
        throw new Error(
          payload.message || "Failed to fetch jobs"
        );
      }

      return payload;
    },

    placeholderData: (previousData) => previousData,
  });

  const jobs = Array.isArray(data?.results) ? data.results : [];

  const pagination = data?.pagination || {
    page: 1,
    limit: LIMIT,
    total: jobs.length,
    pages: 1,
  };

  const currentPage = pagination.page || page;
  const totalPages = pagination.pages || 1;
  const totalJobs = pagination.total || 0;

  const inputStyle =
    "h-11 w-full rounded-xl border border-white/20 bg-white px-4 text-sm text-slate-900 outline-none transition focus:ring-2 focus:ring-indigo-300";

  const handleReset = () => {
    setSearchTerm("");
    setSelectedType("");
    setSelectedLocation("");
    setSelectedExperience("");
    setPage(1);
  };

  return (
    <>
      {/* Hero & Filters */}
      <section className="relative overflow-hidden rounded-[22px] bg-gradient-to-r from-[#294CA5] via-[#4146B4] to-[#6732B6] px-5 py-7 text-white sm:px-9 sm:py-8">

        <div className="absolute -right-12 -top-14 h-40 w-40 rounded-full bg-white/10" />
        <div className="absolute -bottom-16 right-24 h-28 w-28 rounded-full bg-white/5" />

        <div className="relative z-10">
          <h1 className="text-2xl font-extrabold leading-tight sm:text-[28px]">
            Find Your Next Opportunity
          </h1>

          <p className="mt-2 text-sm font-medium text-white/90 sm:text-[15px]">
            Discover opportunities that match your skills and career goals.
          </p>

          {/* Search & Filters */}
          <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-12">

            {/* Search */}
            <div className="relative xl:col-span-6">
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-xl text-slate-400" />

              <input
                type="text"
                value={searchTerm}
                onChange={changeFilter(setSearchTerm)}
                placeholder="Search by job title, company, or skill..."
                className={`${inputStyle} pl-12`}
              />
            </div>

            {/* Employment Type */}
            <select
              value={selectedType}
              onChange={changeFilter(setSelectedType)}
              className={`${inputStyle} cursor-pointer xl:col-span-2`}
            >
              <option value="">All Job Types</option>
              <option value="full-time">Full-time</option>
              <option value="part-time">Part-time</option>
              <option value="internship">Internship</option>
              <option value="contract">Contract</option>
              <option value="remote">Remote</option>
            </select>

            {/* Location */}
            <select
              value={selectedLocation}
              onChange={changeFilter(setSelectedLocation)}
              className={`${inputStyle} cursor-pointer xl:col-span-2`}
            >
              <option value="">All Locations</option>
              <option value="gaza">Gaza</option>
              <option value="remote">Remote</option>
            </select>

            {/* Experience */}
            <select
              value={selectedExperience}
              onChange={changeFilter(setSelectedExperience)}
              className={`${inputStyle} cursor-pointer xl:col-span-2`}
            >
              <option value="">All Experience Levels</option>
              <option value="entry">Entry Level</option>
              <option value="junior">Junior</option>
              <option value="mid">Mid Level</option>
              <option value="senior">Senior</option>
              <option value="lead">Lead</option>
            </select>

          </div>

          <button
            type="button"
            onClick={handleReset}
            className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-white/90 transition hover:text-white"
          >
            <FiRefreshCw />
            Clear all filters
          </button>
        </div>
      </section>

      {/* Jobs Section */}
      <section className="mt-8">

        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-extrabold text-slate-950">
              Job Opportunities
            </h2>

            <p className="mt-1 text-sm font-medium text-slate-500">
              Explore available opportunities and find the right job for you.
            </p>
          </div>

          {!isLoading && !isError && (
            <span className="rounded-full bg-violet-50 px-3 py-1.5 text-xs font-bold text-violet-700">
              {totalJobs} {totalJobs === 1 ? "Job" : "Jobs"} Available
            </span>
          )}
        </div>

        {/* Fetching Indicator */}
        {isFetching && !isLoading && (
          <p className="mb-3 text-xs font-medium text-violet-600">
            Updating results...
          </p>
        )}

        {/* Jobs List */}
        <div className="space-y-5">

          {isLoading ? (
            <JobSkeleton />
          ) : isError ? (
            <StatesHandler
              type="error"
              title="Couldn't load jobs"
              description={
                error?.message || "Something went wrong."
              }
              action={
                <button
                  type="button"
                  onClick={() => refetch()}
                  className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"
                >
                  Try Again
                </button>
              }
            />
          ) : jobs.length > 0 ? (
            jobs.map((job) => (
              <JobCard
                key={job._id}
                job={{
                  ...job,
                  companyName:
                    job.companyName ||
                    job.company?.name ||
                    "Company",
                  requiredSkills: Array.isArray(job.requiredSkills)
                    ? job.requiredSkills
                    : [],
                  salaryRange: job.salaryRange || "Not specified",
                  applicationDeadline: job.applicationDeadline || null,
                  createdAt: job.createdAt || null,
                  location: job.location || "Not specified",
                  employmentType: job.employmentType || "Not specified",
                  experienceLevel: job.experienceLevel || "Not specified",
                }}
              />
            ))
          ) : (
            <StatesHandler
              type="empty"
              icon={FiBriefcase}
              title="No jobs found"
              description="Try changing your search or filters to find more opportunities."
            />
          )}

        </div>

        {/* Pagination */}
        {!isLoading && !isError && totalPages > 1 && (
          <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">

            <p className="text-sm text-slate-500">
              Page{" "}
              <span className="font-bold text-slate-800">
                {currentPage}
              </span>{" "}
              of{" "}
              <span className="font-bold text-slate-800">
                {totalPages}
              </span>
              {" "}· Total {totalJobs} jobs
            </p>

            <div className="flex items-center justify-between gap-2 sm:justify-end">

              <button
                type="button"
                disabled={currentPage <= 1 || isFetching}
                onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-violet-50 hover:text-violet-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <FiChevronLeft />
                Previous
              </button>

              <span className="rounded-xl bg-violet-50 px-4 py-2.5 text-sm font-bold text-violet-700">
                {currentPage}
              </span>

              <button
                type="button"
                disabled={currentPage >= totalPages || isFetching}
                onClick={() =>
                  setPage((prev) => Math.min(prev + 1, totalPages))
                }
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-violet-50 hover:text-violet-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
                <FiChevronRight />
              </button>

            </div>
          </div>
        )}

      </section>
    </>
  );
}
