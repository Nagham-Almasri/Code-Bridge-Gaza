
export default function ReportStatusBadge({ status }) {
  const styles = {
    Ready: "bg-green-100 text-green-700",
    Processing: "bg-amber-100 text-amber-700",
  };

  const dots = {
    Ready: "bg-green-500",
    Processing: "bg-amber-500",
  };

  return (
    <span
      className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm font-bold ${
        styles[status] || "bg-slate-100 text-slate-600"
      }`}
    >
      <span
        className={`h-2 w-2 rounded-full ${
          dots[status] || "bg-slate-400"
        }`}
      />

      {status}
    </span>
  );
}
