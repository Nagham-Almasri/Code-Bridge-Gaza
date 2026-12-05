
"use client";

import { useState } from "react";
import {
  FiFileText,
  FiX,
  FiCalendar,
  FiEye,
} from "react-icons/fi";

import ReportRow from "../ReportRow/ReportRow";

export default function ReportsTable({
  reports,
  selectedPeriod,
}) {
  const [selectedReport, setSelectedReport] = useState(null);

  return (
    <>
      <div className="overflow-hidden rounded-3xl border border-slate-200/70 bg-white shadow-lg shadow-slate-200/70">

        {/* Table Header */}
        <div className="flex flex-col gap-4 border-b border-slate-100 px-7 py-7 sm:flex-row sm:items-center sm:justify-between">

          <div className="flex items-center gap-4">

            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600 text-xl text-white">
              <FiFileText />
            </div>

            <h2 className="text-2xl font-bold text-slate-900">
              {selectedPeriod} Reports
            </h2>

          </div>

          <span className="w-fit rounded-full bg-slate-100 px-5 py-2 text-sm font-semibold text-slate-500">
            {reports.length} reports
          </span>

        </div>

        {/* Table */}
        <div className="overflow-x-auto">

          <table className="w-full min-w-[1050px] border-collapse text-left">

            <thead>
              <tr className="bg-gradient-to-r from-blue-50 to-violet-50 text-slate-800">

                <th className="px-6 py-5 text-sm font-extrabold">
                  #
                </th>

                <th className="px-6 py-5 text-sm font-extrabold">
                  Report Name
                </th>

                <th className="px-6 py-5 text-sm font-extrabold">
                  Date
                </th>

                <th className="px-6 py-5 text-sm font-extrabold">
                  Status
                </th>

                <th className="px-6 py-5 text-sm font-extrabold">
                  Download PDF
                </th>

                <th className="px-6 py-5 text-sm font-extrabold">
                  View Report
                </th>

              </tr>
            </thead>

            <tbody>
              {reports.length > 0 ? (
                reports.map((report, index) => (
                  <ReportRow
                    key={report.id}
                    report={report}
                    index={index}
                    onView={setSelectedReport}
                  />
                ))
              ) : (
                <tr>
                  <td
                    colSpan={6}
                    className="px-6 py-20 text-center"
                  >
                    <FiFileText className="mx-auto mb-4 text-5xl text-slate-300" />

                    <p className="text-lg font-bold text-slate-700">
                      No reports available
                    </p>

                    <p className="mt-2 text-sm text-slate-400">
                      No reports found for this period.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>

      </div>

      {/* View Report Modal */}
      {selectedReport && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
          onClick={() => setSelectedReport(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            className="w-full max-w-xl overflow-hidden rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="flex items-center justify-between bg-gradient-to-r from-blue-600 to-violet-600 px-7 py-6 text-white">

              <div className="flex items-center gap-3">
                <FiEye className="text-2xl" />

                <h3 className="text-xl font-bold">
                  Report Details
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedReport(null)}
                className="rounded-full bg-white/15 p-3 transition hover:bg-white/25"
              >
                <FiX className="text-xl" />
              </button>

            </div>

            <div className="space-y-5 p-7">

              <div>
                <p className="mb-2 text-sm font-semibold text-slate-400">
                  Report Name
                </p>

                <h4 className="text-xl font-bold text-slate-900">
                  {selectedReport.name}
                </h4>
              </div>

              <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-5">

                <FiCalendar className="text-xl text-violet-600" />

                <div>
                  <p className="text-xs text-slate-400">
                    Report Date
                  </p>

                  <p className="mt-1 font-semibold text-slate-800">
                    {selectedReport.date}
                  </p>
                </div>

              </div>

              <div className="flex items-center justify-between">
                <span className="font-semibold text-slate-600">
                  Report Status
                </span>

                <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-700">
                  {selectedReport.status}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setSelectedReport(null)}
                className="w-full rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 py-4 font-bold text-white transition hover:shadow-lg"
              >
                Close
              </button>

            </div>
          </div>
        </div>
      )}
    </>
  );
}
