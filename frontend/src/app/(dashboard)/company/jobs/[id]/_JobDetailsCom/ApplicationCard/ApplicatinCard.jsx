"use client";

import {
  FiUser,
  FiCalendar,
  FiArrowUpRight,
  FiFileText,
  FiCheckCircle,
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

  // Accept Application Mutation
  const {
    mutate: acceptApplication,
    isPending: isAccepting,
  } = useMutation({
    mutationFn: updateApplicationStatus,

    onSuccess: async () => {
      toast.success("Application accepted successfully");

      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["jobApplications", application.job],
        }),

        queryClient.invalidateQueries({
          queryKey: ["companyApplications"],
        }),
      ]);
    },

    onError: (error) => {
      toast.error(
        error.message || "Failed to accept application"
      );
    },
  });

  // Accept Application
  function handleAccept() {
    if (isAccepting || !isPending) return;

    acceptApplication({
      applicationId: application._id,
      status: "accepted",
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

            {/* Major & Experience Level */}
            <div className="mt-3 flex flex-wrap items-center gap-2">

              {applicant.major && (
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-violet-50 px-2.5 py-1.5 text-[11px] font-medium capitalize text-violet-700">
                  <FiCode size={13} />
                  {applicant.major}
                </span>
              )}

              {applicant.experienceLevel && (
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-1.5 text-[11px] font-medium capitalize text-slate-600">
                  <FiBriefcase size={12} />
                  {applicant.experienceLevel}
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

        {/* Accept Button */}
        {isPending && (
          <button
            type="button"
            disabled={isAccepting}
            onClick={handleAccept}
            className="ml-auto inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
          >

            {isAccepting ? (
              <>
                <FiLoader
                  size={16}
                  className="animate-spin"
                />
                Accepting...
              </>
            ) : (
              <>
                <FiCheckCircle size={16} />
                Accept
              </>
            )}

          </button>
        )}

        {/* Already Accepted */}
        {isAccepted && (
          <div className="ml-auto inline-flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-700">
            <FiCheckCircle size={16} />
            Accepted
          </div>
        )}

      </div>
    </div>
  );
}