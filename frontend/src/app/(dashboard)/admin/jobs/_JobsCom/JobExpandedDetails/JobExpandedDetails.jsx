
"use client";

import { approveJob } from "@/app/apis/adminJobManage/approveJob.action";
import { rejectJob } from "@/app/apis/adminJobManage/rejectJob.action";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  FiBriefcase,
  FiMapPin,
  FiMail,
  FiFileText,
  FiCheckCircle,
  FiXCircle,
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

export default function JobExpandedDetails({ jobId }) {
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
// approve job
const queryClient = useQueryClient();

const { mutate: approveMutate, isPending: isApproving } = useMutation({
  mutationFn: approveJob,
  onSuccess: () => {
    queryClient.invalidateQueries({
      queryKey: ["adminJobs"],
    });
    queryClient.invalidateQueries({
      queryKey: ["adminDashboard"],
    });

    queryClient.invalidateQueries({
      queryKey: ["adminJobDetails", jobId],
    });
  },
});
// reject job
const { mutate: rejectMutate, isPending: isRejecting } = useMutation({
  mutationFn: rejectJob,
  onSuccess: () => {
    queryClient.invalidateQueries({
      queryKey: ["adminJobs"],
    });

    queryClient.invalidateQueries({
      queryKey: ["adminJobDetails", jobId],
    });
  },
});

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
{job.approvalStatus === "pending" && (
  <div className="mb-6 flex flex-wrap justify-end gap-3">
    <button
      type="button"
      disabled={isApproving || isRejecting}
      onClick={() => approveMutate(jobId)}
      className="inline-flex h-10 items-center gap-2 rounded-xl border border-emerald-200 bg-white px-4 text-sm font-medium text-emerald-700 transition-all duration-200 hover:border-emerald-300 hover:bg-emerald-50 disabled:cursor-not-allowed disabled:opacity-50"
    >
      <FiCheckCircle className="text-base" />
      {isApproving ? "Approving..." : "Approve"}
    </button>

    <button
      type="button"
      disabled={isApproving || isRejecting}
      onClick={() => rejectMutate(jobId)}
      className="inline-flex h-10 items-center gap-2 rounded-xl border border-rose-200 bg-white px-4 text-sm font-medium text-rose-600 transition-all duration-200 hover:border-rose-300 hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-50"
    >
      <FiXCircle className="text-base" />
      {isRejecting ? "Rejecting..." : "Reject"}
    </button>
  </div>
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
