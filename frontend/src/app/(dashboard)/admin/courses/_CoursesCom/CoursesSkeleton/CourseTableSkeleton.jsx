"use client";

import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export default function CoursesTableSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
      {/* Filters */}
      <div className="grid grid-cols-1 gap-3 border-b border-slate-100 p-5 md:grid-cols-2 xl:grid-cols-[1.5fr_0.8fr_1fr_0.9fr]">
        {Array.from({ length: 4 }).map((_, index) => (
          <Skeleton key={index} height={40} borderRadius={8} />
        ))}
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-slate-50/80">
              {["Course Title", "Category", "Status", "Actions"].map(
                (item) => (
                  <th key={item} className="px-7 py-4 text-left">
                    <Skeleton width={80} height={14} />
                  </th>
                )
              )}
            </tr>
          </thead>

          <tbody>
            {Array.from({ length: 5 }).map((_, index) => (
              <tr key={index} className="border-b border-slate-100">
                <td className="px-7 py-5">
                  <div className="flex items-center gap-3">
                    <Skeleton width={40} height={40} borderRadius={12} />
                    <Skeleton width={150} height={15} />
                  </div>
                </td>

                <td className="px-7 py-5">
                  <Skeleton width={100} height={25} borderRadius={8} />
                </td>

                <td className="px-7 py-5">
                  <Skeleton width={70} height={25} borderRadius={8} />
                </td>

                <td className="px-7 py-5">
                  <div className="flex gap-2">
                    <Skeleton width={35} height={35} borderRadius={8} />
                    <Skeleton width={35} height={35} borderRadius={8} />
                    <Skeleton width={35} height={35} borderRadius={8} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}