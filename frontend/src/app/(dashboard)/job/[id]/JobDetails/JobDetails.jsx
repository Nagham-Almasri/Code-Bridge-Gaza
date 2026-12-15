
"use client";

import React from "react";
import Link from "next/link";
import {
  FiArrowLeft,
  FiMapPin,
  FiBriefcase,
  FiMail,
  FiUsers,
} from "react-icons/fi";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { applyJobFn } from "@/app/apis/applyJob/applyJob.action";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import StatesHandler from "@/app/_Components/StatesHandler/StatesHandler";
import JobDetailsSkeleton from "../JobDetailsSkeleton/JobDetailsSkeleton";

export default function JobDetails({ id }) {
  const router = useRouter()
const {
  data,
  isLoading,
  isError,
  error,
  refetch,
} = useQuery({
    queryKey: ["job", id],
    queryFn: async () => {
      const res = await fetch(`/api/user/job/${id}`);
      const response = await res.json();

      if (!res.ok) {
        throw new Error(
          response.message || "Failed to fetch job details"
        );
      }

      return response;
    },
    enabled: !!id,
  });
  console.log(data);
  
  // apply job button handle
  const queryClient = useQueryClient();

const {mutate, data:applicationData, isSuccess,isPending} = useMutation({
  mutationFn:  applyJobFn,

  onSuccess: (data) => {
   
    
      queryClient.invalidateQueries({
        queryKey: ["userProfile"],
      });

      queryClient.invalidateQueries({
        queryKey: ["jobs"],
      });
     queryClient.invalidateQueries({
    queryKey: ["user applications"],
  });
    
    toast.success(data?.message, {position:'top-right'})
  },
  onError : (error)=>{
    toast.error(error?.message || 'you have applied to this job');
    
    
  }
});


  const job = data?.results;

  const formatLabel = (value) =>
    value
      ?.split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");

  const logoLetter =
    job?.companyName?.charAt(0)?.toUpperCase() || "J";

if (isLoading) {
  return <JobDetailsSkeleton />;
}

if (isError) {
  return (
    <StatesHandler
      type="error"
      title="Couldn't load job details"
      description={error?.message || "Something went wrong."}
      action={
        <div className="flex flex-wrap justify-center gap-3">
          <button
            onClick={() => refetch()}
            className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"
          >
            Try Again
          </button>

          <Link
            href="/jobs"
            className="rounded-xl border border-violet-200 px-5 py-3 text-sm font-semibold text-violet-600 hover:bg-violet-50"
          >
            Back to Jobs
          </Link>
        </div>
      }
    />
  );
}

if (!job) {
  return (
    <StatesHandler
      type="empty"
      icon={FiBriefcase}
      title="Job not found"
      description="This job may have been removed or is no longer available."
      action={
        <Link
          href="/jobs"
          className="inline-block rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-700"
        >
          Browse Jobs
        </Link>
      }
    />
  );
}


  return (
    <div className="mx-auto max-w-4xl">

      {/* Back Button */}
      <Link
        href="/jobs"
        className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-violet-600 hover:text-violet-800"
      >
        <FiArrowLeft />
        Back to Jobs
      </Link>

      {/* Job Details Card */}
      <div className="overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-sm">

        {/* Header */}
        <div className="border-b border-slate-200 bg-[#F5F5FF] px-6 py-7 md:px-9">

          <div className="flex items-start gap-5">

            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 text-xl font-bold text-white">
              {logoLetter}
            </div>

            <div className="min-w-0">
              <h1 className="text-xl font-extrabold text-slate-950 md:text-2xl">
                {job.title}
              </h1>

              <p className="mt-2 text-sm font-medium text-slate-500">
                {job.companyName}
              </p>

              <div className="mt-4 flex flex-wrap gap-4 text-xs font-medium text-slate-500">

                <span className="flex items-center gap-2">
                  <FiMapPin />
                  {job.location}
                </span>

                <span className="flex items-center gap-2">
                  <FiBriefcase />
                  {formatLabel(job.employmentType)}
                </span>

                <span className="flex items-center gap-2">
                  <FiUsers />
                  {job.openings} {job.openings === 1 ? "Opening" : "Openings"}
                </span>

              </div>
            </div>

          </div>
        </div>

        {/* Content */}
        <div className="space-y-8 px-6 py-8 md:px-9">

          {/* Experience Level */}
          <section>
            <h2 className="text-sm font-bold uppercase text-slate-400">
              Experience Level
            </h2>

            <span className="mt-3 inline-block rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-semibold text-blue-600">
              {formatLabel(job.experienceLevel)}
            </span>
          </section>

          {/* Required Skills */}
          <section>
            <h2 className="text-sm font-bold uppercase text-slate-400">
              Required Skills
            </h2>

            <div className="mt-3 flex flex-wrap gap-2">
              {job.requiredSkills?.length > 0 ? (
                job.requiredSkills.map((skill, index) => (
                  <span
                    key={`${skill}-${index}`}
                    className="rounded-full border border-violet-200 bg-violet-50 px-4 py-2 text-xs font-semibold text-violet-600"
                  >
                    {skill}
                  </span>
                ))
              ) : (
                <p className="text-sm text-slate-400">
                  No required skills specified.
                </p>
              )}
            </div>
          </section>

          {/* Description */}
          <section>
            <h2 className="text-sm font-bold uppercase text-slate-400">
              Job Description
            </h2>

            <p className="mt-3 whitespace-pre-line text-sm leading-7 text-slate-700">
              {job.description || "No description provided."}
            </p>
          </section>

          {/* Contact */}
          <section className="rounded-2xl border border-slate-200 bg-[#F8FAFD] p-5">

            <h2 className="text-sm font-bold uppercase text-slate-400">
              Contact Information
            </h2>

            <div className="mt-4 flex items-center gap-3 text-blue-600">

              <FiMail className="shrink-0" />

              {job.companyEmail ? (
                <a
                  href={`mailto:${job.companyEmail}`}
                  className="break-all text-sm hover:underline"
                >
                  {job.companyEmail}
                </a>
              ) : (
                <span className="text-sm text-slate-400">
                  No contact email available.
                </span>
              )}

            </div>
          </section>

          {/* Apply Button */}
<div className="flex flex-wrap items-center gap-4 mt-8">
  <button
    type="button"
    onClick={() => mutate(id)}
    disabled={isPending || isSuccess}
    className="inline-flex items-center justify-center gap-2 rounded-xl
      bg-gradient-to-r from-purple-600 to-blue-600
      px-7 py-3.5 text-sm font-semibold text-white
      shadow-md shadow-purple-500/20
      transition-all duration-300
      hover:-translate-y-0.5 hover:shadow-lg hover:shadow-purple-500/30
      disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
  >
    {isPending ? (
      <>
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
        Applying...
      </>
    ) : isSuccess ? (
      "Applied ✓"
    ) : (
      "Apply Now"
    )}
  </button>

  <a
    href={`mailto:${job.companyEmail}?subject=${encodeURIComponent(
      `Application for ${job.title}`
    )}`}
    className="inline-flex items-center justify-center gap-2 rounded-xl
      border border-purple-500/40 bg-white px-7 py-3.5
      text-sm font-semibold text-purple-700
      transition-all duration-300
      hover:-translate-y-0.5 hover:border-purple-600
      hover:bg-purple-50 hover:shadow-md
      dark:bg-transparent dark:text-purple-300
      dark:hover:bg-purple-500/10"
  >
    <FiMail className="text-lg" />
    Send CV by Email
  </a>
</div>

        </div>
      </div>
    </div>
  );
}
