
"use client";

import {
  FiEye,
  FiSlash,
  FiCheckCircle,
  FiTrash2,
} from "react-icons/fi";

export default function UsersTable({
  users,
  onView,
  onToggleStatus,
  onDelete,
}) {
  return (
    <div className="overflow-hidden rounded-[26px] border border-slate-200/80 bg-white shadow-[0_10px_35px_rgba(30,50,100,0.07)]">

      <div className="overflow-x-auto">

        <table className="w-full min-w-[850px] border-collapse text-left">

          {/* Table Header */}
          <thead>
            <tr className="bg-gradient-to-r from-slate-50 to-blue-50/70">
              <th className="px-8 py-6 text-base font-extrabold text-slate-900">
                User Name
              </th>

              <th className="px-8 py-6 text-base font-extrabold text-slate-900">
                Major / Job Title
              </th>

              <th className="px-8 py-6 text-base font-extrabold text-slate-900">
                Status
              </th>

              <th className="px-8 py-6 text-base font-extrabold text-slate-900">
                Actions
              </th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody>
            {users.length > 0 ? (
              users.map((user) => (
                <tr
                  key={user.id}
                  className="border-t border-slate-100 transition hover:bg-slate-50/70"
                >

                  {/* Name */}
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-4">

                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-violet-600 text-lg font-bold text-white shadow-md shadow-violet-100">
                        {user.initial}
                      </div>

                      <span className="whitespace-nowrap text-lg font-bold text-slate-900">
                        {user.name}
                      </span>

                    </div>
                  </td>

                  {/* Major */}
                  <td className="px-8 py-5">
                    <span className="whitespace-nowrap text-base font-medium text-slate-700">
                      {user.major}
                    </span>
                  </td>

                  {/* Status */}
                  <td className="px-8 py-5">
                    <span
                      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold ${
                        user.status === "Active"
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-orange-100 text-orange-700"
                      }`}
                    >
                      <span
                        className={`h-2 w-2 rounded-full ${
                          user.status === "Active"
                            ? "bg-emerald-500"
                            : "bg-orange-500"
                        }`}
                      />

                      {user.status}
                    </span>
                  </td>

                  {/* Actions */}
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-4">

                      <button
                        type="button"
                        onClick={() => onView(user)}
                        className="flex items-center gap-2 whitespace-nowrap rounded-full bg-blue-50 px-4 py-2 text-sm font-bold text-blue-600 transition hover:bg-blue-100"
                      >
                        <FiEye className="text-lg" />
                        View Details
                      </button>

                      <button
                        type="button"
                        title={
                          user.status === "Active"
                            ? "Suspend User"
                            : "Activate User"
                        }
                        onClick={() => onToggleStatus(user.id)}
                        className={`text-xl transition hover:scale-110 ${
                          user.status === "Active"
                            ? "text-orange-600 hover:text-orange-700"
                            : "text-emerald-600 hover:text-emerald-700"
                        }`}
                      >
                        {user.status === "Active" ? (
                          <FiSlash />
                        ) : (
                          <FiCheckCircle />
                        )}
                      </button>

                      <button
                        type="button"
                        title="Delete User"
                        onClick={() => onDelete(user.id)}
                        className="text-xl text-red-500 transition hover:scale-110 hover:text-red-700"
                      >
                        <FiTrash2 />
                      </button>

                    </div>
                  </td>

                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} className="px-6 py-16 text-center">
                  <p className="text-lg font-bold text-slate-500">
                    No users found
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

      {/* Results Count */}
      <div className="border-t border-slate-100 bg-slate-50/50 px-8 py-4">
        <p className="text-sm font-medium text-slate-500">
          Showing{" "}
          <span className="font-bold text-slate-800">
            {users.length}
          </span>{" "}
          users
        </p>
      </div>

    </div>
  );
}
