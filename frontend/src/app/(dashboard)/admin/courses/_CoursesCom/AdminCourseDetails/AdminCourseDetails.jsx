
"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";

import {
  FiArrowLeft,
  FiBookOpen,
  FiCalendar,
  FiCode,
  FiLayers,
  FiClock,
  FiUser,
  FiLink,
  FiCopy,
  FiExternalLink,
  FiEdit2,
  FiTrash2,
  FiCheck,
} from "react-icons/fi";

import { useState } from "react";

import CourseStatusBadge from "../CourseStatusBadge/CourseStatusBadge";
import DeleteCourseBtn from "../DeleteCourseBtn/DeleteCourseBtn";
import AdminCourseDetailsSkeleton from "../CoursesSkeleton/CourseDetailsSkeleton";
import StatesHandler from "@/app/_Components/StatesHandler/StatesHandler";

export default function AdminCourseDetails({ id }) {
  const [copiedId, setCopiedId] = useState(null);

  const {
    data: course,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useQuery({
    queryKey: ["courseDetails", id],

    queryFn: async () => {
      const response = await fetch(`/api/admin/courses/${id}`);

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(
          payload.message || "Failed to fetch course details"
        );
      }

      return payload.results;
    },

    enabled: Boolean(id),
  });

  if (isLoading) {
    return <AdminCourseDetailsSkeleton />;
  }

  if (isError || !course) {
    return (
      <StatesHandler
        type="error"
        title="Unable to load course details"
        description={error?.message}
        action={
          <button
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

  // Support both old and new API structures
  const courseLinks =
    course.courseLinks?.length > 0
      ? course.courseLinks
      : course.courseLink
        ? [{ _id: "legacy-link", url: course.courseLink }]
        : [];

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
      icon: FiBookOpen,
    },
    {
      label: "Duration",
      value: course.durationHours
        ? `${course.durationHours} Hours`
        : "Not specified",
      icon: FiClock,
    },
    {
      label: "Provider",
      value: course.provider,
      icon: FiUser,
    },
    {
      label: "Created At",
      value: formatDate(course.createdAt),
      icon: FiCalendar,
    },
  ];

  async function handleCopy(url, linkId) {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(linkId);

      setTimeout(() => {
        setCopiedId(null);
      }, 2000);
    } catch (error) {
      console.error("Failed to copy link:", error);
    }
  }

  return (
    <div className="space-y-6">

      {/* Top Actions */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

        <Link
          href="/admin/courses"
          className="flex w-fit items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-violet-600"
        >
          <FiArrowLeft />
          Back to Courses
        </Link>

        <div className="flex flex-wrap items-center gap-2">

          <Link
            href={`/admin/courses/${id}/edit`}
            className="flex items-center gap-2 rounded-xl border border-violet-200 px-4 py-2.5 text-sm font-medium text-violet-700 transition hover:bg-violet-50"
          >
            <FiEdit2 />
            Edit Course
          </Link>

          <DeleteCourseBtn
            id={id}
            redirectTo="/admin/courses"
            cls="flex items-center gap-2 rounded-xl border border-red-200 px-4 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-50"
          >
            <FiTrash2 />
            Delete
          </DeleteCourseBtn>

        </div>
      </div>

      {/* Course Hero */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#24449B] via-[#4643C5] to-[#7837D5] p-6 text-white md:p-9">

        <div className="absolute -right-16 -top-24 size-64 rounded-full bg-white/10" />

        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center">

          <div className="size-24 shrink-0 overflow-hidden rounded-2xl border border-white/20 bg-white/10">
            {course.imageUrl ? (
              <img
                src={course.imageUrl}
                alt={course.title}
                className="size-full object-cover"
              />
            ) : (
              <div className="flex size-full items-center justify-center">
                <FiBookOpen size={38} />
              </div>
            )}
          </div>

          <div className="min-w-0">

            <h1 className="break-words text-2xl font-bold tracking-tight md:text-3xl">
              {course.title}
            </h1>

            <p className="mt-2 text-sm capitalize text-white/75">
              {course.technology || "Technology not specified"}
              {" · "}
              {course.level || "Level not specified"}
            </p>

            <div className="mt-3">
              <CourseStatusBadge status={course.status} />
            </div>

          </div>
        </div>
      </section>

      {/* Course Information */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

        {infoCards.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="min-w-0 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm"
            >
              <div className="mb-4 flex size-10 items-center justify-center rounded-xl bg-violet-50 text-lg text-violet-600">
                <Icon />
              </div>

              <p className="text-xs font-medium text-slate-400">
                {item.label}
              </p>

              <p className="mt-1 break-words text-sm font-semibold capitalize text-slate-800">
                {item.value || "Not specified"}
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

        <p className="mt-4 whitespace-pre-wrap text-sm leading-7 text-slate-600">
          {course.description || "No description available."}
        </p>

      </section>

      {/* Course Links */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm md:p-7">

        <div className="mb-5 flex items-center justify-between gap-3">

          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Course Resources
            </h2>

            <p className="mt-1 text-xs text-slate-400">
              All learning materials and external resources.
            </p>
          </div>

          <span className="rounded-full bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-700">
            {courseLinks.length} Links
          </span>

        </div>

        {courseLinks.length > 0 ? (

          <div className="space-y-3">

            {courseLinks.map((item, index) => (
              <div
                key={item._id || index}
                className="flex min-w-0 flex-col gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between"
              >

                <div className="flex min-w-0 items-start gap-3">

                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
                    <FiLink size={18} />
                  </div>

                  <div className="min-w-0">

                    <p className="text-xs font-semibold text-slate-500">
                      Resource {index + 1}
                    </p>

                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 block break-all text-sm font-medium text-blue-600 hover:underline"
                    >
                      {item.url}
                    </a>

                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-4">

                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Open resource"
                    className="text-slate-500 transition hover:text-violet-600"
                  >
                    <FiExternalLink size={19} />
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopy(item.url, item._id || index)}
                    title="Copy link"
                    className="flex items-center gap-2 text-sm font-medium text-violet-600 transition hover:text-violet-800"
                  >
                    {copiedId === (item._id || index) ? (
                      <>
                        <FiCheck />
                        Copied
                      </>
                    ) : (
                      <>
                        <FiCopy />
                        Copy
                      </>
                    )}
                  </button>

                </div>

              </div>
            ))}

          </div>

        ) : (

          <p className="py-8 text-center text-sm text-slate-400">
            No course resources available.
          </p>

        )}

      </section>

    </div>
  );
}

function formatDate(date) {
  if (!date || isNaN(new Date(date).getTime())) {
    return "Not specified";
  }

  return new Date(date).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}
