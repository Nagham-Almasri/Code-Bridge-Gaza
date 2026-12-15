"use client";

import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  FiSearch,
  FiChevronDown,
} from "react-icons/fi";
import StatesHandler from "@/app/_Components/StatesHandler/StatesHandler";
import UsersListSkeleton from "../UsersListSkeleton/UsersListSkeleton";


export default function UsersList() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [majorFilter, setMajorFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  const {
    data: users = [],
    isLoading,
    isError,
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

  // Get available majors
  const majors = useMemo(() => {
    return [
      ...new Set(
        users
          .map((user) => user.major)
          .filter(Boolean)
      ),
    ].sort();
  }, [users]);

  // Filter and sort users
  const filteredUsers = useMemo(() => {
    let result = [...users];

    // Search
    if (searchTerm.trim()) {
      const search = searchTerm.toLowerCase();

      result = result.filter(
        (user) =>
          user.fullName?.toLowerCase().includes(search) ||
          user.major?.toLowerCase().includes(search)
      );
    }

    // Major filter
    if (majorFilter !== "all") {
      result = result.filter(
        (user) => user.major === majorFilter
      );
    }

    // Status filter
    if (statusFilter !== "all") {
      result = result.filter(
        (user) =>
          user.status?.toLowerCase() === statusFilter.toLowerCase()
      );
    }

    // Sorting
    if (sortBy === "newest") {
      result.sort(
        (a, b) =>
          new Date(b.createdAt) - new Date(a.createdAt)
      );
    } else if (sortBy === "oldest") {
      result.sort(
        (a, b) =>
          new Date(a.createdAt) - new Date(b.createdAt)
      );
    } else if (sortBy === "name") {
      result.sort((a, b) =>
        (a.fullName || "").localeCompare(b.fullName || "")
      );
    }

    return result;
  }, [users, searchTerm, majorFilter, statusFilter, sortBy]);

  const formatDate = (date) => {
    if (!date || isNaN(new Date(date).getTime())) return "—";

    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  if (isLoading || isError) {
    return (
      <StatesHandler
        type={isLoading ? "loading" : "error"}
        title="Unable to load users"
        description="Something went wrong while fetching users. Please try again."
        skeleton={<UsersListSkeleton />}
      />
    );
  }

  return (
    <>
      {/* Search & Filters */}
      <div className="mb-8 grid grid-cols-1 gap-4 lg:grid-cols-[2fr_1fr_1fr_1fr]">

        {/* Search */}
        <div className="relative">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-lg text-slate-300" />

          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by name or major..."
            className="h-[52px] w-full rounded-[16px] border border-slate-200 bg-white pl-12 pr-4 text-sm font-medium text-slate-600 outline-none transition placeholder:text-slate-400 focus:border-violet-400"
          />
        </div>

        {/* Major Filter */}
        <div className="relative">
          <select
            value={majorFilter}
            onChange={(e) => setMajorFilter(e.target.value)}
            className="h-[52px] w-full appearance-none rounded-[16px] border border-slate-200 bg-white px-4 pr-10 text-sm font-medium text-slate-600 outline-none transition focus:border-violet-400"
          >
            <option value="all">All Majors</option>

            {majors.map((major) => (
              <option key={major} value={major}>
                {major}
              </option>
            ))}
          </select>

          <FiChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-base text-slate-400" />
        </div>

        {/* Status Filter */}
        <div className="relative">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="h-[52px] w-full appearance-none rounded-[16px] border border-slate-200 bg-white px-4 pr-10 text-sm font-medium text-slate-600 outline-none transition focus:border-violet-400"
          >
            <option value="all">All Statuses</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>

          <FiChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-base text-slate-400" />
        </div>

        {/* Sorting */}
        <div className="relative">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="h-[52px] w-full appearance-none rounded-[16px] border border-slate-200 bg-white px-4 pr-10 text-sm font-medium text-slate-600 outline-none transition focus:border-violet-400"
          >
            <option value="all">Sort: Default</option>
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="name">Sort: Name</option>
          </select>

          <FiChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-base text-slate-400" />
        </div>
      </div>

      {/* Users Table */}
      <div className="overflow-hidden rounded-[26px] border border-slate-200/80 bg-white shadow-[0_10px_35px_rgba(30,50,100,0.07)]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] border-collapse text-left">
            <thead>
              <tr className="bg-gradient-to-r from-slate-50 to-blue-50/70">
                <th className="px-5 py-3 text-md font-semibold text-slate-500">
                  User Name
                </th>

                <th className="px-5 py-3 text-md font-semibold text-slate-500">
                  Major
                </th>

                <th className="px-5 py-3 text-md font-semibold text-slate-500">
                  Status
                </th>

                <th className="px-5 py-3 text-md font-semibold text-slate-500">
                  Joined Date
                </th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.length > 0 ? (
                filteredUsers.map((user) => (
                  <tr
                    key={user._id}
                    className="border-t border-slate-100 transition hover:bg-slate-50/70"
                  >
                    {/* Name */}
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-4">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-violet-600 text-sm font-bold text-white">
                          {user.fullName?.charAt(0)?.toUpperCase() || "U"}
                        </div>

                        <span className="whitespace-nowrap text-base font-bold text-slate-900">
                          {user.fullName || "Unknown User"}
                        </span>
                      </div>
                    </td>

                    {/* Major */}
                    <td className="px-8 py-5">
                      <span className="whitespace-nowrap text-sm font-medium capitalize text-slate-700">
                        {user.major || "—"}
                      </span>
                    </td>

                    {/* Status */}
                    <td className="px-8 py-5">
                      <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-sm font-bold text-emerald-700">
                        <span className="h-2 w-2 rounded-full bg-emerald-500" />
                        {user.status || "Active"}
                      </span>
                    </td>

                    {/* Joined Date */}
                    <td className="px-8 py-5">
                      <span className="whitespace-nowrap text-sm font-medium text-slate-500">
                        {formatDate(user.createdAt)}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="px-6 py-16 text-center">
                    <p className="text-lg font-bold text-slate-500">
                      No users found
                    </p>

                    <p className="mt-2 text-sm text-slate-400">
                      Try changing your search or filters.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Results Count */}
        <div className="border-t border-slate-100 bg-slate-50/50 px-8 py-4">
          <p className="text-sm font-medium text-slate-500">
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
      </div>
    </>
  );
}