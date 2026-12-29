"use client";

import { useRouter } from "next/navigation";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
  FiPauseCircle,
  FiPlayCircle,
  FiShield,
  FiTrash2,
  FiLoader,
} from "react-icons/fi";

import { toast } from "react-toastify";

import { updateCompanyStatus } from "@/app/apis/adminCompaniesManage/updateCompanyStatus.action";
import { unwrapAction } from "@/utilities/actionResult";
import { verifyCompany } from "@/app/apis/adminCompaniesManage/verifyCompany.action";
import { deleteCompany } from "@/app/apis/adminCompaniesManage/deleteCompany.action";

export default function CompanyActions({
  company,
  variant = "row",
}) {
  const router = useRouter();
  const queryClient = useQueryClient();

  const id = company._id;
  const status = company.status?.toLowerCase();

  const isActive = status === "active";
  const isPaused = status === "paused";
  const isVerified = company.approvedByAdmin === true;

  const isDetails = variant === "details";

  // Refresh Company Queries
  async function refreshCompanies() {
    await Promise.all([
      queryClient.invalidateQueries({
        queryKey: ["adminCompanies"],
      }),

      queryClient.invalidateQueries({
        queryKey: ["adminCompanyDetails", id],
      }),
    ]);
  }

  // Update Status
  const {
    mutate: changeStatus,
    isPending: isUpdating,
    variables,
  } = useMutation({
    mutationFn: unwrapAction(updateCompanyStatus),

    onSuccess: async (_, variables) => {
      toast.success(
        variables.status === "active"
          ? "Company activated successfully"
          : "Company paused successfully"
      );

      await refreshCompanies();
    },

    onError: (error) => {
      toast.error(
        error.message || "Failed to update company status"
      );
    },
  });

  // Verify Company
  const {
    mutate: approveCompany,
    isPending: isVerifying,
  } = useMutation({
    mutationFn: unwrapAction(verifyCompany),

    onSuccess: async () => {
      toast.success("Company verified successfully");

      await refreshCompanies();
    },

    onError: (error) => {
      toast.error(
        error.message || "Failed to verify company"
      );
    },
  });

  // Delete Company
  const {
    mutate: removeCompany,
    isPending: isDeleting,
    isSuccess: isDeleted,
  } = useMutation({
    mutationFn: unwrapAction(deleteCompany),

    onSuccess: async () => {
      toast.success("Company deleted successfully");

      await queryClient.cancelQueries({
        queryKey: ["adminCompanyDetails", id],
      });

      if (isDetails) {
        router.replace("/admin/companies");
      } else {
        queryClient.removeQueries({
          queryKey: ["adminCompanyDetails", id],
          exact: true,
        });
      }

      await queryClient.invalidateQueries({
        queryKey: ["adminCompanies"],
      });
    },

    onError: (error) => {
      toast.error(
        error.message || "Failed to delete company"
      );
    },
  });

  // Loading States
  const isPending =
    isUpdating ||
    isVerifying ||
    isDeleting ||
    isDeleted;

  const isPausing =
    isUpdating && variables?.status === "paused";

  const isActivating =
    isUpdating && variables?.status === "active";

  function handlePause() {
    if (isPending) return;

    changeStatus({
      companyId: id,
      status: "paused",
    });
  }

  function handleActivate() {
    if (isPending) return;

    changeStatus({
      companyId: id,
      status: "active",
    });
  }

  function handleVerify() {
    if (isPending) return;

    approveCompany(id);
  }

  function handleDelete() {
    if (isPending) return;

    const confirmed = window.confirm(
      `Are you sure you want to delete "${company.companyName || "this company"}"? Its jobs and their applications will be deleted too.`
    );

    if (confirmed) removeCompany(id);
  }

  const buttonClasses = `
    inline-flex min-h-10 items-center justify-center
    gap-2 rounded-xl border px-3 py-2.5
    text-xs font-semibold transition
    disabled:cursor-not-allowed disabled:opacity-50
    ${isDetails ? "w-full text-sm" : "flex-1 2xl:flex-none"}
  `;

  const labelClasses = isDetails ? "" : "2xl:hidden";

  return (
    <div
      className={
        isDetails
          ? "flex flex-col gap-3"
          : "flex flex-wrap items-center gap-2 2xl:justify-end"
      }
    >
      {/* Verify Company */}
      {(!isVerified || isVerifying) && (
        <button
          type="button"
          title="Verify company"
          aria-label="Verify company"
          disabled={isPending}
          onClick={handleVerify}
          className={`${buttonClasses} border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100`}
        >
          {isVerifying ? (
            <FiLoader size={17} className="animate-spin" />
          ) : (
            <FiShield size={17} />
          )}

          <span className={labelClasses}>
            {isVerifying ? "Verifying..." : "Verify"}
          </span>
        </button>
      )}

      {/* Pause Company */}
      {(isActive || isPausing) && (
        <button
          type="button"
          title="Pause company"
          aria-label="Pause company"
          disabled={isPending}
          onClick={handlePause}
          className={`${buttonClasses} border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100`}
        >
          {isPausing ? (
            <FiLoader size={17} className="animate-spin" />
          ) : (
            <FiPauseCircle size={17} />
          )}

          <span className={labelClasses}>
            {isPausing ? "Pausing..." : "Pause"}
          </span>
        </button>
      )}

      {/* Activate Company */}
      {(isPaused || isActivating) && (
        <button
          type="button"
          title="Activate company"
          aria-label="Activate company"
          disabled={isPending}
          onClick={handleActivate}
          className={`${buttonClasses} border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100`}
        >
          {isActivating ? (
            <FiLoader size={17} className="animate-spin" />
          ) : (
            <FiPlayCircle size={17} />
          )}

          <span className={labelClasses}>
            {isActivating ? "Activating..." : "Activate"}
          </span>
        </button>
      )}

      {/* Danger Zone */}
      {isDetails && (
        <div className="mt-2 border-t border-slate-100 pt-4">
          <h4 className="text-xs font-bold uppercase tracking-wide text-red-500">
            Danger Zone
          </h4>

          <p className="mt-2 text-xs leading-5 text-slate-400">
            Deleting a company is a destructive action.
          </p>
        </div>
      )}

      {/* Delete Company */}
      <button
        type="button"
        title="Delete company"
        aria-label="Delete company"
        disabled={isPending}
        onClick={handleDelete}
        className={`${buttonClasses} border-red-200 bg-red-50 text-red-600 hover:bg-red-100`}
      >
        {isDeleting ? (
          <FiLoader size={17} className="animate-spin" />
        ) : (
          <FiTrash2 size={17} />
        )}

        <span className={labelClasses}>
          {isDeleting ? "Deleting..." : "Delete"}
        </span>
      </button>
    </div>
  );
}