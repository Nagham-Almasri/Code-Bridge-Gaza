
"use client";

import { useEffect, useState } from "react";

import {
  FiX,
  FiBookOpen,
  FiClock,
  FiUsers,
  FiPlay,
  FiUser,
  FiCalendar,
  FiCopy,
  FiEdit2,
  FiTrash2,
  FiSave,
  FiLink,
} from "react-icons/fi";

import CourseStatusBadge from "../CourseStatusBadge/CourseStatusBadge";

export default function CourseDetailsModal({
  course,
  onClose,
  onDelete,
  onUpdate,
  startInEditMode = false,
}) {
  const [isEditing, setIsEditing] = useState(startInEditMode);
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState(course);

  useEffect(() => {
    if (course) {
      setFormData({ ...course });
      setIsEditing(startInEditMode);
    }
  }, [course, startInEditMode]);

  if (!course) return null;

  const updateField = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(course.link);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const handleSave = () => {
    onUpdate(formData);
    setIsEditing(false);
  };

  const inputClass =
    "mt-2 h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm outline-none transition focus:border-violet-400 focus:bg-white";

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-3 backdrop-blur-sm md:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[90vh] w-full max-w-[970px] flex-col overflow-hidden rounded-[30px] bg-white shadow-2xl"
      >

        {/* Hero Header */}

        <div className="relative shrink-0 overflow-hidden bg-gradient-to-r from-[#24449B] via-[#4643C5] to-[#7837D5] px-7 py-12 text-white md:px-10">

          <div className="absolute -right-12 -top-24 h-64 w-64 rounded-full bg-white/10" />

          <div className="absolute -bottom-32 right-1/3 h-64 w-64 rounded-full bg-white/10" />

          <button
            onClick={onClose}
            className="absolute right-6 top-6 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/20 text-xl transition hover:bg-white/30"
          >
            <FiX />
          </button>

          <div className="relative z-10 flex items-center gap-5">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-white/20 shadow-lg backdrop-blur-sm">
              <FiBookOpen className="text-4xl" />
            </div>

            <div>
              <h2 className="text-2xl font-extrabold md:text-3xl">
                {isEditing ? "Edit Course" : course.title}
              </h2>

              <div className="mt-3 flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-white/30 bg-white/15 px-4 py-1.5 text-sm font-semibold">
                  {course.category}
                </span>

                <span className="rounded-full bg-white px-4 py-1.5 text-sm font-bold text-emerald-600">
                  {course.status}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Content */}

        <div className="flex-1 overflow-y-auto px-6 py-8 md:px-10">

          {isEditing ? (

            /* Edit Form */

            <div className="space-y-6">

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                <div>
                  <label className="text-sm font-bold text-slate-600">
                    Course Title
                  </label>
                  <input
                    className={inputClass}
                    value={formData.title}
                    onChange={(e) => updateField("title", e.target.value)}
                  />
                </div>

                <div>
                  <label className="text-sm font-bold text-slate-600">
                    Category
                  </label>
                  <select
                    className={inputClass}
                    value={formData.category}
                    onChange={(e) => updateField("category", e.target.value)}
                  >
                    <option>Frontend Development</option>
                    <option>Backend Development</option>
                    <option>Data Science</option>
                    <option>Design</option>
                  </select>
                </div>

                <div>
                  <label className="text-sm font-bold text-slate-600">
                    Status
                  </label>
                  <select
                    className={inputClass}
                    value={formData.status}
                    onChange={(e) => updateField("status", e.target.value)}
                  >
                    <option>Active</option>
                    <option>Draft</option>
                  </select>
                </div>

                <div>
                  <label className="text-sm font-bold text-slate-600">
                    Instructor
                  </label>
                  <input
                    className={inputClass}
                    value={formData.instructor}
                    onChange={(e) => updateField("instructor", e.target.value)}
                  />
                </div>

                <div>
                  <label className="text-sm font-bold text-slate-600">
                    Lessons
                  </label>
                  <input
                    type="number"
                    className={inputClass}
                    value={formData.lessons}
                    onChange={(e) => updateField("lessons", Number(e.target.value))}
                  />
                </div>

                <div>
                  <label className="text-sm font-bold text-slate-600">
                    Duration
                  </label>
                  <input
                    className={inputClass}
                    value={formData.duration}
                    onChange={(e) => updateField("duration", e.target.value)}
                  />
                </div>

                <div>
                  <label className="text-sm font-bold text-slate-600">
                    Enrolled Students
                  </label>
                  <input
                    type="number"
                    className={inputClass}
                    value={formData.enrolled}
                    onChange={(e) => updateField("enrolled", Number(e.target.value))}
                  />
                </div>

                <div>
                  <label className="text-sm font-bold text-slate-600">
                    Published Date
                  </label>
                  <input
                    type="date"
                    className={inputClass}
                    value={formData.publishedDate}
                    onChange={(e) => updateField("publishedDate", e.target.value)}
                  />
                </div>

              </div>

              <div>
                <label className="text-sm font-bold text-slate-600">
                  Course Description
                </label>
                <textarea
                  rows={4}
                  className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm outline-none focus:border-violet-400"
                  value={formData.description}
                  onChange={(e) => updateField("description", e.target.value)}
                />
              </div>

              <div>
                <label className="text-sm font-bold text-slate-600">
                  Course Link
                </label>
                <input
                  className={inputClass}
                  value={formData.link}
                  onChange={(e) => updateField("link", e.target.value)}
                />
              </div>

            </div>

          ) : (

            /* Course Details */

            <div className="space-y-8">

              {/* Statistics */}

              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">

                {[
                  {
                    label: "LESSONS",
                    value: course.lessons,
                    icon: FiBookOpen,
                  },
                  {
                    label: "DURATION",
                    value: course.duration,
                    icon: FiClock,
                  },
                  {
                    label: "ENROLLED",
                    value: course.enrolled,
                    icon: FiUsers,
                  },
                  {
                    label: "STATUS",
                    value: course.status,
                    icon: FiPlay,
                  },
                ].map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.label}
                      className={`rounded-[22px] border border-slate-100 p-5 ${
                        index % 2 === 0 ? "bg-blue-50" : "bg-purple-50"
                      }`}
                    >
                      <div className="mb-3 flex items-center gap-2 text-sm font-bold text-blue-600">
                        <Icon />
                        {item.label}
                      </div>

                      {index === 3 ? (
                        <CourseStatusBadge status={item.value} />
                      ) : (
                        <p className="text-2xl font-extrabold text-slate-900">
                          {item.value}
                        </p>
                      )}
                    </div>
                  );
                })}

              </div>

              {/* Instructor and Date */}

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                <div>
                  <p className="mb-3 text-sm font-bold text-slate-500">
                    INSTRUCTOR
                  </p>

                  <div className="flex items-center gap-4 rounded-[22px] border border-slate-200 bg-blue-50/70 p-5">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-violet-600 text-xl font-bold text-white">
                      {course.instructor?.charAt(0)}
                    </div>

                    <div>
                      <p className="font-bold text-slate-900">
                        {course.instructor}
                      </p>
                      <p className="text-sm text-slate-500">
                        Course Instructor
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <p className="mb-3 text-sm font-bold text-slate-500">
                    PUBLISHED DATE
                  </p>

                  <div className="flex items-center gap-4 rounded-[22px] border border-slate-200 bg-purple-50/70 p-5">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500 text-2xl text-white">
                      <FiCalendar />
                    </div>

                    <div>
                      <p className="font-bold text-slate-900">
                        {course.publishedDate}
                      </p>
                      <p className="text-sm text-slate-500">
                        Live on platform
                      </p>
                    </div>
                  </div>
                </div>

              </div>

              {/* Description */}

              <div>
                <p className="mb-3 text-sm font-bold text-slate-500">
                  COURSE DESCRIPTION
                </p>

                <div className="rounded-[22px] border border-slate-200 bg-gradient-to-r from-blue-50/70 to-purple-50/70 p-5 leading-7 text-slate-700">
                  {course.description}
                </div>
              </div>

              {/* Course Link */}

              <div>
                <p className="mb-3 text-sm font-bold text-slate-500">
                  COURSE LINK
                </p>

                <div className="flex flex-col items-center justify-between gap-4 rounded-[22px] border border-purple-200 bg-purple-50/70 p-5 sm:flex-row">

                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 text-xl text-white">
                      <FiLink />
                    </div>

                    <span className="break-all font-semibold text-blue-600">
                      {course.link}
                    </span>
                  </div>

                  <button
                    onClick={handleCopy}
                    className="shrink-0 rounded-xl border border-purple-200 px-5 py-2 font-bold text-purple-600 transition hover:bg-purple-100"
                  >
                    {copied ? "Copied!" : (
                      <span className="flex items-center gap-2">
                        <FiCopy />
                        Copy
                      </span>
                    )}
                  </button>

                </div>
              </div>

            </div>
          )}

        </div>

        {/* Footer Actions */}

        <div className="flex shrink-0 flex-wrap items-center justify-between gap-4 border-t border-slate-100 bg-white px-6 py-5 md:px-10">

          {isEditing ? (

            <>
              <button
                onClick={() => setIsEditing(false)}
                className="rounded-xl bg-slate-100 px-6 py-3 font-bold text-slate-600 transition hover:bg-slate-200"
              >
                Cancel
              </button>

              <button
                onClick={handleSave}
                className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 px-7 py-3 font-bold text-white shadow-lg shadow-violet-200"
              >
                <FiSave />
                Save Changes
              </button>
            </>

          ) : (

            <>
              <div className="flex flex-wrap gap-3">

                <button
                  onClick={() => setIsEditing(true)}
                  className="flex items-center gap-2 rounded-2xl border border-violet-500 px-6 py-3 font-bold text-violet-700 transition hover:bg-violet-50"
                >
                  <FiEdit2 />
                  Edit Course
                </button>

                <button
                  onClick={() => onDelete(course.id)}
                  className="flex items-center gap-2 rounded-2xl bg-red-100 px-6 py-3 font-bold text-red-600 transition hover:bg-red-200"
                >
                  <FiTrash2 />
                  Delete Course
                </button>

              </div>

              <button
                onClick={onClose}
                className="rounded-2xl bg-slate-100 px-7 py-3 font-bold text-slate-700 transition hover:bg-slate-200"
              >
                Close
              </button>
            </>

          )}

        </div>

      </div>
    </div>
  );
}
