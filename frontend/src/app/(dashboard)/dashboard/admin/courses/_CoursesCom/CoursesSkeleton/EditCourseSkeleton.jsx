export function EditCourseSkeleton() {
  return (
    <div className="space-y-8">
      {/* Back link */}
      <div className="h-6 w-64 animate-pulse rounded-lg bg-slate-200" />

      <div className="overflow-hidden rounded-[30px] border border-slate-100 bg-white">
        {/* Header */}
        <div className="space-y-4 bg-slate-200 px-8 py-12">
          <div className="h-16 w-16 animate-pulse rounded-2xl bg-slate-300" />
          <div className="h-9 w-48 animate-pulse rounded-lg bg-slate-300" />
          <div className="h-5 w-72 max-w-full animate-pulse rounded-lg bg-slate-300" />
        </div>

        {/* Form fields */}
        <div className="space-y-9 px-6 py-9 md:px-12 md:py-12">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="grid grid-cols-1 gap-6 md:grid-cols-2"
            >
              {[1, 2].map((field) => (
                <div key={field} className="space-y-3">
                  <div className="h-5 w-32 animate-pulse rounded bg-slate-200" />
                  <div className="h-[58px] animate-pulse rounded-[20px] bg-slate-100" />
                </div>
              ))}
            </div>
          ))}

          {/* Links */}
          <div className="space-y-4 rounded-[24px] bg-slate-100 p-6">
            <div className="h-7 w-40 animate-pulse rounded bg-slate-200" />
            <div className="h-[58px] animate-pulse rounded-[20px] bg-white" />
          </div>

          {/* Image */}
          <div className="h-[58px] animate-pulse rounded-[20px] bg-slate-100" />

          {/* Buttons */}
          <div className="flex justify-end gap-4 border-t border-slate-100 pt-8">
            <div className="h-[58px] w-32 animate-pulse rounded-[20px] bg-slate-100" />
            <div className="h-[58px] w-40 animate-pulse rounded-[20px] bg-slate-200" />
          </div>
        </div>
      </div>
    </div>
  );
}