
"use client";

import { useState } from "react";
import { toast } from "react-toastify";
import { approveJob } from "@/app/apis/adminJobManage/approveJob.action";
import { rejectJob } from "@/app/apis/adminJobManage/rejectJob.action";
import { deleteJobByAdmin } from "@/app/apis/adminJobManage/deleteJob.action";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  FiBriefcase,
  FiMapPin,
  FiMail,
  FiFileText,
  FiCheckCircle,
  FiXCircle,
  FiTrash2,
} from "react-icons/fi";
import JobExpandedDetailsSkeleton from "../JobExpandedDetailsSkeleton/JobExpandedDetailsSkeleton";
import StatesHandler from "@/app/_Components/StatesHandler/StatesHandler";

function DetailItem({ icon: Icon, label, value }) {
  return (
    <div>
      <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-slate-400">
        <Icon className="text-base" />
        {label}
      </p>

      <p className="text-[15px] font-medium leading-relaxed text-slate-800">
        {value || "Not provided"}
      </p>
    </div>
  );
}

// Turns a failed action result into an error, so onError can show it.
async function run(action) {
  const result = await action;

  if (!result.success) {
    throw new Error(result.message);
  }

  return result;
}

export default function JobExpandedDetails({ jobId }) {
  const [isRejectOpen, setIsRejectOpen] = useState(false);
  const [rejectionReason, setRejectionReason] = useState("");

  // get job
  const {
    data: job,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["adminJobDetails", jobId],
    queryFn: async () => {
      const response = await fetch(`/api/admin/jobs/${jobId}`);
      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.message || "Failed to fetch job details");
      }

      return payload.results;
    },
    enabled: !!jobId,
  });
const queryClient = useQueryClient();

function refreshLists() {
  queryClient.invalidateQueries({ queryKey: ["adminJobs"] });
  queryClient.invalidateQueries({ queryKey: ["adminDashboard"] });
}

const showError = (error) => toast.error(error.message);

// approve job
const { mutate: approveMutate, isPending: isApproving } = useMutation({
  mutationFn: () => run(approveJob(jobId)),
  onSuccess: () => {
    toast.success("Job approved");
    refreshLists();
    queryClient.invalidateQueries({ queryKey: ["adminJobDetails", jobId] });
  },
  onError: showError,
});

// reject job
const { mutate: rejectMutate, isPending: isRejecting } = useMutation({
  mutationFn: () =>
    run(rejectJob({ jobId, rejectionReason: rejectionReason.trim() })),
  onSuccess: () => {
    toast.success("Job rejected");
    setIsRejectOpen(false);
    refreshLists();
    queryClient.invalidateQueries({ queryKey: ["adminJobDetails", jobId] });
  },
  onError: showError,
});

// delete job
const { mutate: deleteMutate, isPending: isDeleting } = useMutation({
  mutationFn: () => run(deleteJobByAdmin(jobId)),
  onSuccess: () => {
    toast.success("Job deleted");
    refreshLists();
  },
  onError: showError,
});

const isBusy = isApproving || isRejecting || isDeleting;

