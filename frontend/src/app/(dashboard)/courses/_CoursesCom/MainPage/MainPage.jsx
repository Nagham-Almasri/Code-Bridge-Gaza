
"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

import {
  FiBookOpen,
  FiCode,
  FiLayers,
  FiArrowRight,
  FiSearch,
} from "react-icons/fi";

import { MdOutlinePalette } from "react-icons/md";
import { PulseLoader } from "react-spinners";

import CourseCard from "@/app/_Components/CourseCard/CourseCard";

export default function MainPage() {
  const [category, setCategory] = useState("");
  const [level, setLevel] = useState("");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");

  // Get recommended courses
  const {
    data: recommendCourse,
    isPending: coursesPending,
    isError: recommendError,
  } = useQuery({
    queryKey: ["recommend courses"],
    queryFn: async () => {
      const response = await fetch("/api/recommendedCourses");
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch recommended courses");
      }

      return data;
    },
  });

  // Get categories
  const { data: courseCateg } = useQuery({
    queryKey: ["courses categories"],
    queryFn: async () => {
      const response = await fetch("/api/courseCategories");
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch categories");
      }

      return data;
    },
  });

  // Check if user is filtering
  const isFiltering = Boolean(
    category || level || search.trim() || status
  );

  // Get filtered courses
  const {
    data: filteredCourses,
    isFetching,
    isError,
    error,
  } = useQuery({
    queryKey: ["courses", category, level, search, status],
    enabled: isFiltering,

    queryFn: async () => {
      const params = new URLSearchParams();

      if (search.trim()) {
        params.append("search", search.trim());
      }

      if (category) {
        params.append("category", category);
      }

      if (level) {
        params.append("level", level);
      }

      if (status) {
        params.append("status", status);
      }

      const response = await fetch(
        `/api/filterCourses?${params.toString()}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch courses");
      }

      return data;
    },
  });




  // Loading
  if (coursesPending) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <PulseLoader color="#6732B6" />
      </div>
    );
  }

  // Error
  if (recommendError) {
    return (
      <p className="py-10 text-center text-red-500">
        Failed to load courses. Please try again.
      </p>
    );
  }

  return (
    <div className="space-y-10">

   
   

  

        {/* Filters */}
        <section className="rounded-[20px] border border-slate-200 bg-white p-5 shadow-sm">

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">

            {/* Search */}
            <div className="relative lg:col-span-6">
              <FiSearch className="absolute left-5 top-5.5 -translate-y-1/2 text-[16px] text-slate-400" />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                type="text"
                placeholder="Search courses..."
                className="h-11 w-full rounded-2xl border border-slate-200 bg-[#FAFBFD] pl-14 pr-5 text-[13px] text-slate-900 outline-none placeholder:text-slate-400 focus:border-violet-300"
              />
            </div>

            {/* Category */}
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="h-11 cursor-pointer rounded-2xl border border-slate-200 bg-white px-5 text-[13px] font-medium text-slate-900 outline-none lg:col-span-2"
            >
              <option value="">All Categories</option>

              {courseCateg?.results?.map((item) => (
                <option key={item} value={item}>
                  {item
                    .split(" ")
                    .map(
                      (word) =>
                        word.charAt(0).toUpperCase() + word.slice(1)
                    )
                    .join(" ")}
                </option>
              ))}
            </select>

            {/* Level */}
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              className="h-11 cursor-pointer rounded-2xl border border-slate-200 bg-white px-5 text-[13px] font-medium text-slate-900 outline-none lg:col-span-2"
            >
              <option value="">All Levels</option>
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>

            {/* Status */}
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="h-11 cursor-pointer rounded-2xl border border-slate-200 bg-white px-5 text-[13px] font-medium text-slate-900 outline-none lg:col-span-2"
            >
              <option value="">All Statuses</option>
              <option value="active">Available</option>
              <option value="enrolled">Enrolled</option>
              <option value="completed">Completed</option>
            </select>

          </div>
        </section>

        {/* Recommended / Filtered Courses */}
        <section id="course-list">

          <div className="mb-7">
            <h2 className="text-[20px] font-extrabold text-slate-950">
              {isFiltering
                ? "Filtered Courses"
                : "Recommended Courses"}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">

            {isFiltering ? (

              isFetching ? (
                <div className="col-span-full flex justify-center py-8">
                  <PulseLoader color="#6732B6" />
                </div>
              ) : isError ? (
                <p className="col-span-full text-center text-red-500">
                  {error.message}
                </p>
              ) : filteredCourses?.results?.length > 0 ? (
                filteredCourses.results.map((course) => (
                  <CourseCard
                    key={course._id}
                    course={course}
                    href={`course/${course?._id}`}
                  />
                ))
              ) : (
                <p className="col-span-full py-8 text-center text-slate-500">
                  No courses found.
                </p>
              )

            ) : recommendCourse?.results?.length > 0 ? (

              recommendCourse.results
                .filter((item) => item.course)
                .map((item) => (
                  <CourseCard
                    key={item.course._id}
                      course={item?.course}
                    href={`course/${item?.course?._id}`}
                  />
                ))

            ) : (
              <p className="col-span-full py-8 text-center text-slate-500">
                No recommended courses available.
              </p>
            )}

          </div>
        </section>

   
    </div>
  );
}
