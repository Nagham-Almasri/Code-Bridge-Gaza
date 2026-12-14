
export default function DashboardState({
  type = "empty",
  icon: Icon,
  title,
  description,
  action,
}) {
  if (type === "loading") {
    return (
      <div className="animate-pulse space-y-4 py-6">
        <div className="mx-auto h-12 w-12 rounded-2xl bg-slate-100" />
        <div className="mx-auto h-4 w-36 rounded bg-slate-100" />
        <div className="mx-auto h-3 w-52 max-w-full rounded bg-slate-100" />
      </div>
    );
  }

  return (
    <div className="flex min-h-[190px] flex-col items-center justify-center px-4 py-8 text-center">
      {Icon && (
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-50 text-violet-600">
          <Icon className="text-2xl" />
        </div>
      )}

      <h3 className="mt-4 text-sm font-bold text-slate-800">
        {title}
      </h3>

      {description && (
        <p className="mt-2 max-w-[280px] text-xs leading-5 text-slate-500">
          {description}
        </p>
      )}

      {action && (
        <div className="mt-4">
          {action}
        </div>
      )}
    </div>
  );
}
