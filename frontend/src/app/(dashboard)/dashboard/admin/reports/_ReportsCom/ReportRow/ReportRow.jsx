
"use client";

import {
  FiFileText,
  FiDownload,
  FiEye,
} from "react-icons/fi";

import ReportStatusBadge from "../ReportStatusBadge/ReportStatusBadge";

export default function ReportRow({
  report,
  index,
  onView,
}) {
  const isReady = report.status === "Ready";

  return (
    <tr className="border-b border-slate-100 transition-colors hover:bg-violet-50/30">

      {/* Number */}
      <td className="px-6 py-5 text-base font-semibold text-slate-500">
        {index + 1}
      </td>

      {/* Report Name */}
      <td className="px-6 py-5">
        <div className="flex min-w-[280px] items-center gap-4">

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-violet-100 bg-violet-50 text-xl text-violet-600">
            <FiFileText />
          </div>

          <span className="text-base font-bold text-slate-900">
            {report.name}
          </span>

        </div>
      </td>

      {/* Date */}
      <td className="whitespace-nowrap px-6 py-5 text-base font-medium text-slate-600">
        {report.date}
      </td>

      {/* Status */}
      <td className="px-6 py-5">
        <ReportStatusBadge status={report.status} />
      </td>

      {/* Download PDF */}
      <td className="px-6 py-5">
        <button
          type="button"
          disabled={!isReady}
          title={isReady ? "Download PDF" : "Report is processing"}
          className={`inline-flex items-center gap-2 rounded-2xl border px-5 py-3 text-sm font-bold transition ${
            isReady
              ? "border-slate-200 bg-blue-50 text-blue-600 hover:bg-blue-100"
              : "cursor-not-allowed border-slate-100 bg-slate-50 text-blue-300 opacity-60"
          }`}
        >
          <FiDownload className="text-lg" />
          PDF
        </button>
      </td>

      {/* View */}
      <td className="px-6 py-5">
        <button
          type="button"
          disabled={!isReady}
          onClick={() => onView(report)}
          title={isReady ? "View Report" : "Report is processing"}
          className={`inline-flex items-center gap-2 rounded-2xl border px-5 py-3 text-sm font-bold transition ${
            isReady
              ? "border-violet-200 bg-violet-50 text-violet-600 hover:bg-violet-100"
              : "cursor-not-allowed border-slate-100 bg-slate-50 text-violet-300 opacity-60"
          }`}
        >
          <FiEye className="text-lg" />
          View
        </button>
      </td>

    </tr>
  );
}
