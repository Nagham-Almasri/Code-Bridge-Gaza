
"use client";

import Skeleton from "react-loading-skeleton";

export default function StatesHandler({
  type = "empty",
  title,
  description,
  icon: Icon,
  action,
  skeleton,
}) {
  if (type === "loading") {
    return skeleton || (
      <div className="space-y-3 py-6">
        <Skeleton height={20} width="60%" />
        <Skeleton height={14} width="90%" />
        <Skeleton height={14} width="75%" />
      </div>
    );
  }

  if (type === "error") {
    return (
      <div className="flex flex-col items-center justify-center px-4 py-8 text-center">
        <h3 className="text-sm font-bold text-red-600">
          {title || "Something went wrong"}
        </h3>

        {description && (
          <p className="mt-2 text-xs text-slate-500">
            {description}
          </p>
        )}

        {action && <div className="mt-4">{action}</div>}
      </div>
    );
  }

  if (type === "empty") {
    return (
      <div className="flex min-h-[190px] flex-col items-center justify-center px-4 py-8 text-center">
        {Icon && (
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-50 text-violet-600">
            <Icon className="text-2xl" />
          </div>
        )}

        <h3 className="mt-4 text-sm font-bold text-slate-800">
          {title || "No data found"}
        </h3>

        {description && (
          <p className="mt-2 max-w-[280px] text-xs leading-5 text-slate-500">
            {description}
          </p>
        )}

        {action && <div className="mt-4">{action}</div>}
      </div>
    );
  }

  return null;
}
