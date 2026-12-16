
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export function ApplicationCardSkeleton() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-100 p-4">
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <Skeleton height={44} width={44} borderRadius={12} />

        <div className="min-w-0 flex-1 space-y-2">
          <Skeleton height={14} width="35%" />
          <Skeleton height={11} width="55%" />
          <Skeleton height={10} width="25%" />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Skeleton height={26} width={75} borderRadius={20} />
        <Skeleton height={36} width={36} borderRadius={9} />
      </div>
    </div>
  );
}

export default function JobDetailsSkeleton() {
  return (
    <div className="min-h-full bg-[#F8FAFD] px-4 py-7 sm:px-6 lg:px-8 animate-pulse">
      {/* Header */}
      <div className="mb-7">
        <Skeleton width={130} height={16} className="mb-5" />

        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex-1">
            <div className="mb-3 flex gap-2">
              <Skeleton width={85} height={25} borderRadius={20} />
              <Skeleton width={75} height={25} borderRadius={20} />
            </div>

            <Skeleton width="55%" height={32} />
            <Skeleton width="40%" height={15} className="mt-2" />
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-4">
            <Skeleton width={40} height={40} borderRadius={12} />
            <div>
              <Skeleton width={35} height={20} />
              <Skeleton width={65} height={12} />
            </div>
          </div>
        </div>
      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[1fr_320px]">
        <div className="space-y-6">
          {/* Description */}
          <section className="rounded-2xl border border-[#E7EAF0] bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-5 flex items-center gap-3">
              <Skeleton width={40} height={40} borderRadius={12} />
              <div className="flex-1">
                <Skeleton width={150} height={17} />
                <Skeleton width={110} height={12} className="mt-1" />
              </div>
            </div>

            <div className="space-y-3">
              <Skeleton count={5} height={13} />
              <Skeleton width="65%" height={13} />
            </div>
          </section>

          {/* Skills */}
          <section className="rounded-2xl border border-[#E7EAF0] bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-5 flex items-center gap-3">
              <Skeleton width={40} height={40} borderRadius={12} />
              <div className="flex-1">
                <Skeleton width={120} height={17} />
                <Skeleton width={170} height={12} className="mt-1" />
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <Skeleton key={i} width={75 + i * 8} height={32} borderRadius={8} />
              ))}
            </div>
          </section>

          {/* Applicants */}
          <section className="rounded-2xl border border-[#E7EAF0] bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-6 flex justify-between gap-3">
              <div>
                <Skeleton width={110} height={20} />
                <Skeleton width={200} height={12} className="mt-2" />
              </div>
              <Skeleton width={100} height={28} borderRadius={20} />
            </div>

            <div className="space-y-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <ApplicationCardSkeleton key={i} />
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <aside className="space-y-5">
          <section className="rounded-2xl border border-[#E7EAF0] bg-white p-5 shadow-sm">
            <Skeleton width={120} height={20} className="mb-6" />

            <div className="space-y-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="flex items-center gap-3">
                  <Skeleton width={36} height={36} borderRadius={10} />
                  <div className="flex-1">
                    <Skeleton width="40%" height={11} />
                    <Skeleton width="70%" height={14} className="mt-1" />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-violet-100 bg-white p-5">
            <Skeleton width={120} height={17} />
            <Skeleton count={2} height={12} className="mt-3" />
          </section>
        </aside>
      </div>
    </div>
  );
}
