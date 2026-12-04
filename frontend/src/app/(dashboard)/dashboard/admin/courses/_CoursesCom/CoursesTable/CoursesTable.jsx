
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
} from "react-icons/fi";
import CourseStatusBadge from "../CourseStatusBadge/CourseStatusBadge";
import { useRouter } from "next/navigation";
import DeleteCourseBtn from "../DeleteCourseBtn/DeleteCourseBtn";

export default function CoursesTable() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("newest");
  const router = useRouter();
  const {
    data: courses = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["adminCourses"],
    queryFn: async () => {
      const response = await fetch("/api/admin/courses");

      if (!response.ok) {
        throw new Error("Failed to fetch courses");
      }

      const payload = await response.json();
      return payload.results;
    },
  });

  const filteredCourses = useMemo(() => {
    let result = [...courses];

    if (search.trim()) {
      result = result.filter((course) =>
        `${course.title} ${course.category} ${course.technology}`
          .toLowerCase()
          .includes(search.trim().toLowerCase())
      );
    }

    if (status !== "All") {
      result = result.filter((course) => course.status === status);
    }

    if (category !== "All") {
      result = result.filter((course) => course.category === category);
    }

    if (sort === "title") {
      result.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sort === "newest") {
      result.sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      );
    }

    return result;
  }, [courses, search, status, category, sort]);

  const inputStyle =
    "h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm font-normal text-slate-600 outline-none transition focus:border-violet-400 focus:ring-2 focus:ring-violet-100";

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">

      {/* Search & Filters */}
      <div className="grid grid-cols-1 gap-3 border-b border-slate-100 p-5 md:grid-cols-2 xl:grid-cols-[1.5fr_0.8fr_1fr_0.9fr]">

        <div className="relative">
          <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-base text-slate-400" />

          <input
            type="text"
            placeholder="Search courses..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={`${inputStyle} pl-10`}
          />
        </div>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className={inputStyle}
        >
          <option value="All">All Statuses</option>
          <option value="active">Active</option>
          <option value="archived">Archived</option>
        </select>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className={inputStyle}
        >
          <option value="All">All Categories</option>
          <option value="web development">Web Development</option>
          <option value="database">Database</option>
          <option value="artificial intelligence">Artificial Intelligence</option>
          <option value="programming">Programming</option>
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className={inputStyle}
        >
          <option value="newest">Newest</option>
          <option value="title">Name</option>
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
            {isLoading ? (
              <tr>
                <td colSpan={4} className="px-6 py-16 text-center text-sm text-slate-500">
                  Loading courses...
                </td>
              </tr>
            ) : isError ? (
              <tr>
                <td colSpan={4} className="px-6 py-16 text-center text-sm text-red-500">
                  Failed to load courses. Please try again.
                </td>
              </tr>
            ) : filteredCourses.length > 0 ? (
              filteredCourses.map((course) => (
                <tr
                  key={course._id}
                  className="border-b border-slate-100 transition hover:bg-slate-50/70"
                >
                  {/* Mobile: clickable course name */}
                  <td className="px-4 py-4 md:hidden hover:bg-slate-100">
                    <Link
                     href={`/dashboard/admin/courses/${course._id}`}
                      className="flex items-center justify-between gap-3 text-sm font-semibold text-slate-800 "
                    >
                      <span>{course.title}</span>
                      <FiChevronRight className="shrink-0 text-slate-400" />
                    </Link>
                  </td>

                  {/* Desktop: course title */}
                  <td className="hidden px-7 py-4 md:table-cell">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                        <FiBookOpen />
                      </div>
                      <span className="text-sm font-semibold text-slate-800">
                        {course.title}
                      </span>
                    </div>
                  </td>

                  <td className="hidden text-purple-700 px-7 py-4 md:table-cell">
                    <span className="text-sm  capitalize">
                      {course.category}
                    </span>
                  </td>

                  <td className="hidden px-7 py-4 md:table-cell">
                    <CourseStatusBadge status={course.status} />
                  </td>

                  <td className="hidden px-7 py-4 md:table-cell">
                    <div className="flex items-center gap-2">
                      <Link
                       href={`/dashboard/admin/courses/${course._id}`}
                        className="rounded-lg p-2 text-slate-500 transition hover:bg-blue-50 hover:text-blue-600"
                        title="View details"
                      >
                        <FiEye />
                      </Link>

                      <button
                        onClick={() => onEdit?.(course)}
                        className="rounded-lg p-2 text-slate-500 transition hover:bg-violet-50 hover:text-violet-600"
                        title="Edit course"
                      >
                        <FiEdit2 />
                      </button>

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
    </div>
  );
}
