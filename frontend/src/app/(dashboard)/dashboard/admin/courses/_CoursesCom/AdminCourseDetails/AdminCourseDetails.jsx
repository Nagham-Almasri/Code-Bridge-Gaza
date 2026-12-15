'use client'
import { useQuery } from '@tanstack/react-query';
import React from 'react'
import Link from "next/link";
import {
  FiArrowLeft,
  FiBookOpen,
  FiCalendar,
  FiCode,
  FiLayers,
  FiAtSign,
  FiLink,
  FiCopy,
  FiExternalLink,
  FiEdit2,
  FiTrash2, 
} from "react-icons/fi";
import CourseStatusBadge from '../CourseStatusBadge/CourseStatusBadge';
import DeleteCourseBtn from '../DeleteCourseBtn/DeleteCourseBtn';
import StatesHandler from '@/app/_Components/StatesHandler/StatesHandler';
import AdminCourseDetailsSkeleton from '../CoursesSkeleton/CourseDetailsSkeleton';


export default function AdminCourseDetails({id}) {
    const {
    data: course,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["courseDetails", id],
    queryFn: async () => {
      const response = await fetch(`/api/admin/courses/${id}`);

      if (!response.ok) {
        throw new Error("Failed to fetch course details");
      }

      const payload = await response.json();
      return payload.results;
    },
    enabled: !!id,
  });


if (isLoading || isError || !course) {
  return (
    <StatesHandler
      type={isLoading ? "loading" : "error"}
      title="Unable to load course details"
      description="Something went wrong while fetching course information. Please try again."
      skeleton={<AdminCourseDetailsSkeleton />}
    />
  );
}

    const infoCards = [
  {
    label: "Category",
    value: course.category,
    icon: FiLayers,
  },
  {
    label: "Technology",
    value: course.technology,
    icon: FiCode,
  },
  {
    label: "Level",
    value: course.level,
    icon: FiAtSign,
  },
  {
    label: "Created At",
    value: new Date(course.createdAt).toLocaleDateString(),
    icon: FiCalendar,
  },
];

const handleCopy = async () => {
  try {
    await navigator.clipboard.writeText(course.courseLink);
  } catch (error) {
    console.error("Failed to copy course link:", error);
  }
};
  return (
     <div className="space-y-6">

      {/* Top Actions */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Link
          href="/dashboard/admin/courses"
          className="flex w-fit items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-violet-600"
        >
          <FiArrowLeft />
          Back to Courses
        </Link>

        <div className="flex items-center gap-2">
          <Link href={`/dashboard/admin/courses/${id}/edit`} className="flex items-center gap-2 rounded-xl border border-violet-200 px-4 py-2.5 text-sm font-medium text-violet-700 transition hover:bg-violet-50">
            <FiEdit2 />
            Edit Course
          </Link>

          <DeleteCourseBtn id={id} cls="flex items-center gap-2 rounded-xl border border-red-200 px-4 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-50">
            <FiTrash2 />
            Delete
          </DeleteCourseBtn>
        </div>
      </div>

      {/* Course Hero */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#24449B] via-[#4643C5] to-[#7837D5] p-6 text-white md:p-9">
        <div className="absolute -right-16 -top-24 h-64 w-64 rounded-full bg-white/10" />
        <div className="absolute -bottom-32 right-1/3 h-64 w-64 rounded-full bg-white/10" />

        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-3xl">
            <FiBookOpen />
          </div>

          <div className="min-w-0">
          

            <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
              {course.title}
            </h1>

            <p className="mt-2 text-sm text-white/75">
              {course.technology} · {course.level}
            </p>
              <div className="mt-3">
              <CourseStatusBadge status={course.status} />
            </div>
          </div>
        </div>
      </section>

      {/* Course Information */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {infoCards.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-lg text-violet-600">
                <Icon />
              </div>

              <p className="text-xs font-medium text-slate-400">
                {item.label}
              </p>

              <p className="mt-1 text-sm font-semibold capitalize text-slate-800">
                {item.value}
              </p>
            </div>
          );
        })}
      </section>

      {/* Description */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm md:p-7">
        <h2 className="text-base font-semibold text-slate-900">
          Course Description
        </h2>

        <p className="mt-4 text-sm leading-7 text-slate-600">
          {course.description || "No description available."}
        </p>
      </section>

      {/* Course Link */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm md:p-7">
        <h2 className="text-base font-semibold text-slate-900">
          Course Link
        </h2>

        {course.courseLink ? (
          <div className="mt-4 flex flex-col gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-3">
              <FiLink className="shrink-0 text-lg text-violet-600" />

              <a
                href={course.courseLink}
                target="_blank"
                rel="noopener noreferrer"
                className="break-all text-sm font-medium text-blue-600 hover:underline"
              >
                {course.courseLink}
              </a>
            </div>

            <div className="flex shrink-0 items-center gap-3">
              <a
                href={course.courseLink}
                target="_blank"
                rel="noopener noreferrer"
                title="Open link"
                className="text-slate-500 hover:text-violet-600"
              >
                <FiExternalLink />
              </a>

              <button
                onClick={handleCopy}
                className="flex items-center gap-2 text-sm font-medium text-violet-600 hover:text-violet-700"
              >
                <FiCopy />
                Copy
              </button>
            </div>
          </div>
        ) : (
          <p className="mt-4 text-sm text-slate-400">
            No course link available.
          </p>
        )}
      </section>

    </div>
  )
}
