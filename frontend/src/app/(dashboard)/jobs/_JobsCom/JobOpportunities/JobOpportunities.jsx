
"use client";

import { useState, useDeferredValue } from "react";
import JobCard from "../JobCard/JobCard";
import { FiSearch } from "react-icons/fi";
import { useQuery } from "@tanstack/react-query";
import StatesHandler from "@/app/_Components/StatesHandler/StatesHandler";
import JobSkeleton from "../JobSkeleton/JobSkeleton";

export default function JobOpportunities() {
const [searchTerm, setSearchTerm] = useState("");
const [selectedType, setSelectedType] = useState("");
const [selectedLocation, setSelectedLocation] = useState("");
const [selectedExperience, setSelectedExperience] = useState("");

const deferredSearch = useDeferredValue(searchTerm);

const {
  data,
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
  ],

  queryFn: async () => {
    const params = new URLSearchParams();

    if (deferredSearch.trim()) {
      params.append("search", deferredSearch.trim());
    }

    if (selectedType) {
      params.append("employmentType", selectedType);
    }

    if (selectedLocation) {
      params.append("location", selectedLocation);
    }

    if (selectedExperience) {
      params.append("experienceLevel", selectedExperience);
    }

    const res = await fetch(`/api/user/jobs?${params.toString()}`);
    const response = await res.json();

    if (!res.ok) {
      throw new Error(response.message || "Failed to fetch jobs");
    }

    return response;
  },
});

const jobs = data?.results || [];



  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-[22px] bg-gradient-to-r from-[#294CA5] via-[#4146B4] to-[#6732B6] px-9 py-6 text-white">

        <div className="absolute -right-12 -top-14 h-40 w-40 rounded-full bg-white/10" />
        <div className="absolute -bottom-16 right-24 h-28 w-28 rounded-full bg-white/5" />

        <div className="relative z-10">
          <h1 className="text-[28px] font-extrabold leading-tight">
            Welcome back
          </h1>

          <p className="mt-2 text-[15px] font-medium text-white/90">
            Discover job opportunities that match your skills and career goals.
          </p>

          {/* Search + Filters */}
          <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-12">

            {/* Search */}
            <div className="relative lg:col-span-6">
              <FiSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-[22px] text-slate-400" />

             <input
  type="text"
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
  placeholder="Search by job title, company, or skill..."
  className="h-11 w-full rounded-xl bg-white pl-14 pr-5 text-[14px] text-slate-900 outline-none placeholder:text-slate-400"
/>
            </div>

            {/* Job Type */}
        <select
  value={selectedType}
  onChange={(e) => setSelectedType(e.target.value)}
  className="h-11 cursor-pointer rounded-xl bg-white px-3 text-[14px] text-slate-950 outline-none lg:col-span-2"
>
  <option value="">All Job Types</option>
  <option value="full-time">Full-time</option>
  <option value="part-time">Part-time</option>
  <option value="internship">Internship</option>
</select>

            {/* Location */}
     <select
  value={selectedLocation}
  onChange={(e) => setSelectedLocation(e.target.value)}
  className="h-11 cursor-pointer rounded-xl bg-white px-3 text-[14px] text-slate-950 outline-none lg:col-span-2"
>
  <option value="">All Locations</option>
  <option value="gaza">Gaza</option>
  <option value="remote">Remote</option>
</select>
{/* experience level */}
<select
  value={selectedExperience}
  onChange={(e) => setSelectedExperience(e.target.value)}
  className="h-11 cursor-pointer rounded-xl bg-white px-3 text-[14px] text-slate-950 outline-none lg:col-span-2"
>
  <option value="">All Experience Levels</option>
  <option value="entry">Entry Level</option>
  <option value="junior">Junior</option>
  <option value="mid">Mid Level</option>
  <option value="senior">Senior</option>
  <option value="lead">Leader</option>
</select>

          </div>
        </div>
      </section>

      {/* Jobs Section */}
      <section className="mt-8">

        <div className="mb-7">
          <h2 className="text-[20px] font-extrabold text-slate-950">
            Job Opportunities
          </h2>

          <p className="mt-1 text-[13px] font-medium text-slate-500">
            Explore available opportunities and find the right job for you.
          </p>
        </div>

    
    


{/* Jobs List */}
<div className="space-y-5">

  {isError ? (
    <StatesHandler
      type="error"
      title="Couldn't load jobs"
      description={error?.message || "Something went wrong."}
      action={
        <button
          onClick={() => refetch()}
          className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"
        >
          Try Again
        </button>
      }
    />
  ) : isFetching ? (
    <JobSkeleton />
  ) : jobs.length > 0 ? (
    jobs.map((job) => (
      <JobCard
        key={job._id}
        job={job}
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


      </section>
    </>
  );
}
