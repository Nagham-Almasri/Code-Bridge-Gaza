
"use client";
import { formatMajor } from "@/utilities/labels";

import { useEffect, useState } from "react";
import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import Link from "next/link";

import {
  FiEye,
  FiSearch,
  FiChevronDown,
  FiChevronLeft,
  FiChevronRight,
  FiPauseCircle,
  FiPlayCircle,
  FiTrash2,
  FiLoader,
  FiUsers,
} from "react-icons/fi";

import { toast } from "react-toastify";

import StatesHandler from "@/app/_Components/StatesHandler/StatesHandler";
import UsersListSkeleton from "../UsersListSkeleton/UsersListSkeleton";

import { updateUserStatus } from "@/app/apis/adminUsersManage/updateUserStatus.action";
import { unwrapAction } from "@/utilities/actionResult";
import { deleteUser } from "@/app/apis/adminUsersManage/deleteUser.action";

const LIMIT = 10;

export default function UsersList() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [majorFilter, setMajorFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");
  const [page, setPage] = useState(1);

  const queryClient = useQueryClient();

  // =========================
  // Get Majors
  // =========================

  const {
    data: majorsData = [],
    isLoading: majorLoading,
    isError: majorError,
    refetch: refetchMajors,
  } = useQuery({
    queryKey: ["majors"],

    queryFn: async () => {
      const response = await fetch("/api/admin/users/majors");

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.message || "Failed to fetch majors");
      }

      return payload.results || [];
    },
  });

  // Reset Page When Filters Change
 

  useEffect(() => {
    setPage(1);
  }, [searchTerm, statusFilter, majorFilter, sortBy]);

  // Get Users - Server Pagination

  const {
    data,
    isPending,
    isError,
    error,
    refetch,
    isFetching,
  } = useQuery({
    queryKey: [
      "adminUsers",
      {
        page,
        limit: LIMIT,
        search: searchTerm.trim(),
        status: statusFilter,
        major: majorFilter,
        sort: sortBy,
      },
    ],

    queryFn: async () => {
      const params = new URLSearchParams({
        search: searchTerm.trim(),
        status: statusFilter === "all" ? "" : statusFilter,
        major: majorFilter === "all" ? "" : majorFilter,
        sort: sortBy,
        page: String(page),
        limit: String(LIMIT),
      });

      const response = await fetch(
        `/api/admin/users?${params.toString()}`
      );

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(
          payload.message || "Failed to fetch users"
        );
      }

      return payload;
    },

    placeholderData: (previousData) => previousData,
  });

  const users = data?.results || [];
  const pagination = data?.pagination;

  const totalUsers = pagination?.total ?? 0;
  const totalPages = Math.max(1, pagination?.pages ?? 1);

  // =========================
  // Handle Invalid Page
  // =========================

  useEffect(() => {
    if (!data?.pagination || isFetching) return;

    if (page > totalPages) {
      setPage(totalPages);
    }
  }, [data, page, totalPages, isFetching]);

  // =========================
  // Reset Filters
  // =========================

  function resetFilters() {
    setSearchTerm("");
    setMajorFilter("all");
    setStatusFilter("all");
    setSortBy("newest");
    setPage(1);
  }

  // =========================
  // Styles
  // =========================

  const selectClasses =
    "h-[48px] w-full appearance-none rounded-xl border border-slate-200 bg-white px-4 pr-10 text-sm font-medium text-slate-600 outline-none transition focus:border-violet-400 focus:ring-2 focus:ring-violet-100";

  const selectIconClasses =
    "pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400";

  // =========================
  // Initial Loading
  // =========================

  if (isPending && !data) {
    return (
      <StatesHandler
        type="loading"
        skeleton={<UsersListSkeleton />}
      />
    );
  }

  // =========================
  // Error State
  // =========================

  if (isError && !data) {
    return (
      <StatesHandler
        type="error"
        title="Unable to load users"
        description={error?.message}
        action={
          <button
            type="button"
            onClick={() => refetch()}
            disabled={isFetching}
            className="rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
          >
            {isFetching ? "Retrying..." : "Try Again"}
          </button>
        }
      />
    );
  }

  return (
    <div className="min-w-0 space-y-6">

      {/* Search & Filters */}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-[2fr_1fr_1fr_1fr]">

        {/* Search */}

        <div className="relative sm:col-span-2 xl:col-span-1">

          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-lg text-slate-400" />

          <input
            type="text"
            aria-label="Search users"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by name, email or major..."
            className="h-[48px] w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 text-sm text-slate-600 outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:ring-2 focus:ring-violet-100"
          />

        </div>

        {/* Major Filter */}

        <div className="min-w-0">

          <div className="relative">

            <select
              aria-label="Filter by major"
              value={majorFilter}
              onChange={(e) => setMajorFilter(e.target.value)}
              disabled={majorLoading || majorError}
              className={`${selectClasses} capitalize disabled:opacity-60`}
            >
              <option value="all">
                {majorLoading
                  ? "Loading majors..."
                  : majorError
                    ? "Unable to load majors"
                    : "All Majors"}
              </option>

              {majorsData.map((major) => (
                <option key={major} value={major}>
                  {formatMajor(major)}
                </option>
              ))}
            </select>

            {majorLoading ? (
              <FiLoader className={`${selectIconClasses} animate-spin`} />
            ) : (
              <FiChevronDown className={selectIconClasses} />
            )}

          </div>

          {majorError && (
            <button
              type="button"
              onClick={() => refetchMajors()}
              className="mt-2 text-xs font-medium text-violet-600 hover:underline"
            >
              Retry loading majors
            </button>
          )}

        </div>

        {/* Status Filter */}

        <div className="relative">

          <select
            aria-label="Filter by status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className={selectClasses}
          >
            <option value="all">All Statuses</option>
            <option value="active">Active</option>
            <option value="paused">Paused</option>
          </select>

          <FiChevronDown className={selectIconClasses} />

        </div>

        {/* Sorting */}

        <div className="relative">

          <select
            aria-label="Sort users"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className={selectClasses}
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="name">Sort: Name</option>
          </select>

          <FiChevronDown className={selectIconClasses} />

        </div>

      </div>

      {/* Users Container */}

      <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">

        {/* Section Header */}

        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-4 py-5 sm:px-6">

          <div className="flex items-center gap-3">

            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
              <FiUsers size={21} />
            </div>

            <div>
              <h2 className="text-base font-bold text-slate-900">
                All Users
              </h2>

              <p className="mt-1 text-xs text-slate-400">
                Manage registered user accounts
              </p>
            </div>

          </div>

          <span className="rounded-lg bg-violet-50 px-3 py-2 text-xs font-semibold text-violet-700">
            {totalUsers} Users
          </span>

        </div>

        {/* Fetching Indicator */}

        {isFetching && (
          <div className="h-1 w-full overflow-hidden bg-violet-50">
            <div className="h-full w-1/3 animate-pulse rounded-full bg-violet-500" />
          </div>
        )}

        {/* Desktop Table Header */}

        <div className="hidden grid-cols-[minmax(0,2fr)_minmax(0,1fr)_110px_115px_220px] items-center gap-4 border-b border-slate-100 bg-slate-50 px-6 py-4 text-xs font-semibold text-slate-500 xl:grid">

          <span>User Name</span>
          <span>Major</span>
          <span>Status</span>
          <span>Joined Date</span>
          <span className="text-right">Actions</span>

        </div>

        {/* Users List */}

        {users.length > 0 ? (

          <div
            className={`grid grid-cols-1 gap-4 p-4 transition-opacity sm:grid-cols-2 xl:block xl:space-y-0 xl:divide-y xl:divide-slate-100 xl:p-0 ${
              isFetching ? "opacity-60" : "opacity-100"
            }`}
          >

            {users.map((user) => (
              <UserRow key={user._id} user={user} />
            ))}

          </div>

        ) : (

          <StatesHandler
            type="empty"
            icon={FiUsers}
            title="No users found"
            description="Try changing your search or filters."
            action={
              <button
                type="button"
                onClick={resetFilters}
                className="rounded-xl bg-violet-50 px-4 py-2.5 text-xs font-semibold text-violet-700 transition hover:bg-violet-100"
              >
                Clear Filters
              </button>
            }
          />

        )}

        {/* Pagination Footer */}

        <div className="flex flex-col gap-4 border-t border-slate-100 bg-slate-50/50 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">

          {/* Results Information */}

          <div className="text-xs font-medium text-slate-500 sm:text-sm">

            Showing{" "}

            <span className="font-bold text-slate-800">
              {totalUsers > 0 ? (page - 1) * LIMIT + 1 : 0}
            </span>

            {" - "}

            <span className="font-bold text-slate-800">
              {Math.min(page * LIMIT, totalUsers)}
            </span>

            {" of "}

            <span className="font-bold text-slate-800">
              {totalUsers}
            </span>

            {" users"}

          </div>

          {/* Pagination Controls */}

          <div className="flex items-center justify-between gap-2 sm:justify-end">

            <button
              type="button"
              disabled={page <= 1 || isFetching}
              onClick={() => setPage((prev) => Math.max(1, prev - 1))}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-600 transition hover:border-violet-200 hover:bg-violet-50 hover:text-violet-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <FiChevronLeft size={16} />
              Previous
            </button>

            <span className="min-w-[75px] rounded-xl bg-violet-50 px-3 py-2.5 text-center text-xs font-bold text-violet-700">
              {page} / {totalPages}
            </span>

            <button
              type="button"
              disabled={page >= totalPages || isFetching}
              onClick={() => setPage((prev) => Math.min(totalPages, prev + 1))}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-600 transition hover:border-violet-200 hover:bg-violet-50 hover:text-violet-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
              <FiChevronRight size={16} />
            </button>

          </div>

        </div>

      </section>

    </div>
  );
}


