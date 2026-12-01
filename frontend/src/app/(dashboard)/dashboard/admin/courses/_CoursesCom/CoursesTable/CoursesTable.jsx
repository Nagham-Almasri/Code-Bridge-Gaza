
"use client";

import CourseRow from "../CourseRow/CourseRow";
import { FiBookOpen } from "react-icons/fi";

export default function CoursesTable({
  courses,
  onView,
  onEdit,
  onDelete,
}) {
  return (
    <div className="overflow-hidden rounded-[26px] border border-slate-200 bg-white shadow-lg shadow-slate-200/60">

      <div className="overflow-x-auto">
        <table className="w-full min-w-[850px] border-collapse text-left">

          <thead>
            <tr className="bg-gradient-to-r from-blue-50 to-purple-50 text-slate-800">
              <th className="px-7 py-6 font-extrabold">
                Course Title
              </th>

              <th className="px-7 py-6 font-extrabold">
                Category
              </th>

              <th className="px-7 py-6 font-extrabold">
                Status
              </th>

              <th className="px-7 py-6 font-extrabold">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {courses.length > 0 ? (
              courses.map((course) => (
                <CourseRow
                  key={course.id}
                  course={course}
                  onView={() => onView(course)}
                  onEdit={() => onEdit(course)}
                  onDelete={() => onDelete(course.id)}
                />
              ))
            ) : (
              <tr>
                <td colSpan="4" className="px-6 py-20 text-center">

                  <FiBookOpen className="mx-auto mb-4 text-5xl text-slate-300" />

                  <p className="text-lg font-bold text-slate-700">
                    No courses found
                  </p>

                  <p className="mt-2 text-sm text-slate-400">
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
