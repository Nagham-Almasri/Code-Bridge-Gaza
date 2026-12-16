
export default function CourseStatusBadge({ status }) {
  const isActive = status === "active";

  const styles = {
    active: "bg-emerald-100 text-emerald-700",
    archived: "bg-orange-100 text-orange-700",
  };

  const dotStyles = {
    active: "bg-emerald-500",
    archived: "bg-orange-500",
  };

  const label = {
    active: "Active",
    archived: "Archived",
  };

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ${
        styles[status] || "bg-slate-100 text-slate-600"
      }`}
    >
      <span
        className={`h-2 w-2 rounded-full ${
          dotStyles[status] || "bg-slate-400"
        }`}
      />
      {label[status] || status}
    </span>
  );
}
