"use client";

import {
  FiBookOpen,
  FiEye,
  FiEdit2,
  FiTrash2,
} from "react-icons/fi";

import CourseStatusBadge from "../CourseStatusBadge/CourseStatusBadge";

export default function CourseRow({
  course,
  onView,
  onEdit,
  onDelete,
}) {
  return (
    <tr className="border-b border-slate-100 last:border-0 transition-colors hover:bg-slate-50/70">

      {/* Course Title */}
      <td className="px-7 py-5">
        <div className="flex min-w-[270px] items-center gap-3">

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <FiBookOpen className="text-lg" />
          </div>

          <span className="text-sm font-semibold text-slate-800">
            {course.title}
          </span>

        </div>
      </td>

      {/* Category */}
      <td className="px-7 py-5">
        <span className="inline-flex whitespace-nowrap rounded-lg bg-purple-50 px-3 py-1.5 text-xs font-semibold text-purple-700">
          {course.category}
        </span>
      </td>

      {/* Status */}
      <td className="px-7 py-5">
        <CourseStatusBadge status={course.status} />
      </td>

      {/* Actions */}
      <td className="px-7 py-5">
        <div className="flex items-center gap-1.5">

          <button
            onClick={onView}
            title="View Details"
            className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium text-blue-600 transition hover:bg-blue-50"
          >
            <FiEye className="text-sm" />
            View
          </button>

          <button
            onClick={onEdit}
            title="Edit Course"
            className="rounded-lg p-2 text-slate-500 transition hover:bg-purple-50 hover:text-purple-600"
          >
            <FiEdit2 className="text-base" />
          </button>

          <button
            onClick={onDelete}
            title="Delete Course"
            className="rounded-lg p-2 text-slate-500 transition hover:bg-red-50 hover:text-red-500"
          >
            <FiTrash2 className="text-base" />
          </button>

        </div>
      </td>

    </tr>
  );
}