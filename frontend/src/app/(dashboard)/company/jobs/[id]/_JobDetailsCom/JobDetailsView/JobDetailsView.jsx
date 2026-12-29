"use client";

import Link from "next/link";
import {
  FiArrowLeft,
  FiBriefcase,
  FiMapPin,
  FiClock,
  FiDollarSign,
  FiCalendar,
  FiUsers,
  FiLayers,
  FiCheckCircle,
  FiAlertCircle,
  FiCode,
} from "react-icons/fi";
import ApplicationCard from "../ApplicationCard/ApplicatinCard";
import { useQuery } from "@tanstack/react-query";
import StatesHandler from "@/app/_Components/StatesHandler/StatesHandler";
import JobDetailsSkeleton, { ApplicationCardSkeleton } from "../JobDetailsSkeleton/JobDetailsSkeleton";
import JobActions from "../JobActions/JobActions";



function formatDate(date) {
  if (!date) return "Not specified";

  return new Date(date).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

const approvalStyles = {
  approved: "bg-emerald-50 text-emerald-700",
  pending: "bg-amber-50 text-amber-700",
  rejected: "bg-red-50 text-red-600",
};

export default function JobDetailsView({ id }) {
   
const {
  data: job,
  isLoading,
  isError,
  refetch,
  isFetching,
} = useQuery({
  queryKey: ["companyJob", id],
  enabled: Boolean(id),
  queryFn: async () => {
    const res = await fetch(`/api/company/jobs/${id}`);
    const payload = await res.json();

    if (!res.ok) {
      throw new Error(payload.message || "Failed to fetch job");
    }

    return payload.results;
  },
});

const {
  data: applications = [],
  isLoading: applicationLoading,
  isError: applicationError,
  refetch: applicationRefetch,
  isFetching: applicationFetching,
} = useQuery({
  queryKey: ["jobApplications", id],
  enabled: Boolean(id),
  queryFn: async () => {
    const res = await fetch(`/api/company/jobs/${id}/applications`);
    const payload = await res.json();

    if (!res.ok) {
      throw new Error(payload.message || "Failed to fetch applications");
    }

    return Array.isArray(payload.applications)
      ? payload.applications
      : [];
  },
});



if (isLoading) {
  return <JobDetailsSkeleton />;
}

if (isError || !job) {
  return (
    <StatesHandler
      type="error"
      title="Unable to load job details"
      description="Something went wrong while loading this job."
      action={
        <button
          onClick={() => refetch()}
          disabled={isFetching}
          className="rounded-lg bg-violet-600 px-5 py-2 text-xs font-semibold text-white transition hover:bg-violet-700 disabled:opacity-50"
        >
          {isFetching ? "Retrying..." : "Try Again"}
        </button>
      }
    />
  );
}

 const approvalStatus = job.approvalStatus?.toLowerCase() || "pending";
 const jobStatus = job.status?.toLowerCase();

const jobStatusStyles = {
  active: "bg-emerald-50 text-emerald-700",
  open: "bg-emerald-50 text-emerald-700",
  closed: "bg-slate-100 text-slate-600",
};

  return (
    <div className="min-h-full bg-[#F8FAFD] px-4 py-7 sm:px-6 lg:px-8">
      {/* Back + Header */}
      <div className="mb-7">
        <Link
          href="/company/jobs"
          className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-violet-600"
        >
          <FiArrowLeft />
          Back to My Jobs
        </Link>

        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold capitalize text-violet-700">
                {job.employmentType}
              </span>

           <div className="flex flex-wrap items-center gap-2">
  {/* Approval Status */}
  <span
    className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
      approvalStyles[approvalStatus] ||
      "bg-slate-100 text-slate-600"
    }`}
  >
    {approvalStatus}
  </span>

  {/* Job Status: only meaningful once the admin approved the job */}
  {jobStatus && approvalStatus === "approved" && (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
        jobStatusStyles[jobStatus] ||
        "bg-slate-100 text-slate-600"
      }`}
    >
      {jobStatus}
    </span>
  )}
</div>
            </div>

            <h1 className="text-2xl font-bold capitalize text-slate-900 sm:text-3xl">
              {job.title}
            </h1>

            <p className="mt-2 flex items-center gap-2 text-sm text-slate-500">
              <FiMapPin />
              {job.location}
              <span className="text-slate-300">•</span>
              {job.companyName}
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-2xl border border-violet-100 bg-white px-4 py-3 shadow-sm">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
              <FiUsers className="text-lg" />
            </div>

            <div>
              <p className="text-xl font-bold text-slate-900">
               {applications.length}
              </p>
              <p className="text-xs text-slate-500">Applicants</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[1fr_320px]">
        {/* Left Content */}
        <div className="space-y-6">
          {/* Job Description */}
          <section className="rounded-2xl border border-[#E7EAF0] bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                <FiBriefcase className="text-lg" />
              </div>

              <div>
                <h2 className="font-bold text-slate-900">Job Description</h2>
                <p className="text-xs text-slate-400">About this opportunity</p>
              </div>
            </div>

          <p className="whitespace-pre-wrap break-words [overflow-wrap:anywhere] text-sm leading-7 text-slate-600">
  {job.description || "No description provided."}
