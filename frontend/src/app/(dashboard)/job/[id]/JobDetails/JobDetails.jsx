
"use client";

import Link from "next/link";

import {
  FiArrowLeft,
  FiMapPin,
  FiBriefcase,
  FiMail,
  FiUsers,
  FiCalendar,
  FiDollarSign,
  FiClock,
  FiLayers,
  FiCheckCircle,
  FiAlertCircle,
  FiFileText,
  FiCode,
  FiSend,
} from "react-icons/fi";

import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import { applyJobFn } from "@/app/apis/applyJob/applyJob.action";
import { unwrapAction } from "@/utilities/actionResult";
import { toast } from "react-toastify";

import StatesHandler from "@/app/_Components/StatesHandler/StatesHandler";
import JobDetailsSkeleton from "../JobDetailsSkeleton/JobDetailsSkeleton";

export default function JobDetails({ id }) {
  const queryClient = useQueryClient();

  // Fetch Job Details
  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useQuery({
    queryKey: ["job", id],

    enabled: Boolean(id),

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
  });

  // Apply Job Mutation
  const {
    mutate: applyJob,
    isPending,
    isSuccess,
  } = useMutation({
    mutationFn: unwrapAction(applyJobFn),

    onSuccess: async (data) => {
      toast.success(
        data?.message || "Application submitted successfully"
      );

      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["userProfile"],
        }),

        queryClient.invalidateQueries({
          queryKey: ["jobs"],
        }),

        queryClient.invalidateQueries({
          queryKey: ["job", id],
        }),

        queryClient.invalidateQueries({
          queryKey: ["user applications"],
        }),
      ]);
    },

    onError: (error) => {
      toast.error(
        error?.message || "Failed to submit application"
      );
    },
  });

  const job = data?.results;

  // Loading State
  if (isLoading) {
    return <JobDetailsSkeleton />;
  }

  // Error State
  if (isError) {
    return (
      <StatesHandler
        type="error"
        title="Couldn't load job details"
        description={
          error?.message || "Something went wrong."
        }
        action={
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              disabled={isFetching}
              onClick={() => refetch()}
              className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-700 disabled:opacity-50"
            >
              {isFetching ? "Retrying..." : "Try Again"}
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

  // Empty State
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

  // Job Information
  const companyName = job.companyName || "Company";

  const logoLetter = companyName.charAt(0).toUpperCase();

  const companyLogo =
    typeof job.company === "object"
      ? job.company?.logo?.url
      : null;

  const skills = Array.isArray(job.requiredSkills)
    ? job.requiredSkills
    : [];

  const status = job.status?.toLowerCase();

  const isActive = status === "active";

  const deadlineTime = job.applicationDeadline
    ? new Date(job.applicationDeadline).getTime()
    : null;

  const isDeadlinePassed =
    deadlineTime !== null &&
    Number.isFinite(deadlineTime) &&
    deadlineTime < Date.now();

  const canApply = isActive && !isDeadlinePassed;

  const isApplied = isSuccess;

  const statusStyles = {
    active: "bg-emerald-50 text-emerald-700",
    closed: "bg-slate-100 text-slate-600",
    paused: "bg-amber-50 text-amber-700",
  };

  // Job Overview Information
  const overviewItems = [
    {
      label: "Location",
      value: job.location,
      icon: FiMapPin,
    },
    {
      label: "Employment Type",
      value: formatLabel(job.employmentType),
      icon: FiBriefcase,
    },
    {
      label: "Experience Level",
      value: formatLabel(job.experienceLevel),
      icon: FiLayers,
    },
    {
      label: "Available Openings",
      value: job.openings,
      icon: FiUsers,
    },
    {
      label: "Salary Range",
      value: job.salaryRange,
      icon: FiDollarSign,
    },
    {
      label: "Posted Date",
      value: formatDate(job.createdAt),
      icon: FiCalendar,
    },
    {
      label: "Application Deadline",
      value: formatDate(job.applicationDeadline),
      icon: FiClock,
    },
    {
      label: "Last Updated",
      value: formatDate(job.updatedAt),
      icon: FiCalendar,
    },
  ];

  function handleApply() {
    if (!canApply || isPending || isApplied) {
      return;
    }

    applyJob(id);
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6">

      {/* Back Link */}
      <Link
        href="/jobs"
        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-violet-600"
      >
        <FiArrowLeft size={17} />
        Back to Jobs
      </Link>

      {/* Job Hero */}
      <section className="relative isolate overflow-hidden rounded-[25px] bg-gradient-to-r from-[#254495] via-[#4939A1] to-[#6230A0] p-6 text-white shadow-lg shadow-indigo-100/60 md:p-9">

        {/* Decorative Circles */}
        <div className="pointer-events-none absolute -right-16 -top-24 -z-10 size-72 rounded-full bg-white/5" />

        <div className="pointer-events-none absolute -bottom-32 right-1/3 -z-10 size-64 rounded-full bg-white/5" />

        <div className="flex flex-col gap-5 sm:flex-row sm:items-start">

          {/* Company Logo */}
          <div className="flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/20 bg-white text-3xl font-extrabold text-violet-700 shadow-lg">

            {companyLogo ? (
              <img
                src={companyLogo}
                alt={`${companyName} logo`}
                className="h-full w-full object-cover"
              />
            ) : (
              logoLetter
            )}

          </div>

          {/* Job Header Information */}
          <div className="min-w-0 flex-1">

            <div className="flex flex-wrap items-start justify-between gap-3">

              <div className="min-w-0">
                <h1 className="break-words text-2xl font-extrabold tracking-tight md:text-3xl">
                  {job.title || "Untitled Job"}
                </h1>

                <p className="mt-2 text-sm font-medium text-indigo-100">
                  {companyName}
                </p>
              </div>

              {/* Status Badge */}
              <span
                className={`inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-bold capitalize ${
                  statusStyles[status] ||
                  "bg-slate-100 text-slate-600"
                }`}
              >
                <span
                  className={`size-2 rounded-full ${
                    isActive
                      ? "bg-emerald-500"
                      : "bg-slate-400"
                  }`}
                />

                {status || "Unknown"}
              </span>

            </div>

            {/* Main Job Information */}
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-indigo-100">

              <span className="flex items-center gap-2">
                <FiMapPin size={16} />
                {job.location || "Not specified"}
              </span>

              <span className="flex items-center gap-2">
                <FiBriefcase size={16} />
                {formatLabel(job.employmentType)}
              </span>

              <span className="flex items-center gap-2">
                <FiUsers size={16} />

                {job.openings == null
                  ? "Openings not specified"
                  : `${job.openings} ${
                      job.openings === 1
                        ? "Opening"
                        : "Openings"
                    }`}
              </span>

            </div>

          </div>
        </div>

      </section>

      {/* Main Content */}
      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_330px]">

        {/* Left Column */}
        <div className="min-w-0 space-y-6">

          {/* Job Description */}
          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm md:p-7">

            <SectionHeader
              icon={FiFileText}
              title="Job Description"
              description="About this job opportunity"
            />

            <p className="whitespace-pre-wrap break-words text-sm leading-7 text-slate-600">
              {job.description || "No description provided."}
            </p>

          </section>

          {/* Required Skills */}
          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm md:p-7">

            <SectionHeader
              icon={FiCode}
              title="Required Skills"
              description="Skills needed for this position"
            />

            {skills.length > 0 ? (
              <div className="flex flex-wrap gap-2.5">

                {skills.map((skill, index) => (
                  <span
                    key={`${skill}-${index}`}
                    className="rounded-full border border-violet-100 bg-violet-50 px-4 py-2 text-xs font-semibold text-violet-700"
                  >
                    {skill}
                  </span>
                ))}

              </div>
            ) : (
              <p className="text-sm text-slate-400">
                No required skills specified.
              </p>
            )}

          </section>

          {/* Experience Level */}
          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm md:p-7">

            <SectionHeader
              icon={FiLayers}
              title="Experience Level"
              description="Expected professional experience"
            />

            <span className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-semibold text-blue-700">
              {formatLabel(job.experienceLevel)}
            </span>

          </section>

          {/* Contact Information */}
          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm md:p-7">

            <SectionHeader
              icon={FiMail}
              title="Contact Information"
              description="Get in touch with the hiring company"
            />

            <div className="flex min-w-0 items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4">

              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white text-violet-600">
                <FiMail size={18} />
              </div>

              <div className="min-w-0">

                <p className="mb-1 text-xs font-medium text-slate-400">
                  Company Email
                </p>

                {job.companyEmail ? (
                  <a
                    href={`mailto:${job.companyEmail}`}
                    className="break-all text-sm font-semibold text-violet-600 hover:underline"
                  >
                    {job.companyEmail}
                  </a>
                ) : (
                  <p className="text-sm text-slate-500">
                    No contact email available.
                  </p>
                )}

              </div>
            </div>

          </section>

        </div>

        {/* Right Column */}
        <aside className="min-w-0 space-y-5">

          {/* Job Overview */}
          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">

            <h2 className="text-base font-extrabold text-slate-900">
              Job Overview
            </h2>

            <p className="mt-1 text-xs text-slate-400">
              Everything you need to know
            </p>

            <div className="mt-6 space-y-5">

              {overviewItems.map((item) => (
                <OverviewItem
                  key={item.label}
                  {...item}
                />
              ))}

            </div>

            {/* Application Actions */}
            <div className="mt-6 space-y-3 border-t border-slate-100 pt-6">

              {/* Apply Button */}
              <button
                type="button"
                onClick={handleApply}
                disabled={
                  isPending || isApplied || !canApply
                }
                className={`flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition ${
                  isApplied
                    ? "bg-emerald-50 text-emerald-700"
                    : !canApply
                      ? "cursor-not-allowed bg-slate-100 text-slate-400"
                      : "bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-md shadow-violet-200/50 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-70"
                }`}
              >

                {isPending ? (
                  <>
                    <span className="size-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Applying...
                  </>
                ) : isApplied ? (
                  <>
                    <FiCheckCircle size={18} />
                    Applied Successfully
                  </>
                ) : !canApply ? (
                  <>
                    <FiAlertCircle size={17} />
                    Applications Closed
                  </>
                ) : (
                  <>
                    <FiSend size={17} />
                    Apply Now
                  </>
                )}

              </button>

              {/* Send CV by Email */}
              {job.companyEmail && canApply && !isApplied && (
                <a
                  href={`mailto:${job.companyEmail}?subject=${encodeURIComponent(
                    `Application for ${job.title}`
                  )}`}
                  className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-violet-200 bg-white px-4 py-3 text-sm font-semibold text-violet-700 transition hover:border-violet-400 hover:bg-violet-50"
                >
                  <FiMail size={17} />
                  Send CV by Email
                </a>
              )}

            </div>

          </section>

          {/* Application Notice */}
          {!canApply ? (
            <div className="rounded-2xl border border-amber-100 bg-amber-50 p-5">

              <div className="flex items-center gap-2 text-amber-700">
                <FiAlertCircle size={19} />

                <h3 className="text-sm font-bold">
                  Applications Unavailable
                </h3>
              </div>

              <p className="mt-3 text-xs leading-6 text-amber-700">
                {isDeadlinePassed
                  ? "The application deadline for this opportunity has passed."
                  : "This job is currently not accepting applications."}
              </p>

            </div>
          ) : (
            <div className="rounded-2xl border border-violet-100 bg-gradient-to-br from-violet-50 to-blue-50 p-5">

              <div className="flex items-center gap-2 text-violet-700">
                <FiFileText size={19} />

                <h3 className="text-sm font-bold">
                  Before You Apply
                </h3>
              </div>

              <p className="mt-3 text-xs leading-6 text-slate-600">
                Make sure your CV and profile information
                are up to date before submitting your
                application.
              </p>

              <Link
                href="/cv-generator"
                className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-violet-700 hover:underline"
              >
                Manage Your CV
              </Link>

            </div>
          )}

        </aside>

      </div>

    </div>
  );
}


// Section Header
function SectionHeader({ icon: Icon, title, description }) {
  return (
    <div className="mb-6 flex items-center gap-3">

      <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
        <Icon size={21} />
      </div>

      <div>
        <h2 className="text-base font-bold text-slate-900">
          {title}
        </h2>

        <p className="mt-1 text-xs text-slate-400">
          {description}
        </p>
      </div>

    </div>
  );
}


// Overview Item
function OverviewItem({ icon: Icon, label, value }) {
  return (
    <div className="flex min-w-0 items-center gap-3">

      <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
        <Icon size={18} />
      </div>

      <div className="min-w-0">

        <p className="text-xs font-medium text-slate-400">
          {label}
        </p>

        <p className="mt-1 break-words text-sm font-semibold capitalize text-slate-700">
          {value ?? "Not specified"}
        </p>

      </div>

    </div>
  );
}


// Format Label
function formatLabel(value) {
  if (!value || typeof value !== "string") {
    return "Not specified";
  }

  return value
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map(
      (word) =>
        word.charAt(0).toUpperCase() + word.slice(1)
    )
    .join(" ");
}


// Format Date
function formatDate(date) {
  if (!date || isNaN(new Date(date).getTime())) {
    return "Not specified";
  }

  return new Date(date).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}
