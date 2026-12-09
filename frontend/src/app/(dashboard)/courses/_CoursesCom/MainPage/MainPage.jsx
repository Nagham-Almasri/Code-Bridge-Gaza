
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

  // Get user courses
  const {
    data: userData,
    isPending,
    isError: userError,
  } = useQuery({
    queryKey: ["enrollmentsCourses"],
    queryFn: async () => {
      const response = await fetch("/api/userCourses");
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Must login first");
      }

      return data;
    },
  });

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

  // Get enrolled courses only
  const enrolledCourses =
    userData?.results?.filter(
      (item) => item.course && item.status === "enrolled"
    ) || [];

  // Find enrollment by course ID
  const getEnrollment = (courseId) => {
    return enrolledCourses.find(
      (item) => item.course?._id === courseId
    );
  };

  // Decide which page should open
  const getCourseCardProps = (course) => {
    const enrollment = getEnrollment(course?._id);

    if (enrollment) {
      return {
        course: enrollment,
        href: `/myEnrollment/${enrollment._id}`,
      };
    }

    return {
      course,
      href: `/course/${course?._id}`,
    };
  };

  // Loading
  if (isPending || coursesPending) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <PulseLoader color="#6732B6" />
      </div>
    );
  }

  // Error
  if (userError || recommendError) {
    return (
      <p className="py-10 text-center text-red-500">
        Failed to load courses. Please try again.
      </p>
    );
  }

  return (
    <div className="space-y-10">

      {/* Hero Section */}
      <section>

        {/* Page Title */}
        <div className="mb-10">
          <h1 className="text-[28px] font-extrabold tracking-tight text-slate-950">
            Learning Courses
          </h1>

          <p className="mt-1 text-[14px] font-medium text-slate-500">
            Personalized recommendations to boost your skills
          </p>
        </div>

        {/* Hero */}
        <div className="relative overflow-hidden rounded-[23px] bg-gradient-to-r from-[#294CA5] via-[#4545B7] to-[#6732B6] px-8 py-8 text-white">

          {/* Background Decorations */}
          <div className="absolute -right-14 -top-16 h-52 w-52 rounded-full bg-white/10" />

          <div className="absolute right-[24%] top-5 h-20 w-20 rounded-full bg-white/10" />

          <div className="absolute -bottom-20 right-[12%] h-40 w-40 rounded-full bg-white/5" />

          <div className="relative z-10 flex items-center justify-between gap-10">

            {/* Left Content */}
            <div className="max-w-[650px]">

              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/15">
                  <FiBookOpen className="text-[15px]" />
                </div>

                <span className="text-[14px] font-semibold text-white/90">
                  CodeBridge Gaza Learning
                </span>
              </div>

              <h2 className="mt-5 text-[28px] font-extrabold leading-tight">
                Keep Building Your Skills
              </h2>

              <p className="mt-4 max-w-[430px] text-[13px] font-medium leading-6 text-white/90">
                Explore technical courses that can help you strengthen your
                knowledge and prepare for better career opportunities.
              </p>

              <button
                type="button"
                onClick={() => {
                  document
                    .getElementById("course-list")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="mt-7 inline-flex h-11 items-center gap-3 rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 px-6 text-[13px] font-bold text-white shadow-lg transition hover:scale-[1.02]"
              >
                Explore Courses
                <FiArrowRight className="text-[19px]" />
              </button>

            </div>

            {/* Right Icons */}
            <div className="hidden grid-cols-2 gap-4 lg:grid">

              <div className="flex h-[60px] w-[60px] items-center justify-center rounded-[18px] bg-white/15">
                <FiCode className="text-[24px]" />
              </div>

              <div className="flex h-[60px] w-[60px] items-center justify-center rounded-[18px] bg-white/15">
                <FiLayers className="text-[24px]" />
              </div>

              <div className="flex h-[60px] w-[60px] items-center justify-center rounded-[18px] bg-white/15">
                <FiBookOpen className="text-[23px]" />
              </div>

              <div className="flex h-[60px] w-[60px] items-center justify-center rounded-[18px] bg-white/15">
                <MdOutlinePalette className="text-[24px]" />
              </div>

            </div>
          </div>
        </div>
      </section>

      <div className="space-y-10">

        {/* Your Courses */}
        <section>
          <div className="mb-7">
            <h2 className="text-[23px] font-extrabold text-slate-950">
              Your Courses
            </h2>

            <p className="mt-1 text-[13px] font-medium text-slate-500">
              Courses you have already added or enrolled in.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">

            {enrolledCourses.length > 0 ? (
              enrolledCourses.map((item) => (
                <CourseCard
                  key={item._id}
                  course={item}
                  href={`/myEnrollment/${item._id}`}
                />
              ))
            ) : (
              <p className="col-span-full py-8 text-center text-slate-500">
                You haven't enrolled in any courses yet.
              </p>
            )}

          </div>
        </section>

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
                    {...getCourseCardProps(course)}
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
                    {...getCourseCardProps(item.course)}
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
    </div>
  );
}
