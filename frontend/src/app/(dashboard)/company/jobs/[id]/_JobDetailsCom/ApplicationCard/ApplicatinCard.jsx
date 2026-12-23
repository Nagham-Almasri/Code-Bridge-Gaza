"use client";

import { formatMajor, formatExperience } from "@/utilities/labels";
import Link from "next/link";
import {
  FiUser,
  FiCalendar,
  FiArrowUpRight,
  FiFileText,
  FiCheckCircle,
  FiXCircle,
  FiLoader,
  FiCode,
  FiBriefcase,
} from "react-icons/fi";

import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import { toast } from "react-toastify";

import { updateApplicationStatus } from "@/app/apis/company/updateApplicationStatus.action";

const statusStyles = {
  pending: "bg-amber-50 text-amber-700",
  accepted: "bg-emerald-50 text-emerald-700",
  rejected: "bg-red-50 text-red-600",
  reviewed: "bg-blue-50 text-blue-700",
};

export default function ApplicationCard({ application }) {
  const queryClient = useQueryClient();

  // Applicant Information
  const applicant = application.applicant || {};

  const name = applicant.fullName || "Unknown Applicant";
  const email = applicant.email || "No email provided";

  const status = application.status?.toLowerCase() || "pending";

  const isPending = status === "pending";
  const isAccepted = status === "accepted";

  const isRejected = status === "rejected";

  // The job is an id on the job page and an object on the applications page
  const jobId = application.job?._id || application.job;
  const jobTitle = application.job?.title;

  // Accept / Reject Application Mutation
  const {
    mutate: changeStatus,
    isPending: isUpdating,
    variables,
  } = useMutation({
    mutationFn: async (data) => {
      const result = await updateApplicationStatus(data);

      if (!result.success) {
        throw new Error(result.message);
      }

      return result;
    },

    onSuccess: async (_, variables) => {
      toast.success(
        variables.status === "accepted"
          ? "Application accepted successfully"
          : "Application rejected"
      );

      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["jobApplications", jobId],
        }),

        queryClient.invalidateQueries({
          queryKey: ["companyApplications"],
        }),
      ]);
    },

    onError: (error) => {
      toast.error(
        error.message || "Failed to update application"
      );
    },
  });

  const isAccepting = isUpdating && variables?.status === "accepted";
  const isRejecting = isUpdating && variables?.status === "rejected";

  // Accept Application
  function handleAccept() {
    if (isUpdating || !isPending) return;

    changeStatus({
      applicationId: application._id,
      status: "accepted",
    });
  }

  // Reject Application
  function handleReject() {
    if (isUpdating || !isPending) return;

    const confirmed = window.confirm(
      `Reject the application from ${name}? They will be notified by email.`
    );

    if (!confirmed) return;

    changeStatus({
      applicationId: application._id,
      status: "rejected",
    });
  }

  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-4 transition hover:border-violet-200 hover:shadow-sm sm:p-5">

      {/* Applicant Information */}
      <div className="flex flex-wrap items-start justify-between gap-3">

        <div className="flex min-w-0 flex-1 items-start gap-3">

          {/* Profile Image */}
          <div className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-violet-50 text-xl text-violet-600">

            {applicant.profileImage ? (
              <img
                src={applicant.profileImage}
                alt={name}
                className="h-full w-full object-cover"
              />
            ) : (
              <FiUser />
            )}

          </div>

          {/* Applicant Details */}
          <div className="min-w-0">

            <h3 className="truncate text-sm font-bold text-slate-800">
              {name}
            </h3>

            <p className="mt-1 break-all text-xs text-slate-500">
              {email}
            </p>

            {jobTitle && (
              <p className="mt-1 text-xs text-slate-500">
                Applied for{" "}
                <Link
                  href={`/company/jobs/${jobId}`}
                  className="font-semibold capitalize text-violet-700 hover:underline"
                >
                  {jobTitle}
                </Link>
              </p>
            )}

            {/* Major & Experience Level */}
            <div className="mt-3 flex flex-wrap items-center gap-2">

              {applicant.major && (
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-violet-50 px-2.5 py-1.5 text-[11px] font-medium capitalize text-violet-700">
                  <FiCode size={13} />
                  {formatMajor(applicant.major)}
                </span>
              )}

              {applicant.experienceLevel && (
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-1.5 text-[11px] font-medium capitalize text-slate-600">
                  <FiBriefcase size={12} />
                  {formatExperience(applicant.experienceLevel)}
                </span>
              )}

            </div>

          </div>
        </div>

        {/* Application Status */}
        <span
          className={`shrink-0 rounded-full px-3 py-1.5 text-[11px] font-semibold capitalize ${
            statusStyles[status] ||
            "bg-slate-100 text-slate-600"
          }`}
        >
          {status}
        </span>

      </div>

      {/* Application Date */}
      {application.createdAt && (
        <div className="mt-4 flex items-center gap-1.5 text-xs text-slate-400">

          <FiCalendar size={13} />

          Applied{" "}
          {new Date(application.createdAt).toLocaleDateString(
            "en-GB"
          )}

        </div>
      )}

      {/* Application Actions */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">

        {/* View CV */}
        {application.cvUrl && (
          <a
            href={application.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-violet-200 bg-violet-50/50 px-4 py-2.5 text-xs font-semibold text-violet-700 transition hover:bg-violet-100"
          >
            <FiFileText size={16} />
            View CV
            <FiArrowUpRight size={13} />
          </a>
        )}

        {/* Reject / Accept Buttons */}
        {isPending && (
          <div className="ml-auto flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={isUpdating}
              onClick={handleReject}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-white px-5 py-2.5 text-xs font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isRejecting ? (
                <FiLoader size={16} className="animate-spin" />
              ) : (
                <FiXCircle size={16} />
              )}
              {isRejecting ? "Rejecting..." : "Reject"}
            </button>

            <button
              type="button"
              disabled={isUpdating}
              onClick={handleAccept}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isAccepting ? (
                <FiLoader size={16} className="animate-spin" />
              ) : (
                <FiCheckCircle size={16} />
              )}
              {isAccepting ? "Accepting..." : "Accept"}
            </button>
          </div>
        )}

        {/* Already Accepted */}
        {isAccepted && (
          <div className="ml-auto inline-flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-700">
            <FiCheckCircle size={16} />
            Accepted
          </div>
        )}

        {/* Already Rejected */}
        {isRejected && (
          <div className="ml-auto inline-flex items-center gap-2 rounded-xl bg-red-50 px-4 py-2.5 text-xs font-semibold text-red-600">
            <FiXCircle size={16} />
            Rejected
          </div>
        )}

      </div>
    </div>
  );
}