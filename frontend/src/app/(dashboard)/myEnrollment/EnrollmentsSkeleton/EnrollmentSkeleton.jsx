
export default function MyEnrollmentSkeleton() {
  return (
    <div className="space-y-8 animate-pulse">
      {/* Back */}
      <div className="h-5 w-36 rounded bg-slate-200" />

      {/* Hero */}
      <section className="rounded-[28px] border border-slate-100 bg-white p-8 md:p-10">
        <div className="grid gap-8 md:grid-cols-[1.3fr_0.7fr]">
          <div className="space-y-5">
            <div className="h-8 w-24 rounded-full bg-slate-200" />
            <div className="h-10 w-3/4 rounded-lg bg-slate-200" />
            <div className="h-4 w-full max-w-xl rounded bg-slate-200" />
            <div className="h-4 w-2/3 rounded bg-slate-200" />

            <div className="flex gap-3 pt-3">
              <div className="h-11 w-28 rounded-xl bg-slate-200" />
              <div className="h-11 w-28 rounded-xl bg-slate-200" />
            </div>
          </div>

          <div className="hidden items-center justify-center md:flex">
            <div className="size-30 rounded-[40px] bg-slate-200" />
          </div>
        </div>
      </section>

      {/* Progress */}
      <section className="rounded-[24px] border border-slate-200 bg-white p-6 md:p-8">
        <div className="flex flex-col items-center gap-6 md:flex-row">
          <div className="size-32 shrink-0 rounded-full bg-slate-200" />

          <div className="w-full flex-1 space-y-4">
            <div className="h-6 w-40 rounded bg-slate-200" />
            <div className="h-4 w-48 rounded bg-slate-200" />
            <div className="h-3 w-full rounded-full bg-slate-200" />
            <div className="h-3 w-56 rounded bg-slate-200" />
          </div>

          <div className="flex gap-3">
            <div className="h-12 w-36 rounded-xl bg-slate-200" />
            <div className="h-12 w-28 rounded-xl bg-slate-200" />
          </div>
        </div>
      </section>

      {/* Curriculum */}
      <section className="space-y-5">
        <div className="flex justify-between">
          <div className="space-y-3">
            <div className="h-6 w-48 rounded bg-slate-200" />
            <div className="h-4 w-64 rounded bg-slate-200" />
          </div>
          <div className="h-8 w-28 rounded-full bg-slate-200" />
        </div>

        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4"
          >
            <div className="flex items-center gap-4">
              <div className="size-11 rounded-xl bg-slate-200" />
              <div className="space-y-2">
                <div className="h-4 w-28 rounded bg-slate-200" />
                <div className="h-3 w-40 rounded bg-slate-200" />
              </div>
            </div>

            <div className="flex gap-3">
              <div className="size-9 rounded-full bg-slate-200" />
              <div className="h-9 w-24 rounded-xl bg-slate-200" />
            </div>
          </div>
        ))}
      </section>

      {/* Motivation */}
      <section className="flex items-center gap-5 rounded-[24px] bg-slate-100 p-6">
        <div className="size-14 rounded-2xl bg-slate-200" />
        <div className="space-y-2">
          <div className="h-5 w-28 rounded bg-slate-200" />
          <div className="h-4 w-64 rounded bg-slate-200" />
        </div>
      </section>
    </div>
  );
}
