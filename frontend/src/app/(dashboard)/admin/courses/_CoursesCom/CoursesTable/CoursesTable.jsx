
"use client";

import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";

import {
  FiBookOpen,
  FiSearch,
  FiChevronRight,
  FiEye,
  FiEdit2,
  FiTrash2,
  FiChevronLeft,
  FiChevronsLeft,
  FiChevronsRight,
} from "react-icons/fi";

import CourseStatusBadge from "../CourseStatusBadge/CourseStatusBadge";
import CourseStatusBtn from "../CourseStatusBtn/CourseStatusBtn";
import DeleteCourseBtn from "../DeleteCourseBtn/DeleteCourseBtn";

import StatesHandler from "@/app/_Components/StatesHandler/StatesHandler";
import CoursesTableSkeleton from "../CoursesSkeleton/CourseTableSkeleton";

export default function CoursesTable() {
  // Filters
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("newest");

  // Pagination
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  // Fetch Courses
  const {
    data: courses = [],
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useQuery({
    queryKey: ["adminCourses"],

    queryFn: async () => {
      const response = await fetch("/api/admin/courses");

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(
          payload.message || "Failed to fetch courses"
        );
      }

      return Array.isArray(payload.results)
        ? payload.results
        : payload.results
          ? [payload.results]
          : [];
    },
  });

  // Search, Filter & Sort
  const filteredCourses = useMemo(() => {
    let result = [...courses];

    // Search
    if (search.trim()) {
      const searchValue = search.trim().toLowerCase();

      result = result.filter((course) =>
        [
          course.title,
          course.category,
          course.technology,
          course.provider,
          course.description,
        ]
          .filter(Boolean)
          .some((value) =>
            value.toLowerCase().includes(searchValue)
          )
      );
    }

    // Status
    if (status) {
      result = result.filter(
        (course) =>
          course.status?.toLowerCase() === status.toLowerCase()
      );
    }

    // Category
    if (category) {
      result = result.filter(
        (course) =>
          course.category?.toLowerCase() === category.toLowerCase()
      );
    }

    // Sorting
    if (sort === "newest") {
      result.sort(
        (a, b) =>
          new Date(b.createdAt || 0) -
          new Date(a.createdAt || 0)
      );
    } else if (sort === "oldest") {
      result.sort(
        (a, b) =>
          new Date(a.createdAt || 0) -
          new Date(b.createdAt || 0)
      );
    } else if (sort === "title") {
      result.sort((a, b) =>
        (a.title || "").localeCompare(b.title || "")
      );
    }

    return result;
  }, [courses, search, status, category, sort]);

  // Local Pagination
  const totalCourses = filteredCourses.length;

  const totalPages = Math.max(
    Math.ceil(totalCourses / limit),
    1
  );

  // Keep current page valid after filtering
  const currentPage = Math.min(page, totalPages);

  const startIndex = (currentPage - 1) * limit;

  const paginatedCourses = filteredCourses.slice(
    startIndex,
    startIndex + limit
  );

  const firstItem =
    totalCourses === 0 ? 0 : startIndex + 1;

  const lastItem = Math.min(
    startIndex + limit,
    totalCourses
  );

  // Styles
  const inputStyle =
    "h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-600 outline-none transition focus:border-violet-400 focus:ring-2 focus:ring-violet-100";

  // Reset page when filters change
  function resetPage() {
    setPage(1);
  }

  function handleSearch(value) {
    setSearch(value);
    resetPage();
  }

  function handleStatus(value) {
    setStatus(value);
    resetPage();
  }

  function handleCategory(value) {
    setCategory(value);
    resetPage();
  }

  function handleSort(value) {
    setSort(value);
    resetPage();
  }

  function handleLimit(value) {
    setLimit(Number(value));
    resetPage();
  }

  function goToPage(nextPage) {
    if (nextPage < 1 || nextPage > totalPages) return;

    setPage(nextPage);
  }

  // Loading
  if (isLoading) {
    return (
      <StatesHandler
        type="loading"
        skeleton={<CoursesTableSkeleton />}
      />
    );
  }

  // Error
  if (isError) {
    return (
      <StatesHandler
        type="error"
        title="Unable to load courses"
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
    <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">

      {/* Search & Filters */}
      <div className="grid grid-cols-1 gap-3 border-b border-slate-100 p-5 md:grid-cols-2 xl:grid-cols-[1.5fr_0.8fr_1fr_0.9fr]">

        {/* Search */}
        <div className="relative">
          <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />

          <input
            type="text"
            placeholder="Search courses..."
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            className={`${inputStyle} pl-10`}
          />
        </div>

        {/* Status */}
        <select
          value={status}
          onChange={(e) => handleStatus(e.target.value)}
          className={inputStyle}
        >
          <option value="">All Statuses</option>
          <option value="active">Active</option>
          <option value="archived">Archived</option>
        </select>

        {/* Category */}
        <select
          value={category}
          onChange={(e) => handleCategory(e.target.value)}
          className={inputStyle}
        >
          <option value="">All Categories</option>
          <option value="web development">
            Web Development
          </option>
          <option value="database">Database</option>
          <option value="artificial intelligence">
            Artificial Intelligence
          </option>
          <option value="programming">Programming</option>
        </select>

        {/* Sorting */}
        <select
          value={sort}
          onChange={(e) => handleSort(e.target.value)}
          className={inputStyle}
        >
          <option value="newest">Newest</option>
          <option value="oldest">Oldest</option>
          <option value="title">Name (A-Z)</option>
        </select>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">

        <table className="w-full border-collapse text-left">

          <thead>
            <tr className="bg-slate-50/80 text-xs text-slate-500">

              <th className="px-4 py-4 font-semibold md:px-7">
                Course Title
              </th>

              <th className="hidden px-7 py-4 font-semibold md:table-cell">
                Category
              </th>

              <th className="hidden px-7 py-4 font-semibold md:table-cell">
                Status
              </th>

              <th className="hidden px-7 py-4 font-semibold md:table-cell">
                Actions
              </th>

            </tr>
          </thead>

          <tbody>

            {paginatedCourses.length > 0 ? (
              paginatedCourses.map((course) => (

                <tr
                  key={course._id}
                  className="border-b border-slate-100 transition hover:bg-slate-50/70"
                >

                  {/* Mobile */}
                  <td className="px-4 py-4 md:hidden">

                    <div className="flex flex-col gap-3">

                      <Link
                        href={`/admin/courses/${course._id}`}
                        className="flex items-center justify-between gap-3 text-sm font-semibold text-slate-800"
                      >
                        <span className="break-words">
                          {course.title}
                        </span>

                        <FiChevronRight className="shrink-0 text-slate-400" />
                      </Link>

                      <div className="flex flex-wrap items-center justify-between gap-2">

                        <CourseStatusBadge
                          status={course.status}
                        />

                        <CourseStatusBtn
                          id={course._id}
                          status={course.status}
                        />

                      </div>

                      <p className="text-xs capitalize text-slate-400">
                        {course.category || "No category"}
                      </p>

                    </div>

                  </td>

                  {/* Desktop Title */}
                  <td className="hidden px-7 py-4 md:table-cell">

                    <div className="flex items-center gap-3">

                      {course.imageUrl ? (
                        <img
                          src={course.imageUrl}
                          alt={course.title}
                          className="size-10 shrink-0 rounded-xl object-cover"
                        />
                      ) : (
                        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                          <FiBookOpen />
                        </div>
                      )}

                      <div className="min-w-0">
                        <span className="block text-sm font-semibold text-slate-800">
                          {course.title}
                        </span>

                        <span className="mt-1 block text-xs text-slate-400">
                          {course.technology || "No technology specified"}
                        </span>
                      </div>

                    </div>

                  </td>

                  {/* Category */}
                  <td className="hidden px-7 py-4 text-purple-700 md:table-cell">
                    <span className="text-sm capitalize">
                      {course.category || "Not specified"}
                    </span>
                  </td>

                  {/* Status */}
                  <td className="hidden px-7 py-4 md:table-cell">
                    <CourseStatusBadge
                      status={course.status}
                    />
                  </td>

                  {/* Actions */}
                  <td className="hidden px-7 py-4 md:table-cell">

                    <div className="flex items-center gap-2">

                      <Link
                        href={`/admin/courses/${course._id}`}
                        className="rounded-lg p-2 text-slate-500 transition hover:bg-blue-50 hover:text-blue-600"
                        title="View details"
                      >
                        <FiEye />
                      </Link>

                      <Link
                        href={`/admin/courses/${course._id}/edit`}
                        className="rounded-lg p-2 text-slate-500 transition hover:bg-violet-50 hover:text-violet-600"
                        title="Edit course"
                      >
                        <FiEdit2 />
                      </Link>

                      <CourseStatusBtn
                        id={course._id}
                        status={course.status}
                      />

                      <DeleteCourseBtn
                        id={course._id}
                        cls="rounded-lg p-2 text-slate-500 transition hover:bg-red-50 hover:text-red-600"
                      >
                        <FiTrash2 />
                      </DeleteCourseBtn>

                    </div>

                  </td>

                </tr>

              ))
            ) : (

              <tr>
                <td colSpan={4} className="px-6 py-16 text-center">

                  <FiBookOpen className="mx-auto mb-3 text-3xl text-slate-300" />

                  <p className="text-sm font-semibold text-slate-700">
                    No courses found
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    Try changing your search or filters.
                  </p>

                </td>
              </tr>

            )}

          </tbody>

        </table>

      </div>

      {/* Pagination */}
      <div className="flex flex-col gap-4 border-t border-slate-100 px-5 py-5 sm:flex-row sm:items-center sm:justify-between">

        {/* Results & Limit */}
        <div className="flex flex-wrap items-center gap-3">

          <p className="text-xs text-slate-500">

            Showing{" "}

            <span className="font-bold text-slate-800">
              {firstItem}-{lastItem}
            </span>

            {" "}of{" "}

            <span className="font-bold text-slate-800">
              {totalCourses}
            </span>

            {" "}courses

          </p>

          <select
            value={limit}
            onChange={(e) => handleLimit(e.target.value)}
            className="h-9 rounded-lg border border-slate-200 bg-white px-2 text-xs text-slate-600 outline-none focus:border-violet-400"
          >
            <option value={5}>5 / page</option>
            <option value={10}>10 / page</option>
            <option value={20}>20 / page</option>
            <option value={50}>50 / page</option>
          </select>

        </div>

        {/* Page Controls */}
        <div className="flex items-center justify-between gap-2 sm:justify-end">

          <button
            type="button"
            onClick={() => goToPage(1)}
            disabled={currentPage === 1}
            aria-label="First page"
            className="flex size-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-violet-50 hover:text-violet-600 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <FiChevronsLeft />
          </button>

          <button
            type="button"
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage === 1}
            aria-label="Previous page"
            className="flex size-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-violet-50 hover:text-violet-600 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <FiChevronLeft />
          </button>

          <span className="min-w-[100px] text-center text-xs font-semibold text-slate-600">
            Page {currentPage} of {totalPages}
          </span>

          <button
            type="button"
            onClick={() => goToPage(currentPage + 1)}
            disabled={currentPage >= totalPages}
            aria-label="Next page"
            className="flex size-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-violet-50 hover:text-violet-600 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <FiChevronRight />
          </button>

          <button
            type="button"
            onClick={() => goToPage(totalPages)}
            disabled={currentPage >= totalPages}
            aria-label="Last page"
            className="flex size-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-violet-50 hover:text-violet-600 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <FiChevronsRight />
          </button>

        </div>

      </div>

    </div>
  );
}
