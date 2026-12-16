import { FiBarChart2 } from "react-icons/fi";

export default function ReportsHeader() {
  return (
    <div className="mb-8 flex items-center gap-4">
      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600 text-2xl text-white shadow-md shadow-violet-200/50">
        <FiBarChart2 />
      </div>

      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[#30469F] md:text-3xl">
          Platform Analytics
        </h1>

        <p className="mt-1 text-sm text-slate-500 md:text-base">
          Monitor platform performance and activity
        </p>
      </div>
    </div>
  );
}