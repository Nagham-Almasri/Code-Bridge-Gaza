"use client";

import { useMemo, useState } from "react";

import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import Link from "next/link";
import { FiEye } from "react-icons/fi";
import {
  FiSearch,
  FiChevronDown,
  FiPauseCircle,
  FiPlayCircle,
  FiTrash2,
  FiLoader,
  FiUsers,
} from "react-icons/fi";

import { toast } from "react-toastify";

import StatesHandler from "@/app/_Components/StatesHandler/StatesHandler";
import UsersListSkeleton from "../UsersListSkeleton/UsersListSkeleton";

import { updateUserStatus } from "@/app/apis/admin/updateUserStatus.action";
import { deleteUser } from "@/app/apis/admin/deleteUser.action";

export default function UsersList() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [majorFilter, setMajorFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  // get majors
const {
  data: majorsData = [],
  isLoading: majorLoading,
  isError: majorError,
  refetch: refetchMajors,
} = useQuery({
  queryKey: ["majors"],

  queryFn: async () => {
    const response = await fetch("/api/admin/users/majors");

    if (!response.ok) {
      throw new Error("Failed to fetch users majors");
    }

    const payload = await response.json();

    return payload.results || [];
  },
});
  // Get Users
  const {
    data: users = [],
    isLoading,
    isError,
    refetch,
    isFetching,
  } = useQuery({
    queryKey: ["adminRecentUsers"],

    queryFn: async () => {
      const response = await fetch("/api/admin/users");

      if (!response.ok) {
        throw new Error("Failed to fetch users");
      }

      const payload = await response.json();

      return payload.results || [];
    },
  });

 

  // Filter & Sort Users
  const filteredUsers = useMemo(() => {
    let result = [...users];

    // Search
    if (searchTerm.trim()) {
      const search = searchTerm.trim().toLowerCase();

      result = result.filter(
        (user) =>
          user.fullName?.toLowerCase().includes(search) ||
          user.major?.toLowerCase().includes(search) ||
          user.email?.toLowerCase().includes(search)
      );
    }

    // Major Filter
    if (majorFilter !== "all") {
      result = result.filter(
        (user) => user.major === majorFilter
      );
    }

    // Status Filter
    if (statusFilter !== "all") {
      result = result.filter(
        (user) =>
          user.status?.toLowerCase() === statusFilter
      );
    }

    // Sorting
    if (sortBy === "newest") {
      result.sort(
        (a, b) =>
          new Date(b.createdAt) - new Date(a.createdAt)
      );
    }

    if (sortBy === "oldest") {
      result.sort(
        (a, b) =>
          new Date(a.createdAt) - new Date(b.createdAt)
      );
    }

    if (sortBy === "name") {
      result.sort((a, b) =>
        (a.fullName || "").localeCompare(b.fullName || "")
      );
    }

    return result;
  }, [users, searchTerm, majorFilter, statusFilter, sortBy]);

  // Reset Filters
  function resetFilters() {
    setSearchTerm("");
    setMajorFilter("all");
    setStatusFilter("all");
    setSortBy("newest");
  }

  // Shared Filter Styles
  const selectClasses =
    "h-[48px] w-full appearance-none rounded-xl border border-slate-200 bg-white px-4 pr-10 text-sm font-medium text-slate-600 outline-none transition focus:border-violet-400 focus:ring-2 focus:ring-violet-100";

  const selectIconClasses =
    "pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400";

  // Loading State
  if (isLoading) {
    return (
      <StatesHandler
        type="loading"
        skeleton={<UsersListSkeleton />}
      />
    );
  }

  // Error State
  if (isError && !users.length) {
    return (
      <StatesHandler
        type="error"
        title="Unable to load users"
        description="Something went wrong while fetching users."
        action={
          <button
            type="button"
            disabled={isFetching}
            onClick={() => refetch()}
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
{/* Major Filter */}
<div className="min-w-0">

  <div className="relative">

    <select
      aria-label="Filter by major"
      value={majorFilter}
      onChange={(e) => setMajorFilter(e.target.value)}
      disabled={majorLoading || majorError}
      className={`${selectClasses} capitalize disabled:cursor-not-allowed disabled:bg-slate-50 disabled:opacity-60`}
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
          {major}
        </option>
      ))}
    </select>

    {majorLoading ? (
      <FiLoader
        className={`${selectIconClasses} animate-spin`}
      />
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
            <option value="all">Sort: Default</option>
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
            {users.length} Users
          </span>

        </div>
{/* Desktop Table Header */}
<div className="hidden grid-cols-[minmax(0,2fr)_minmax(0,1fr)_110px_115px_220px] items-center gap-4 border-b border-slate-100 bg-slate-50 px-6 py-4 text-xs font-semibold text-slate-500 xl:grid">

  <span>User Name</span>
  <span>Major</span>
  <span>Status</span>
  <span>Joined Date</span>
  <span className="text-right">Actions</span>

</div>

        {/* Users List */}
        {filteredUsers.length > 0 ? (

          <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2 xl:block xl:space-y-0 xl:divide-y xl:divide-slate-100 xl:p-0">

            {filteredUsers.map((user) => (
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

        {/* Results Count */}
        <div className="border-t border-slate-100 bg-slate-50/50 px-4 py-4 sm:px-6">

          <p className="text-xs font-medium text-slate-500 sm:text-sm">
            Showing{" "}
            <span className="font-bold text-slate-800">
              {filteredUsers.length}
            </span>{" "}
            of{" "}
            <span className="font-bold text-slate-800">
              {users.length}
            </span>{" "}
            users
          </p>

        </div>

      </section>
    </div>
  );
}


// User Row Component

function UserRow({ user }) {
  const queryClient = useQueryClient();

  const status = user.status?.toLowerCase();

  const isActive = status === "active";
  const isPaused = status === "paused";

  // Update User Status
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

      // Update Users List Cache
      queryClient.setQueryData(
        ["adminRecentUsers"],
        (oldUsers) =>
          oldUsers?.map((item) =>
            item._id === user._id
              ? { ...item, status: variables.status }
              : item
          )
      );

      // Update User Details Cache
      queryClient.setQueryData(
        ["adminUserDetails", user._id],
        (oldUser) =>
          oldUser
            ? { ...oldUser, status: variables.status }
            : oldUser
      );

      // Refresh Queries
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["adminRecentUsers"],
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

  // Delete User
  const {
    mutate: removeUser,
    isPending: isDeleting,
  } = useMutation({
    mutationFn: deleteUser,

    onSuccess: async () => {
      toast.success("User deleted successfully");

      // Remove User From List Cache
      queryClient.setQueryData(
        ["adminRecentUsers"],
        (oldUsers) =>
          oldUsers?.filter(
            (item) => item._id !== user._id
          )
      );

      // Remove User Details Cache
      queryClient.removeQueries({
        queryKey: ["adminUserDetails", user._id],
        exact: true,
      });

      // Refresh Users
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

  // Loading States
  const isPending = isUpdating || isDeleting;

  const isPausing =
    isUpdating && variables?.status === "paused";

  const isActivating =
    isUpdating && variables?.status === "active";

  // Pause User
  function handlePause() {
    if (isPending) return;

    changeStatus({
      userId: user._id,
      status: "paused",
    });
  }

  // Activate User
  function handleActivate() {
    if (isPending) return;

    changeStatus({
      userId: user._id,
      status: "active",
    });
  }

  // Delete User
  function handleDelete() {
    if (isPending) return;

    removeUser(user._id);
  }

  // Status Styles
  const statusStyles = {
    active: "bg-emerald-50 text-emerald-700",
    paused: "bg-amber-50 text-amber-700",
  };

  const dotStyles = {
    active: "bg-emerald-500",
    paused: "bg-amber-500",
  };

  // Shared Button Styles
  const actionButtonClasses =
    "inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-50";

  return (
    <div className="grid min-w-0 grid-cols-1 gap-4 rounded-xl border border-slate-200 p-4 transition hover:border-violet-200 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_110px_115px_220px] xl:items-center xl:rounded-none xl:border-0 xl:px-6 xl:py-5 xl:hover:bg-slate-50/70">

      {/* User Information */}
      <div className="flex min-w-0 items-center gap-3">

        {/* Profile Image */}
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

        {/* Name & Email */}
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
          {user.major || "—"}
        </span>

      </div>

      {/* Status */}
      <div className="flex items-center justify-between gap-3 xl:block">

        <span className="text-xs text-slate-400 xl:hidden">
          Status
        </span>

        <span
          className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${
            statusStyles[status] ||
            "bg-slate-100 text-slate-600"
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
            isPending
              ? "pointer-events-none opacity-50"
              : ""
          }`}
        >
          <FiEye size={17} />

          <span className="xl:hidden">
            View Details
          </span>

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
                <FiLoader
                  className="animate-spin"
                  size={15}
                />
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
                <FiLoader
                  className="animate-spin"
                  size={15}
                />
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
            !isActive && !isPaused
              ? "col-span-2"
              : ""
          }`}
        >
          {isDeleting ? (
            <FiLoader
              className="animate-spin"
              size={16}
            />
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