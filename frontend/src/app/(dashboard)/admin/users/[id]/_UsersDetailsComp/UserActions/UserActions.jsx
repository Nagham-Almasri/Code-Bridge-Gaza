"use client";

import { useRouter } from "next/navigation";

import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import {
  FiSettings,
  FiPauseCircle,
  FiPlayCircle,
  FiTrash2,
  FiLoader,
} from "react-icons/fi";

import { toast } from "react-toastify";

import { updateUserStatus } from "@/app/apis/adminUsersManage/updateUserStatus.action";
import { deleteUser } from "@/app/apis/adminUsersManage/deleteUser.action";

export default function UserActions({ id, user }) {
  const router = useRouter();
  const queryClient = useQueryClient();

  const status = user.status?.toLowerCase();

  const isActive = status === "active";
  const isPaused = status === "paused";

  // Update Account Status
  const {
    mutate: changeStatus,
    isPending: isUpdating,
    variables,
  } = useMutation({
    mutationFn: updateUserStatus,

    onSuccess: async (_, variables) => {
      toast.success(
        variables.status === "active"
          ? "User activated successfully"
          : "User paused successfully"
      );

      // Update User Details Cache
      queryClient.setQueryData(
        ["adminUserDetails", id],
        (oldUser) =>
          oldUser
            ? { ...oldUser, status: variables.status }
            : oldUser
      );

      // Update Users List Cache
      queryClient.setQueryData(
        ["adminRecentUsers"],
        (oldUsers) =>
          oldUsers?.map((item) =>
            item._id === id
              ? { ...item, status: variables.status }
              : item
          )
      );

      // Refresh Queries
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["adminUserDetails", id],
        }),

        queryClient.invalidateQueries({
          queryKey: ["adminRecentUsers"],
        }),
      ]);
    },

    onError: (error) => {
      toast.error(
        error.message || "Failed to update user status"
      );
    },
  });

  // Delete Account
  const {
    mutate: removeUser,
    isPending: isDeleting,
    isSuccess: isDeleted,
  } = useMutation({
    mutationFn: deleteUser,

    onSuccess: async () => {
      toast.success("User deleted successfully");

      await queryClient.cancelQueries({
        queryKey: ["adminUserDetails", id],
      });

      // Remove User From List Cache
      queryClient.setQueryData(
        ["adminRecentUsers"],
        (oldUsers) =>
          oldUsers?.filter((item) => item._id !== id)
      );

      router.replace("/admin/users");

      await queryClient.invalidateQueries({
        queryKey: ["adminRecentUsers"],
      });
    },

    onError: (error) => {
      toast.error(
        error.message || "Failed to delete user"
      );
    },
  });

  const isPending = isUpdating || isDeleting || isDeleted;

  const isPausing =
    isUpdating && variables?.status === "paused";

  const isActivating =
    isUpdating && variables?.status === "active";

  // Pause Account
  function handlePause() {
    if (isPending) return;

    changeStatus({
      userId: id,
      status: "paused",
    });
  }

  // Activate Account
  function handleActivate() {
    if (isPending) return;

    changeStatus({
      userId: id,
      status: "active",
    });
  }

  // Delete Account
  function handleDelete() {
    if (isPending) return;

    removeUser(id);
  }

  const buttonClasses =
    "inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50";

  return (
    <section className="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-sm">

      {/* Header */}
      <div className="mb-5 flex items-center gap-3">

        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
          <FiSettings size={21} />
        </div>

        <div>
          <h3 className="text-base font-bold text-slate-900">
            Manage User
          </h3>

          <p className="mt-1 text-xs text-slate-400">
            Administrative actions
          </p>
        </div>

      </div>

      {/* Account Actions */}
      <div className="space-y-3">

        {/* Pause Account */}
        {(isActive || isPausing) && (
          <button
            type="button"
            onClick={handlePause}
            disabled={isPending}
            className={`${buttonClasses} border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100`}
          >
            {isPausing ? (
              <>
                <FiLoader className="animate-spin" size={17} />
                Pausing Account...
              </>
            ) : (
              <>
                <FiPauseCircle size={17} />
                Pause Account
              </>
            )}
          </button>
        )}

        {/* Activate Account */}
        {(isPaused || isActivating) && (
          <button
            type="button"
            onClick={handleActivate}
            disabled={isPending}
            className={`${buttonClasses} border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100`}
          >
            {isActivating ? (
              <>
                <FiLoader className="animate-spin" size={17} />
                Activating Account...
              </>
            ) : (
              <>
                <FiPlayCircle size={17} />
                Activate Account
              </>
            )}
          </button>
        )}

      </div>

      {/* Danger Zone */}
      <div className="mt-5 border-t border-slate-100 pt-5">

        <h4 className="text-xs font-bold uppercase tracking-wide text-red-500">
          Danger Zone
        </h4>

        <p className="mb-4 mt-2 text-xs leading-5 text-slate-400">
          Deleting a user account is a destructive action.
        </p>

        <button
          type="button"
          onClick={handleDelete}
          disabled={isPending}
          className={`${buttonClasses} border-red-200 bg-red-50 text-red-600 hover:bg-red-100`}
        >
          {isDeleting ? (
            <>
              <FiLoader className="animate-spin" size={17} />
              Deleting Account...
            </>
          ) : (
            <>
              <FiTrash2 size={17} />
              Delete Account
            </>
          )}
        </button>

      </div>

    </section>
  );
}