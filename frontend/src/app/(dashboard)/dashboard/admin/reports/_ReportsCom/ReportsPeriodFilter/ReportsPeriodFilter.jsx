
"use client";

import { FiCalendar } from "react-icons/fi";

const periods = ["Daily", "Weekly", "Monthly", "Yearly"];

export default function ReportsPeriodFilter({
  selectedPeriod,
  onPeriodChange,
}) {
  return (
    <div className="mb-8 flex flex-wrap items-center gap-3">
      <div className="flex items-center gap-3 text-slate-600">
        <FiCalendar className="text-xl" />

        <span className="text-base font-semibold">
          Filter by Period:
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {periods.map((period) => {
          const isActive = selectedPeriod === period;

          return (
            <button
              key={period}
              type="button"
              onClick={() => onPeriodChange(period)}
              aria-pressed={isActive}
              className={`rounded-full border px-6 py-3 text-base font-semibold transition-all duration-200 ${
                isActive
                  ? "border-transparent bg-gradient-to-r from-blue-500 to-violet-600 text-white shadow-lg shadow-violet-200"
                  : "border-slate-200 bg-white text-slate-700 hover:border-violet-300 hover:bg-violet-50"
              }`}
            >
              {period}
            </button>
          );
        })}
      </div>
    </div>
  );
}