function handleDelete() {
  const confirmed = window.confirm(
    `Are you sure you want to delete "${job?.title}"? Its applications will be deleted too.`
  );

  if (confirmed) deleteMutate();
}

  const formatLabel = (value) => {
    if (!value) return "Not provided";

    return value
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join("-");
  };

 if (isLoading || isError || !job) {
  return (
    <StatesHandler
      type={
        isLoading
          ? "loading"
          : isError
            ? "error"
            : "empty"
      }
      title="Job details not found"
      description="Unable to find this job. Please try again."
      skeleton={<JobExpandedDetailsSkeleton />}
    />
  );
}

  return (
    <div className="border-t border-slate-100 bg-slate-50/70 p-5 md:p-7">
      {/* btns */}
      <div className="mb-6 flex flex-wrap justify-end gap-3">
        {job.approvalStatus === "pending" && (
          <>
            <button
              type="button"
              disabled={isBusy}
              onClick={() => approveMutate()}
              className="inline-flex h-10 items-center gap-2 rounded-xl border bg-white px-4 text-sm font-medium transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50 border-emerald-200 text-emerald-700 hover:border-emerald-300 hover:bg-emerald-50"
            >
              <FiCheckCircle className="text-base" />
              {isApproving ? "Approving..." : "Approve"}
            </button>

            <button
              type="button"
              disabled={isBusy}
              aria-expanded={isRejectOpen}
              onClick={() => setIsRejectOpen((open) => !open)}
              className="inline-flex h-10 items-center gap-2 rounded-xl border bg-white px-4 text-sm font-medium transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50 border-rose-200 text-rose-600 hover:border-rose-300 hover:bg-rose-50"
            >
              <FiXCircle className="text-base" />
              Reject
            </button>
          </>
        )}

        <button
          type="button"
          disabled={isBusy}
          onClick={handleDelete}
          className="inline-flex h-10 items-center gap-2 rounded-xl border bg-white px-4 text-sm font-medium transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50 border-slate-200 text-slate-600 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-600"
        >
          <FiTrash2 className="text-base" />
          {isDeleting ? "Deleting..." : "Delete"}
        </button>
      </div>

      {/* rejection reason, sent to the company */}
      {job.approvalStatus === "pending" && isRejectOpen && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            rejectMutate();
          }}
          className="mb-6 rounded-2xl border border-rose-200 bg-white p-5"
        >
          <label
            htmlFor={`reason-${jobId}`}
            className="text-sm font-semibold text-slate-800"
          >
            Why is this job rejected? The company will see this reason.
          </label>

          <textarea
            id={`reason-${jobId}`}
            rows={3}
            maxLength={500}
            value={rejectionReason}
            onChange={(e) => setRejectionReason(e.target.value)}
            className="mt-3 w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-rose-300 focus:ring-4 focus:ring-rose-50"
          />

          <div className="mt-3 flex justify-end">
            <button
              type="submit"
              disabled={isBusy || !rejectionReason.trim()}
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-rose-600 px-4 text-sm font-medium text-white transition hover:bg-rose-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isRejecting ? "Rejecting..." : "Reject job"}
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {/* Company Information */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <h3 className="mb-5 font-bold text-blue-600">
            COMPANY INFORMATION
          </h3>

          <div className="space-y-5">
            <DetailItem
              icon={FiBriefcase}
              label="Company Name"
              value={job.companyName}
            />

            <DetailItem
              icon={FiMail}
              label="Company Email"
              value={job.companyEmail}
            />

            <DetailItem
              icon={FiMapPin}
              label="Location"
              value={job.location}
            />
          </div>
        </div>

        {/* Job Information */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <h3 className="mb-5 font-bold text-violet-600">
            JOB INFORMATION
          </h3>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <DetailItem
              icon={FiBriefcase}
              label="Job Title"
              value={job.title}
            />

            <DetailItem
              icon={FiFileText}
              label="Job Type"
              value={formatLabel(job.employmentType)}
            />

            <DetailItem
              icon={FiFileText}
              label="Experience Level"
              value={formatLabel(job.experienceLevel)}
            />

            <DetailItem
              icon={FiBriefcase}
              label="Openings"
              value={job.openings}
            />

            <DetailItem
              icon={FiCheckCircle}
              label="Approval Status"
              value={formatLabel(job.approvalStatus)}
            />
          </div>
        </div>

        {/* Description */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <h3 className="mb-4 flex items-center gap-2 font-bold text-slate-500">
            <FiFileText />
            DESCRIPTION
          </h3>

          <p className="text-[15px] leading-7 text-slate-600">
            {job.description || "Not provided"}
          </p>
        </div>

        {/* Requirements */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <h3 className="mb-4 flex items-center gap-2 font-bold text-slate-500">
            <FiCheckCircle />
            REQUIRED SKILLS
          </h3>

          <div className="flex flex-wrap gap-2">
            {job.requiredSkills?.length ? (
              job.requiredSkills.map((skill, index) => (
                <span
                  key={index}
                  className="rounded-full bg-violet-50 px-3 py-1.5 text-sm font-medium text-violet-700"
                >
                  {skill}
                </span>
              ))
            ) : (
              <p className="text-sm text-slate-500">Not provided</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
