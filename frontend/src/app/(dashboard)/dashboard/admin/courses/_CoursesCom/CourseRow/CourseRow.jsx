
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
    <tr className="border-b border-slate-100 transition hover:bg-violet-50/40">

      <td className="px-7 py-5">
        <div className="flex min-w-[270px] items-center gap-4">

          <div className="flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600 text-white shadow-md">
            <FiBookOpen className="text-2xl" />
          </div>

          <span className="font-bold text-slate-900">
            {course.title}
          </span>

        </div>
      </td>

      <td className="px-7 py-5">
        <span className="whitespace-nowrap rounded-full border border-purple-200 bg-purple-50 px-4 py-2 text-sm font-semibold text-purple-700">
          {course.category}
        </span>
      </td>

      <td className="px-7 py-5">
        <CourseStatusBadge status={course.status} />
      </td>

      <td className="px-7 py-5">
        <div className="flex items-center gap-3">

          <button
            onClick={onView}
            className="flex items-center gap-2 whitespace-nowrap rounded-full bg-blue-50 px-4 py-2 text-sm font-bold text-blue-600 transition hover:bg-blue-100"
          >
            <FiEye />
            View Details
          </button>

          <button
            onClick={onEdit}
            title="Edit Course"
            className="rounded-lg p-2 text-purple-600 transition hover:bg-purple-50"
          >
            <FiEdit2 className="text-xl" />
          </button>

          <button
            onClick={onDelete}
            title="Delete Course"
            className="rounded-lg p-2 text-red-500 transition hover:bg-red-50"
          >
            <FiTrash2 className="text-xl" />
          </button>

        </div>
      </td>

    </tr>
  );
}
