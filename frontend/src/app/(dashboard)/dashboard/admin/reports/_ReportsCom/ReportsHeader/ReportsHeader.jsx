
import {
  FiTrendingUp,
  FiFileText,
  FiFile,
} from "react-icons/fi";

export default function ReportsHeader() {
  return (
    <div className="mb-9 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

      {/* Title */}
      <div className="flex items-center gap-4">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600 text-3xl text-white shadow-lg shadow-violet-200/60">
          <FiTrendingUp />
        </div>

        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-[#30469F] md:text-4xl">
            Reports
          </h1>

          <p className="mt-1 text-base text-slate-600 md:text-lg">
            Platform analytics and downloadable reports
          </p>
        </div>
      </div>

      {/* Export Buttons */}
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          className="inline-flex h-14 items-center justify-center gap-3 rounded-2xl border border-violet-500 bg-white px-6 text-base font-semibold text-violet-700 transition hover:bg-violet-50"
        >
          <FiFileText className="text-xl" />
          Export PDF
        </button>

        <button
          type="button"
          className="inline-flex h-14 items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-blue-500 to-violet-600 px-6 text-base font-semibold text-white shadow-md shadow-violet-200/60 transition hover:shadow-lg"
        >
          <FiFile className="text-xl" />
          Export Excel
        </button>
      </div>

    </div>
  );
}