</p>
          </section>

          {/* Required Skills */}
          <section className="rounded-2xl border border-[#E7EAF0] bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <FiCode className="text-lg" />
              </div>

              <div>
                <h2 className="font-bold text-slate-900">Required Skills</h2>
                <p className="text-xs text-slate-400">
                  Skills candidates should have
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {job.requiredSkills?.length ? (
                job.requiredSkills.map((skill, index) => (
                  <span
                    key={`${skill}-${index}`}
                    className="rounded-lg border border-violet-100 bg-violet-50/70 px-3 py-2 text-xs font-semibold capitalize text-violet-700"
                  >
                    {skill}
                  </span>
                ))
              ) : (
                <p className="text-sm text-slate-400">
                  No specific skills listed.
                </p>
              )}
            </div>
          </section>

          {/* Applicants */}
        
<section className="rounded-2xl border border-[#E7EAF0] bg-white p-5 shadow-sm sm:p-6">
  <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
    <div>
      <h2 className="text-lg font-bold text-slate-900">
        Applicants
      </h2>
      <p className="mt-1 text-xs text-slate-500">
        Candidates who applied for this position
      </p>
    </div>

    <span className="rounded-full bg-violet-50 px-3 py-1.5 text-xs font-bold text-violet-700">
      {applications.length} Applications
    </span>
  </div>

  {applicationLoading ? (
    <div className="space-y-3">
      {Array.from({ length: 3 }).map((_, index) => (
        <ApplicationCardSkeleton key={index} />
      ))}
    </div>
  ) : applicationError ? (
    <StatesHandler
      type="error"
      title="Unable to load applicants"
      description="We couldn't retrieve the applications. Please try again."
      action={
        <button
          onClick={() => applicationRefetch()}
          disabled={applicationFetching}
          className="rounded-lg bg-violet-600 px-5 py-2 text-xs font-semibold text-white transition hover:bg-violet-700 disabled:opacity-50"
        >
          {applicationFetching ? "Retrying..." : "Try Again"}
        </button>
      }
    />
  ) : applications.length === 0 ? (
    <StatesHandler
      type="empty"
      icon={FiUsers}
      title="No applicants yet"
      description="Applications will appear here once candidates apply for this job."
    />
  ) : (
    <div className="space-y-3">
     {applications.map((application) => (
  <ApplicationCard
    key={application._id}
    application={application}
  />
))}
    </div>
  )}
</section>

        </div>

        {/* Right Sidebar */}
        <aside className="space-y-5">
          <JobActions id={id} job={job} />
          {/* Job Summary */}
          <section className="rounded-2xl border border-[#E7EAF0] bg-white p-5 shadow-sm">
            <h2 className="mb-5 font-bold text-slate-900">Job Overview</h2>

            <div className="space-y-5">
              <OverviewItem
                icon={FiDollarSign}
                label="Salary Range"
                value={job.salaryRange || "Not specified"}
              />

              <OverviewItem
                icon={FiBriefcase}
                label="Experience Level"
                value={job.experienceLevel}
              />

              <OverviewItem
                icon={FiLayers}
                label="Open Positions"
                value={job.openings}
              />

              <OverviewItem
                icon={FiClock}
                label="Employment Type"
                value={job.employmentType}
              />

              <OverviewItem
                icon={FiCalendar}
                label="Application Deadline"
                value={formatDate(job.applicationDeadline)}
              />

              <OverviewItem
                icon={FiCalendar}
                label="Submitted On"
                value={formatDate(job.createdAt)}
              />
            </div>
          </section>

       

          {/* Approval Info */}
          <section className="rounded-2xl border border-violet-100 bg-gradient-to-br from-violet-50 to-blue-50 p-5">
            <div className="flex items-start gap-3">
              {approvalStatus === "approved" ? (
                <FiCheckCircle className="mt-0.5 shrink-0 text-lg text-emerald-600" />
              ) : (
                <FiAlertCircle className="mt-0.5 shrink-0 text-lg text-amber-600" />
              )}

              <div>
                <h3 className="text-sm font-bold capitalize text-slate-800">
                  {approvalStatus === "approved"
                    ? "Job Approved"
                    : `Job ${approvalStatus}`}
                </h3>

                <p className="mt-1 text-xs leading-5 text-slate-600">
                { approvalStatus === "approved"
  ? jobStatus === "closed"
    ? "Your job listing is approved but currently closed."
    : "Your job listing has been approved."
  : approvalStatus === "pending"
    ? "Your job listing is waiting for admin review."
    : "Your job listing was not approved."}
                </p>
              </div>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}

function OverviewItem({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-slate-500">
        <Icon />
      </div>

      <div className="min-w-0">
        <p className="text-xs text-slate-400">{label}</p>
        <p className="mt-1 break-words text-sm font-semibold capitalize text-slate-800">
          {value ?? "Not specified"}
        </p>
      </div>
    </div>
  );
}
