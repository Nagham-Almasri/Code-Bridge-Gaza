"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

import {
  FiEdit3,
  FiTrash2,
  FiPauseCircle,
  FiPlayCircle,
  FiSettings,
  FiLoader,
} from "react-icons/fi";

import { updateJobStatus } from "@/app/apis/company/updateJobStatus.action";
import { unwrapAction } from "@/utilities/actionResult";
import { deleteJob } from "@/app/apis/company/deleteJob.action";

export default function JobActions({ id, job }) {
  const router = useRouter();
  const queryClient = useQueryClient();

  // Job Status
  const isActive = job.status === "active";
  const isClosed = job.status === "closed";

  // Refresh Jobs Queries
  async function refreshJobs() {
    await Promise.all([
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
  }

  // Update Job Status Mutation
  const {
    mutate: changeStatus,
    isPending: isUpdating,
    variables,
  } = useMutation({
    mutationFn: unwrapAction(updateJobStatus),

    onSuccess: async (_, variables) => {
      if (variables.status === "closed") {
        toast.success("Job closed successfully");
      } else {
        toast.success("Job reopened successfully");
      }

      await queryClient.invalidateQueries({
        queryKey: ["companyJob", id],
      });

      await refreshJobs();
    },

    onError: (error) => {
      toast.error(error.message || "Failed to update job status");
    },
  });

  // Delete Job Mutation
  const {
    mutate: removeJob,
    isPending: isDeleting,
    isSuccess: isDeleted,
  } = useMutation({
    mutationFn: unwrapAction(deleteJob),

    onSuccess: async () => {
      toast.success("Job deleted successfully");

      await queryClient.cancelQueries({
        queryKey: ["companyJob", id],
      });

      await queryClient.cancelQueries({
        queryKey: ["jobApplications", id],
      });

      router.replace("/company/jobs");

      await refreshJobs();
    },

    onError: (error) => {
      toast.error(error.message || "Failed to delete job");
    },
  });

  // Loading States
  const isPending = isUpdating || isDeleting || isDeleted;

  const isClosing =
    isUpdating && variables?.status === "closed";

  const isReopening =
    isUpdating && variables?.status === "active";

  // Close Job
  function handleCloseJob() {
    if (isPending) return;

    changeStatus({
      id,
      status: "closed",
    });
  }

  // Reopen Job
  function handleReopenJob() {
    if (isPending) return;

    changeStatus({
      id,
      status: "active",
    });
  }

  // Delete Job
  function handleDeleteJob() {
    if (isPending) return;

    removeJob(id);
  }

  const buttonClasses =
    "inline-flex w-full items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50";

  return (
    <section className="rounded-2xl border border-[#E7EAF0] bg-white p-5 shadow-sm">

      {/* Card Header */}
      <div className="mb-5 flex items-center gap-3">

        <div className="flex size-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
          <FiSettings size={20} />
        </div>

        <div>
          <h2 className="font-bold text-slate-900">
            Manage Job
          </h2>

          <p className="mt-1 text-xs text-slate-400">
            Manage your job listing
          </p>
        </div>

      </div>

      {/* Job Actions */}
      <div className="space-y-3">

        {/* Edit Job */}
        <Link
          href={`/company/jobs/${id}/edit`}
          aria-disabled={isPending}
          tabIndex={isPending ? -1 : 0}
          onClick={(e) => {
            if (isPending) e.preventDefault();
          }}
          className={`${buttonClasses} border-violet-200 bg-violet-50 text-violet-700 hover:bg-violet-100 ${
            isPending ? "pointer-events-none opacity-50" : ""
          }`}
        >
          <FiEdit3 size={17} />
          Edit Job
        </Link>

        {/* Close Job */}
        {isActive && (
          <button
            type="button"
            disabled={isPending}
            onClick={handleCloseJob}
            className={`${buttonClasses} border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100`}
          >
            {isClosing ? (
              <>
                <FiLoader size={18} className="animate-spin" />
                Closing...
              </>
            ) : (
              <>
                <FiPauseCircle size={18} />
                Close Job
              </>
            )}
          </button>
        )}

        {/* Reopen Job */}
        {isClosed && (
          <button
            type="button"
            disabled={isPending}
            onClick={handleReopenJob}
            className={`${buttonClasses} border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100`}
          >
            {isReopening ? (
              <>
                <FiLoader size={18} className="animate-spin" />
                Reopening...
              </>
            ) : (
              <>
                <FiPlayCircle size={18} />
                Reopen Job
              </>
            )}
          </button>
        )}

        <div className="my-2 border-t border-slate-100" />

        {/* Delete Job */}
        <button
          type="button"
          disabled={isPending}
          onClick={handleDeleteJob}
          className={`${buttonClasses} border-red-200 text-red-600 hover:bg-red-50`}
        >
          {isDeleting ? (
            <>
              <FiLoader size={17} className="animate-spin" />
              Deleting...
            </>
          ) : (
            <>
              <FiTrash2 size={17} />
              Delete Job
            </>
          )}
        </button>

      </div>
    </section>
  );
}