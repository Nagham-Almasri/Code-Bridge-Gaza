
"use client";

import { useState, useDeferredValue } from "react";
import { useQuery } from "@tanstack/react-query";

import {
  FiSearch,
  FiBookOpen,
  FiChevronLeft,
  FiChevronRight,
  FiStar,
  FiGrid,
  FiX,
} from "react-icons/fi";

import CourseSkeleton from "../CourseSkeleton/CourseSkeleton";
import StatesHandler from "@/app/_Components/StatesHandler/StatesHandler";
import CourseCard from "../CourseCard/CourseCard";

const LIMIT = 10;

export default function MainPage() {
  const [category, setCategory] = useState("");
  const [level, setLevel] = useState("");
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("recommended");
  const [page, setPage] = useState(1);

  const deferredSearch = useDeferredValue(search);

  const isRecommended = activeTab === "recommended";

  const isFiltering = Boolean(
    category || level || search.trim()
  );

  // The user's courses (same query as "Your Courses", so it is fetched once),
  // used to show "Continue Learning" instead of "Enroll" on joined courses.
  const { data: enrollmentsData } = useQuery({
    queryKey: ["enrollmentsCourses"],

    queryFn: async () => {
      const response = await fetch("/api/user/userCourses");
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to load your courses");
      }

      return data;
    },
  });

  const enrolledCourseIds = new Set(
    (Array.isArray(enrollmentsData?.results) ? enrollmentsData.results : [])
      .filter((item) => item?.course?._id && item.status !== "dropped")
      .map((item) => item.course._id)
  );

  // Get Categories
  const {
    data: courseCateg,
    isLoading: categoriesLoading,
    isError: categoriesError,
  } = useQuery({
    queryKey: ["courses categories"],

    queryFn: async () => {
      const response = await fetch(
        "/api/user/courseCategories"
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to fetch categories"
        );
      }

      return data;
    },
  });

  // Get Recommended Courses
  const {
    data: recommendCourse,
    isLoading: recommendedLoading,
    isFetching: recommendedFetching,
    isError: recommendedError,
    error: recommendedErrorData,
    refetch: refetchRecommended,
  } = useQuery({
    queryKey: ["recommend courses", page, LIMIT],

    enabled: isRecommended,

    queryFn: async ({ signal }) => {
      const response = await fetch(
        `/api/user/recommendedCourses?page=${page}&limit=${LIMIT}`,
        { signal }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to fetch recommended courses"
        );
      }

      return data;
    },

    placeholderData: (previousData) => previousData,
  });

  // Get All Active Courses & Filtered Courses
  const {
    data: allCourses,
    isLoading: allCoursesLoading,
    isFetching: allCoursesFetching,
    isError: allCoursesError,
    error: allCoursesErrorData,
    refetch: refetchAllCourses,
  } = useQuery({
    queryKey: [
      "courses",
      category,
      level,
      deferredSearch.trim(),
    ],

    enabled: !isRecommended,

    queryFn: async ({ signal }) => {
      const params = new URLSearchParams();

      if (deferredSearch.trim()) {
        params.set("search", deferredSearch.trim());
      }

      if (category) {
        params.set("category", category);
      }

      if (level) {
        params.set("level", level);
      }

      const query = params.toString();

      const response = await fetch(
        `/api/user/filterCourses${query ? `?${query}` : ""}`,
        { signal }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to fetch courses"
        );
      }

      return data;
    },

    placeholderData: (previousData) => previousData,
  });

  // Handle Tabs
  function handleTabChange(tab) {
    setActiveTab(tab);
    setPage(1);
    setSearch("");
    setCategory("");
    setLevel("");
  }

  // Handle Search
  function handleSearchChange(value) {
    setSearch(value);
    setActiveTab("all");
    setPage(1);
  }

  // Handle Category
  function handleCategoryChange(value) {
    setCategory(value);
    setActiveTab("all");
    setPage(1);
  }

  // Handle Level
  function handleLevelChange(value) {
    setLevel(value);
    setActiveTab("all");
    setPage(1);
  }

  // Clear Filters
  function handleClearFilters() {
    setSearch("");
    setCategory("");
    setLevel("");
    setPage(1);
    setActiveTab("all");
  }

  // Categories
  const categories = Array.isArray(courseCateg?.results)
    ? courseCateg.results
    : [];

  // Recommended Courses
  const recommendedCourses = Array.isArray(
    recommendCourse?.results
  )
    ? recommendCourse.results
        .filter((item) => item?.course?._id)
        .map((item) => item.course)
    : [];

  // All Active Courses
  const availableCourses = Array.isArray(allCourses?.results)
    ? allCourses.results
    : [];

  // Current Courses
  const courses = isRecommended
    ? recommendedCourses
    : availableCourses;

  // Current Query States
  const isLoading = isRecommended
    ? recommendedLoading
    : allCoursesLoading;

  const isFetching = isRecommended
    ? recommendedFetching
    : allCoursesFetching;

  const isError = isRecommended
    ? recommendedError
    : allCoursesError;

  const error = isRecommended
    ? recommendedErrorData
    : allCoursesErrorData;

  const refetch = isRecommended
    ? refetchRecommended
    : refetchAllCourses;

  // Recommended Pagination
  const pagination = recommendCourse?.pagination;

  const currentPage = pagination?.page ?? page;
  const totalPages = pagination?.pages ?? 1;

  // Shared Styles
  const selectStyle =
    "h-11 w-full cursor-pointer rounded-2xl border border-slate-200 bg-white px-4 text-[13px] font-medium text-slate-900 outline-none transition focus:border-violet-300 focus:ring-2 focus:ring-violet-100 disabled:cursor-not-allowed disabled:opacity-60";

  return (
    <div className="space-y-7">

      {/* Section Header */}
      <div>
        <h2 className="text-[23px] font-extrabold text-slate-950">
          Explore Courses
        </h2>

        <p className="mt-1 text-[13px] font-medium text-slate-500">
          Discover courses to improve your skills and grow your career.
        </p>
      </div>

      {/* Tabs & Filters */}
      <section className="rounded-[22px] border border-slate-200 bg-white p-4 shadow-sm md:p-5">

        {/* Tabs */}
        <div className="mb-5 flex flex-wrap items-center gap-2 border-b border-slate-100 pb-5">

          {/* Recommended Tab */}
          <button
            type="button"
            aria-pressed={isRecommended}
            onClick={() => handleTabChange("recommended")}
            className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-bold transition sm:text-sm ${
              isRecommended
                ? "bg-gradient-to-r from-[#294CA5] to-[#6732B6] text-white shadow-sm"
                : "bg-slate-50 text-slate-500 hover:bg-violet-50 hover:text-violet-600"
            }`}
          >
            <FiStar size={16} />
            Recommended
          </button>

          {/* All Courses Tab */}
          <button
            type="button"
            aria-pressed={!isRecommended}
            onClick={() => handleTabChange("all")}
            className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-bold transition sm:text-sm ${
              !isRecommended
                ? "bg-gradient-to-r from-[#294CA5] to-[#6732B6] text-white shadow-sm"
                : "bg-slate-50 text-slate-500 hover:bg-violet-50 hover:text-violet-600"
            }`}
          >
            <FiGrid size={16} />
            All Courses
          </button>

        </div>

        {/* Search & Filters */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">

          {/* Search */}
          <div className="relative sm:col-span-2 lg:col-span-6">

            <FiSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-lg text-slate-400" />

            <input
              type="text"
              value={search}
              onChange={(e) =>
                handleSearchChange(e.target.value)
              }
              placeholder="Search courses..."
              aria-label="Search courses"
              className="h-11 w-full rounded-2xl border border-slate-200 bg-[#FAFBFD] pl-12 pr-5 text-[13px] text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-violet-300 focus:ring-2 focus:ring-violet-100"
            />

          </div>

          {/* Category Filter */}
          <div className="lg:col-span-3">

            <select
              value={category}
              aria-label="Course category"
              disabled={categoriesLoading || categoriesError}
              onChange={(e) =>
                handleCategoryChange(e.target.value)
              }
              className={selectStyle}
            >
              <option value="">
                {categoriesLoading
                  ? "Loading categories..."
                  : categoriesError
                    ? "Categories unavailable"
                    : "All Categories"}
              </option>

              {categories.map((item) => (
                <option key={item} value={item}>
                  {formatLabel(item)}
                </option>
              ))}

            </select>

          </div>

          {/* Level Filter */}
          <div className="lg:col-span-3">

            <select
              value={level}
              aria-label="Course level"
              onChange={(e) =>
                handleLevelChange(e.target.value)
              }
              className={selectStyle}
            >
              <option value="">All Levels</option>
              <option value="beginner">Beginner</option>
              <option value="intermediate">
                Intermediate
              </option>
              <option value="advanced">Advanced</option>
            </select>

          </div>

        </div>

        {/* Clear Filters */}
        {isFiltering && (
          <div className="mt-4 flex justify-end">

            <button
              type="button"
              onClick={handleClearFilters}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-600 transition hover:text-violet-800"
            >
              <FiX size={15} />
              Clear all filters
            </button>

          </div>
        )}

      </section>

      {/* Courses List */}
      <section id="course-list">

        {/* Results Header */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">

          <div>
            <h2 className="text-xl font-extrabold text-slate-950">
              {isRecommended
                ? "Recommended Courses"
                : isFiltering
                  ? "Search Results"
                  : "All Available Courses"}
            </h2>

            <p className="mt-1 text-[13px] font-medium text-slate-500">
              {isRecommended
                ? "Personalized recommendations based on your skills and profile."
                : isFiltering
                  ? "Courses matching your search and selected filters."
                  : "Explore all available courses and start learning."}
            </p>
          </div>

          {!isLoading && !isError && (
            <span className="rounded-full bg-violet-50 px-3 py-1.5 text-xs font-bold text-violet-700">
              {courses.length} {courses.length === 1 ? "Course" : "Courses"} shown
            </span>
          )}

        </div>

        {/* Background Fetching */}
        {isFetching && !isLoading && (
          <p className="mb-4 text-xs font-medium text-violet-600">
            Updating courses...
          </p>
        )}

        {/* Loading State */}
        {isLoading ? (
          <CourseSkeleton count={3} />

        ) : isError ? (

          /* Error State */
          <StatesHandler
            type="error"
            title={
              isRecommended
                ? "Couldn't load recommended courses"
                : "Couldn't load courses"
            }
            description={
              error?.message || "Something went wrong."
            }
            action={
              <button
                type="button"
                onClick={() => refetch()}
                disabled={isFetching}
                className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-700 disabled:opacity-50"
              >
                Try Again
              </button>
            }
          />

        ) : courses.length > 0 ? (

          /* Course Cards */
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">

            {courses.map((course) => (
              <CourseCard
                key={course._id}
                course={course}
                href={`/course/${course._id}`}
                enrolled={enrolledCourseIds.has(course._id)}
              />
            ))}

          </div>

        ) : (

          /* Empty State */
          <StatesHandler
            type="empty"
            icon={FiBookOpen}
            title={
              isRecommended
                ? "No recommended courses"
                : "No courses found"
            }
            description={
              isRecommended
                ? "Explore available courses and find something new to learn."
                : isFiltering
                  ? "Try changing your search or filters."
                  : "There are no available courses at the moment."
            }
            action={
              isRecommended ? (
                <button
                  type="button"
                  onClick={() => handleTabChange("all")}
                  className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"
                >
                  Browse All Courses
                </button>
              ) : isFiltering ? (
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="rounded-xl border border-violet-200 px-5 py-3 text-sm font-semibold text-violet-600 hover:bg-violet-50"
                >
                  Clear Filters
                </button>
              ) : null
            }
          />

        )}

        {/* Recommended Pagination */}
        {isRecommended &&
          !isLoading &&
          !isError &&
          totalPages > 1 && (

            <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row">

              <p className="text-sm text-slate-500">
                Page{" "}
                <span className="font-bold text-slate-800">
                  {currentPage}
                </span>{" "}
                of{" "}
                <span className="font-bold text-slate-800">
                  {totalPages}
                </span>
              </p>

              <div className="flex items-center gap-2">

                {/* Previous */}
                <button
                  type="button"
                  disabled={currentPage <= 1 || isFetching}
                  onClick={() =>
                    setPage((prev) => Math.max(1, prev - 1))
                  }
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-600 transition hover:bg-violet-50 hover:text-violet-600 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <FiChevronLeft size={16} />
                  Previous
                </button>

                {/* Current Page */}
                <span className="rounded-xl bg-violet-50 px-4 py-2.5 text-sm font-bold text-violet-700">
                  {currentPage}
                </span>

                {/* Next */}
                <button
                  type="button"
                  disabled={
                    currentPage >= totalPages || isFetching
                  }
                  onClick={() =>
                    setPage((prev) =>
                      Math.min(totalPages, prev + 1)
                    )
                  }
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-600 transition hover:bg-violet-50 hover:text-violet-600 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                  <FiChevronRight size={16} />
                </button>

              </div>

            </div>
          )}

      </section>
    </div>
  );
}

// Format Category Label
function formatLabel(value) {
  if (!value || typeof value !== "string") {
    return "";
  }

  return value
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map(
      (word) =>
        word.charAt(0).toUpperCase() + word.slice(1)
    )
    .join(" ");
}