// ======================================
// User Row Component
// ======================================

function UserRow({ user }) {
  const queryClient = useQueryClient();

  const status = user.status?.toLowerCase();

  const isActive = status === "active";
  const isPaused = status === "paused";

  // =========================
  // Update User Status
  // =========================

  const {
    mutate: changeStatus,
    isPending: isUpdating,
    variables,
  } = useMutation({
    mutationFn: unwrapAction(updateUserStatus),

    onSuccess: async (_, variables) => {
      toast.success(
        variables.status === "active"
          ? "User activated successfully"
          : "User paused successfully"
      );

      // Update cached paginated lists

      queryClient.setQueriesData(
        { queryKey: ["adminUsers"] },
        (oldData) => {
          if (!oldData?.results) return oldData;

          return {
            ...oldData,
            results: oldData.results.map((item) =>
              item._id === user._id
                ? { ...item, status: variables.status }
                : item
            ),
          };
        }
      );

      // Update user details cache

      queryClient.setQueryData(
        ["adminUserDetails", user._id],
        (oldUser) =>
          oldUser
            ? { ...oldUser, status: variables.status }
            : oldUser
      );

      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["adminUsers"],
        }),

        queryClient.invalidateQueries({
          queryKey: ["adminUserDetails", user._id],
        }),
      ]);
    },

    onError: (error) => {
      toast.error(
        error.message || "Failed to update user status"
      );
    },
  });

  // =========================
  // Delete User
  // =========================

  const {
    mutate: removeUser,
    isPending: isDeleting,
  } = useMutation({
    mutationFn: unwrapAction(deleteUser),

    onSuccess: async () => {
      toast.success("User deleted successfully");

      queryClient.removeQueries({
        queryKey: ["adminUserDetails", user._id],
        exact: true,
      });

      // Refresh all user list pages.
      // The list component will correct the page if necessary.

      await queryClient.invalidateQueries({
        queryKey: ["adminUsers"],
      });
    },

    onError: (error) => {
      toast.error(
        error.message || "Failed to delete user"
      );
    },
  });

  // =========================
  // Loading States
  // =========================

  const isPending = isUpdating || isDeleting;

  const isPausing =
    isUpdating && variables?.status === "paused";

  const isActivating =
    isUpdating && variables?.status === "active";

  // =========================
  // Actions
  // =========================

  function handlePause() {
    if (isPending) return;

    changeStatus({
      userId: user._id,
      status: "paused",
    });
  }

  function handleActivate() {
    if (isPending) return;

    changeStatus({
      userId: user._id,
      status: "active",
    });
  }

  function handleDelete() {
    if (isPending) return;

    const confirmed = window.confirm(
      `Are you sure you want to delete ${user.fullName || "this user"}?`
    );

    if (!confirmed) return;

    removeUser(user._id);
  }

  // =========================
  // Styles
  // =========================

  const statusStyles = {
    active: "bg-emerald-50 text-emerald-700",
    paused: "bg-amber-50 text-amber-700",
  };

  const dotStyles = {
    active: "bg-emerald-500",
    paused: "bg-amber-500",
  };

  const actionButtonClasses =
    "inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-50";

  return (
    <div className="grid min-w-0 grid-cols-1 gap-4 rounded-xl border border-slate-200 p-4 transition hover:border-violet-200 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_110px_115px_220px] xl:items-center xl:rounded-none xl:border-0 xl:px-6 xl:py-5 xl:hover:bg-slate-50/70">

      {/* User Information */}

      <div className="flex min-w-0 items-center gap-3">

        <div className="flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-blue-500 to-violet-600 text-sm font-bold text-white">

          {user.profileImage ? (
            <img
              src={user.profileImage}
              alt={user.fullName || "User"}
              className="h-full w-full object-cover"
            />
          ) : (
            user.fullName?.charAt(0).toUpperCase() || "U"
          )}

        </div>

        <div className="min-w-0 flex-1">

          <Link
            href={`/admin/users/${user._id}`}
            aria-disabled={isPending}
            tabIndex={isPending ? -1 : undefined}
            onClick={(e) => {
              if (isPending) e.preventDefault();
            }}
            className={`block truncate text-sm font-bold text-slate-800 transition hover:text-violet-600 ${
              isPending ? "pointer-events-none" : ""
            }`}
          >
            {user.fullName || "Unknown User"}
          </Link>

          {user.email && (
            <p
              title={user.email}
              className="mt-1 truncate text-xs text-slate-400"
            >
              {user.email}
            </p>
          )}

        </div>

      </div>

      {/* Major */}

      <div className="flex min-w-0 items-center justify-between gap-3 xl:block">

        <span className="text-xs text-slate-400 xl:hidden">
          Major
        </span>

        <span className="min-w-0 break-words text-right text-sm font-medium capitalize text-slate-700 xl:block xl:text-left">
          {formatMajor(user.major) || "—"}
        </span>

      </div>

      {/* Status */}

      <div className="flex items-center justify-between gap-3 xl:block">

        <span className="text-xs text-slate-400 xl:hidden">
          Status
        </span>

        <span
          className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${
            statusStyles[status] || "bg-slate-100 text-slate-600"
          }`}
        >
          <span
            className={`size-1.5 rounded-full ${
              dotStyles[status] || "bg-slate-400"
            }`}
          />

          {status || "Unknown"}

        </span>

      </div>

      {/* Joined Date */}

      <div className="flex items-center justify-between gap-3 xl:block">

        <span className="text-xs text-slate-400 xl:hidden">
          Joined Date
        </span>

        <span className="whitespace-nowrap text-xs font-medium text-slate-500">
          {formatDate(user.createdAt)}
        </span>

      </div>

      {/* Actions */}

      <div className="grid grid-cols-2 gap-2 border-t border-slate-100 pt-4 xl:flex xl:flex-nowrap xl:items-center xl:justify-end xl:border-0 xl:pt-0">

        {/* View Details */}

        <Link
          href={`/admin/users/${user._id}`}
          title="View user details"
          aria-label={`View details for ${user.fullName || "user"}`}
          aria-disabled={isPending}
          tabIndex={isPending ? -1 : undefined}
          onClick={(e) => {
            if (isPending) e.preventDefault();
          }}
          className={`${actionButtonClasses} col-span-2 border-violet-200 bg-violet-50 text-violet-700 hover:bg-violet-100 ${
            isPending ? "pointer-events-none opacity-50" : ""
          }`}
        >
          <FiEye size={17} />
          <span className="xl:hidden">View Details</span>
        </Link>

        {/* Pause User */}

        {isActive && (
          <button
            type="button"
            disabled={isPending}
            onClick={handlePause}
            className={`${actionButtonClasses} border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100`}
          >
            {isPausing ? (
              <>
                <FiLoader className="animate-spin" size={15} />
                Pausing...
              </>
            ) : (
              <>
                <FiPauseCircle size={15} />
                Pause
              </>
            )}
          </button>
        )}

        {/* Activate User */}

        {isPaused && (
          <button
            type="button"
            disabled={isPending}
            onClick={handleActivate}
            className={`${actionButtonClasses} border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100`}
          >
            {isActivating ? (
              <>
                <FiLoader className="animate-spin" size={15} />
                Activating...
              </>
            ) : (
              <>
                <FiPlayCircle size={15} />
                Activate
              </>
            )}
          </button>
        )}

        {/* Delete User */}

        <button
          type="button"
          disabled={isPending}
          onClick={handleDelete}
          title="Delete user"
          aria-label={`Delete ${user.fullName || "user"}`}
          className={`${actionButtonClasses} border-red-200 bg-red-50 text-red-600 hover:bg-red-100 ${
            !isActive && !isPaused ? "col-span-2" : ""
          }`}
        >
          {isDeleting ? (
            <FiLoader className="animate-spin" size={16} />
          ) : (
            <FiTrash2 size={16} />
          )}

          <span className="xl:hidden">
            {isDeleting ? "Deleting..." : "Delete"}
          </span>

        </button>

      </div>

    </div>
  );
}


// ======================================
// Format Date

function formatDate(date) {
  if (!date || isNaN(new Date(date).getTime())) {
    return "—";
  }

  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}
