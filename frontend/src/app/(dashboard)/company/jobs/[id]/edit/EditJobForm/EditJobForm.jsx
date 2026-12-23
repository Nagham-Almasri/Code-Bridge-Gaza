"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import {
  FiArrowLeft,
  FiBriefcase,
  FiDollarSign,
  FiUsers,
  FiCode,
  FiFileText,
  FiSave,
  FiX,
  FiClock,
  FiMapPin,
  FiEdit3,
  FiLoader,
  FiCalendar,
} from "react-icons/fi";

import { toast } from "react-toastify";

import ErrorMessage from "@/app/_Components/ErrorMessage/ErrorMessage";
import StatesHandler from "@/app/_Components/StatesHandler/StatesHandler";

import { editJob } from "@/app/apis/company/editJob.action";
import { unwrapAction } from "@/utilities/actionResult";

export default function EditJobForm({ id }) {
  const router = useRouter();
  const queryClient = useQueryClient();

  // Form
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty, dirtyFields },
  } = useForm({
    defaultValues: {
      title: "",
      employmentType: "",
      salaryRange: "",
      openings: 1,
      location: "",
      experienceLevel: "",
      applicationDeadline: "",
      requiredSkills: "",
      description: "",
    },
  });

  // Get Job Details
  const {
    data: job,
    isPending,
    isError,
    error,
    refetch,
    isFetching,
  } = useQuery({
    queryKey: ["companyJob", id],

    queryFn: async () => {
      const res = await fetch(`/api/company/jobs/${id}`);

      const payload = await res.json();

      if (!res.ok) {
        throw new Error(
          payload.message || "Failed to fetch job details"
        );
      }

      return payload.results;
    },
  });

  // Fill Form With Existing Job Data
  useEffect(() => {
    if (!job) return;

    reset(
      {
        title: job.title || "",
        employmentType: job.employmentType || "",
        salaryRange: job.salaryRange || "",
        openings: job.openings ?? 1,
        location: job.location || "",
        experienceLevel: job.experienceLevel || "",

        applicationDeadline: job.applicationDeadline
          ? job.applicationDeadline.slice(0, 10)
          : "",

        requiredSkills: Array.isArray(job.requiredSkills)
          ? job.requiredSkills.join(", ")
          : "",

        description: job.description || "",
      },
      {
        keepDirtyValues: true,
      }
    );
  }, [job, reset]);

  // Edit Job Mutation
  const {
    mutate: updateJob,
    isPending: isUpdating,
  } = useMutation({
    mutationFn: unwrapAction(editJob),

    onSuccess: async () => {
      toast.success("Job updated successfully");

      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["companyJob", id],
        }),

        queryClient.invalidateQueries({
          queryKey: ["companyJobs"],
        }),

        queryClient.invalidateQueries({
          queryKey: ["adminJobs"],
        }),

        queryClient.invalidateQueries({
          queryKey: ["jobs"],
        }),
      ]);

      router.replace(`/company/jobs/${id}`);
    },

    onError: (error) => {
      toast.error(error.message || "Failed to update job");
    },
  });

  // Submit Form
  function handleEditJob(data) {
    if (isUpdating) return;

    // Leave out optional fields left empty (experience level, deadline):
    // the server rejects an empty string for them.
    const filledData = Object.fromEntries(
      Object.entries(data).filter(([, value]) => value !== "")
    );

    const updatedData = {
      ...filledData,

      requiredSkills: data.requiredSkills
        .split(",")
        .map((skill) => skill.trim())
        .filter(Boolean),
    };

    updateJob({
      id,
      data: updatedData,
    });
  }

  // Shared Styles
  const inputClasses =
    "h-[49px] w-full min-w-0 rounded-xl border border-[#e2e6ee] bg-white px-[15px] text-[13px] text-[#20243d] outline-none transition-colors placeholder:text-[#a1a9b8] focus:border-[#7860d6] focus:ring-[3px] focus:ring-[#7860d6]/10";

  const labelClasses =
    "mb-2 flex items-center gap-2 text-[13px] font-semibold text-[#252941]";

  const iconClasses = "text-[#7950D5]";

  // Loading State
  if (isPending) {
    return (
      <div className="mx-auto max-w-4xl p-6">
        <StatesHandler type="loading" />
      </div>
    );
  }

  // Error State
  if (isError && !job) {
    return (
      <StatesHandler
        type="error"
        title="Failed to load job details"
        description={error?.message}
        action={
          <button
            type="button"
            onClick={() => refetch()}
            disabled={isFetching}
            className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white disabled:opacity-50"
          >
            {isFetching ? "Retrying..." : "Try Again"}
          </button>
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
        description="This job listing could not be found."
        action={
          <Link
            href="/company/jobs"
            className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white"
          >
            Back to My Jobs
          </Link>
        }
      />
    );
  }

  return (
    <div className="min-h-full bg-[#F7F8FC] pb-12">

      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-[#F0F1FF] via-[#F7F5FF] to-[#F8F5FF] px-5 py-12 sm:py-14">

        <div className="pointer-events-none absolute -right-16 -top-20 size-64 rounded-full bg-purple-200/20 blur-2xl" />

        <div className="pointer-events-none absolute -left-16 bottom-0 size-52 rounded-full bg-blue-200/20 blur-2xl" />

        <div className="relative mx-auto max-w-4xl text-center">

          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-purple-100 bg-white/80 px-4 py-2 text-xs font-semibold text-[#6345C5] shadow-sm">
            <FiBriefcase size={15} />
            COMPANY WORKSPACE
          </span>

          <h1 className="text-3xl font-extrabold tracking-tight text-[#171B35] sm:text-4xl md:text-5xl">
            Edit{" "}
            <span className="bg-gradient-to-r from-[#3479E8] to-[#783CE0] bg-clip-text text-transparent">
              Job Opportunity
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
            Update your existing job listing and opportunity
            details.
          </p>

        </div>
      </div>

      {/* Form Container */}
      <div className="mx-auto mt-8 w-full max-w-4xl px-4 sm:px-6">

        {/* Back Button */}
        <Link
          href={`/company/jobs/${id}`}
          className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-violet-600"
        >
          <FiArrowLeft size={17} />
          Back to Job Details
        </Link>

        <form
          onSubmit={handleSubmit(handleEditJob)}
          className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-[0_8px_35px_rgba(35,42,90,0.05)]"
        >

          {/* Form Header */}
          <div className="flex items-center gap-4 border-b border-slate-100 px-5 py-6 sm:px-8">

            <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#3479E8] to-[#753FE0] text-white shadow-lg shadow-purple-200">
              <FiEdit3 size={23} />
            </div>

            <div>
              <h2 className="text-lg font-bold text-[#191D36] sm:text-xl">
                Edit Job Details
              </h2>

              <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                Update your existing job information.
              </p>
            </div>

          </div>

          {/* Form Body */}
          <fieldset
            disabled={isUpdating}
            className="min-w-0 space-y-8 p-5 disabled:opacity-70 sm:p-8"
          >

            {/* Job Information Section */}
            <section>

              <div className="mb-5">
                <h3 className="text-sm font-bold text-[#242844]">
                  Job Information
                </h3>

                <p className="mt-1 text-xs text-slate-400">
                  Update the main details about the opportunity.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-x-6 gap-y-5 md:grid-cols-2">

                {/* Job Title */}
                <div>
                  <label htmlFor="title" className={labelClasses}>
                    <FiBriefcase className={iconClasses} />
                    Job Title
                  </label>

                  <input
                    id="title"
                    type="text"
                    placeholder="e.g. Frontend Developer"
                    {...register("title", {
                      required: "Job title is required",
                    })}
                    className={inputClasses}
                  />

                  {errors.title && (
                    <ErrorMessage msg={errors.title.message} />
                  )}
                </div>

                {/* Job Type */}
                <div>
                  <label
                    htmlFor="employmentType"
                    className={labelClasses}
                  >
                    <FiBriefcase className={iconClasses} />
                    Job Type
                  </label>

                  <select
                    id="employmentType"
                    {...register("employmentType", {
                      required: "Job type is required",
                    })}
                    className={`${inputClasses} cursor-pointer`}
                  >
                    <option value="" disabled>
                      Select job type...
                    </option>

                    <option value="contract">Contract</option>
                    <option value="internship">Internship</option>
                    <option value="remote">Remote</option>
                    <option value="part-time">Part-time</option>
                    <option value="full-time">Full-time</option>
                  </select>

                  {errors.employmentType && (
                    <ErrorMessage
                      msg={errors.employmentType.message}
                    />
                  )}
                </div>

                {/* Salary */}
                <div>
                  <label
                    htmlFor="salaryRange"
                    className={labelClasses}
                  >
                    <FiDollarSign className={iconClasses} />
                    Salary
                  </label>

                  <input
                    id="salaryRange"
                    type="text"
                    {...register("salaryRange")}
                    placeholder="e.g. $3,000/month or Negotiable"
                    className={inputClasses}
                  />

                  {errors.salaryRange && (
                    <ErrorMessage
                      msg={errors.salaryRange.message}
                    />
                  )}
                </div>

                {/* Available Positions */}
                <div>
                  <label
                    htmlFor="openings"
                    className={labelClasses}
                  >
                    <FiUsers className={iconClasses} />
                    Number of Available Positions
                  </label>

                  <input
                    id="openings"
                    type="number"
                    min={1}
                    step={1}
                    {...register("openings", {
                      required: "Number of positions is required",

                      valueAsNumber: true,

                      min: {
                        value: 1,
                        message: "At least one position is required",
                      },

                      validate: (value) =>
                        Number.isInteger(value) ||
                        "Enter a valid number of positions",
                    })}
                    className={inputClasses}
                  />

                  {errors.openings && (
                    <ErrorMessage msg={errors.openings.message} />
                  )}
                </div>

                {/* Work Location */}
                <div>
                  <label
                    htmlFor="location"
                    className={labelClasses}
                  >
                    <FiMapPin className={iconClasses} />
                    Work Location
                  </label>

                  <input
                    id="location"
                    type="text"
                    {...register("location", {
                      required: "Work location is required",
                      validate: (value) =>
                        (value || "").trim().length > 0 || "Work location is required",
                    })}
                    placeholder="e.g. Gaza / Remote"
                    className={inputClasses}
                  />

                  {errors.location && (
                    <ErrorMessage msg={errors.location.message} />
                  )}
                </div>

                {/* Experience Level */}
                <div>
                  <label
                    htmlFor="experienceLevel"
                    className={labelClasses}
                  >
                    <FiClock className={iconClasses} />
                    Experience Level
                  </label>

                  <select
                    id="experienceLevel"
                    {...register("experienceLevel")}
                    className={`${inputClasses} cursor-pointer`}
                  >
                    <option value="" disabled>
                      Select experience level...
                    </option>

                    <option value="entry">Entry Level</option>
                    <option value="junior">Junior</option>
                    <option value="mid">Mid Level</option>
                    <option value="senior">Senior</option>
                    <option value="lead">Leader</option>
                  </select>

                  {errors.experienceLevel && (
                    <ErrorMessage
                      msg={errors.experienceLevel.message}
                    />
                  )}
                </div>

                {/* Application Deadline */}
                <div>
                  <label
                    htmlFor="applicationDeadline"
                    className={labelClasses}
                  >
                    <FiCalendar className={iconClasses} />
                    Application Deadline
                  </label>

                  <input
                    id="applicationDeadline"
                    type="date"
                    {...register("applicationDeadline", {
                      // Optional, but it can't already be over.
                      validate: (value) =>
                        !value ||
                        value >= new Date().toLocaleDateString("en-CA") ||
                        "The deadline can't be in the past",
                    })}
                    className={inputClasses}
                  />

                  {errors.applicationDeadline && (
                    <ErrorMessage
                      msg={errors.applicationDeadline.message}
                    />
                  )}
                </div>

              </div>
            </section>

            {/* Divider */}
            <div className="h-px bg-slate-100" />

            {/* Requirements & Description */}
            <section>

              <div className="mb-5">
                <h3 className="text-sm font-bold text-[#242844]">
                  Requirements & Description
                </h3>

                <p className="mt-1 text-xs text-slate-400">
                  Update the skills and responsibilities for this job.
                </p>
              </div>

              <div className="space-y-5">

                {/* Required Skills */}
                <div>
                  <label
                    htmlFor="requiredSkills"
                    className={labelClasses}
                  >
                    <FiCode className={iconClasses} />
                    Required Skills
                  </label>

                  <input
                    id="requiredSkills"
                    type="text"
                    {...register("requiredSkills", {
                      required: "At least one skill is required",

                      validate: (value) =>
                        value
                          .split(",")
                          .some((skill) => skill.trim()) ||
                        "At least one skill is required",
                    })}
                    placeholder="e.g. React, TypeScript, Node.js"
                    className={inputClasses}
                  />

                  {errors.requiredSkills && (
                    <ErrorMessage
                      msg={errors.requiredSkills.message}
                    />
                  )}

                  <p className="mt-2 text-xs text-slate-400">
                    Separate skills with commas.
                  </p>
                </div>

                {/* Job Description */}
                <div>
                  <label
                    htmlFor="description"
                    className={labelClasses}
                  >
                    <FiFileText className={iconClasses} />
                    Job Description
                  </label>

                  <textarea
                    id="description"
                    rows={7}
                    {...register("description", {
                      required: "Job description is required",
                      validate: (value) =>
                        (value || "").trim().length >= 20 ||
                        "Write at least 20 characters",
                    })}
                    placeholder="Describe the role, responsibilities and requirements..."
                    className={`${inputClasses} h-auto min-h-[170px] resize-y py-4 leading-7`}
                  />

                  {errors.description && (
                    <ErrorMessage
                      msg={errors.description.message}
                    />
                  )}

                  <p className="mt-2 text-xs text-slate-400">
                    Include responsibilities, qualifications,
                    and additional information.
                  </p>
                </div>

              </div>
            </section>

          </fieldset>

          {/* Form Actions */}
          <div className="flex flex-col-reverse gap-3 border-t border-slate-100 bg-slate-50/60 px-5 py-6 sm:flex-row sm:items-center sm:px-8">

            {/* Cancel */}
            <button
              type="button"
              disabled={isUpdating}
              onClick={() => router.push(`/company/jobs/${id}`)}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-[#5846B5] bg-white px-7 text-sm font-semibold text-[#5846B5] transition hover:bg-purple-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <FiX size={17} />
              Cancel
            </button>

            {/* Save Changes */}
            <button
              type="submit"
              disabled={isUpdating || !isDirty}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#3479E8] to-[#753FE0] px-8 text-sm font-bold text-white shadow-lg shadow-purple-200/70 transition hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isUpdating ? (
                <>
                  <FiLoader
                    size={17}
                    className="animate-spin"
                  />
                  Saving...
                </>
              ) : (
                <>
                  <FiSave size={17} />
                  Save Changes
                </>
              )}
            </button>

          </div>
        </form>
      </div>
    </div>
  );
}