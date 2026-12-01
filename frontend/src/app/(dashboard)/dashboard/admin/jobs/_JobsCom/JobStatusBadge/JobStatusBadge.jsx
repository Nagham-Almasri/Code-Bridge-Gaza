
export default function JobStatusBadge({ status }) {
  const normalizedStatus = status?.toLowerCase();

  const styles = {
    approved: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    pending: "bg-amber-50 text-amber-700 ring-amber-200",
    rejected: "bg-red-50 text-red-600 ring-red-200",
  };

  const dots = {
    approved: "bg-emerald-500",
    pending: "bg-amber-500",
    rejected: "bg-red-500",
  };

  return (
    <span
      className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ring-1 ${
        styles[normalizedStatus] || "bg-slate-100 text-slate-600 ring-slate-200"
      }`}
    >
      <span
        className={`h-2 w-2 rounded-full ${
          dots[normalizedStatus] || "bg-slate-400"
        }`}
      />

      {status || "Unknown"}
    </span>
  );
}
