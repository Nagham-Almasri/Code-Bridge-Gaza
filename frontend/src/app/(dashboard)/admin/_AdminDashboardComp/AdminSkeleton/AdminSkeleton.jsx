
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export function PendingJobsSkeleton() {
  return (
    <section className="rounded-[26px] border border-slate-200/80 bg-white p-7 shadow-sm">
      <div className="mb-7">
        <Skeleton width={190} height={22} />
        <div className="mt-2">
          <Skeleton width={220} height={14} />
        </div>
      </div>

      <div className="space-y-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="flex flex-col gap-4 rounded-[18px] border border-slate-100 p-3 sm:flex-row sm:items-center"
          >
            <div className="flex flex-1 items-center gap-4">
              <Skeleton circle width={40} height={40} />
              <div className="flex-1">
                <Skeleton width="55%" height={15} />
                <Skeleton width="75%" height={12} />
              </div>
            </div>
            <Skeleton width={85} height={30} borderRadius={20} />
          </div>
        ))}
      </div>
    </section>
  );
}

export function RecentUsersSkeleton() {
  return (
    <section className="rounded-[26px] border border-slate-200/80 bg-white p-7 shadow-sm">
      <div className="mb-7">
        <Skeleton width={130} height={20} />
        <Skeleton width={150} height={13} />
      </div>

      <div className="space-y-6">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="flex items-center gap-3">
            <Skeleton circle width={40} height={40} />
            <div className="flex-1">
              <Skeleton width="65%" height={14} />
              <Skeleton width="45%" height={12} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function RecentCoursesSkeleton() {
  return (
    <section>
      <div className="mb-6">
        <Skeleton width={220} height={22} />
        <Skeleton width={180} height={14} />
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="overflow-hidden rounded-[26px] border border-slate-200 bg-white"
          >
            <Skeleton height={100} borderRadius={0} />
            <div className="space-y-3 p-5">
              <Skeleton width="75%" height={16} />
              <Skeleton width="50%" height={13} />
              <Skeleton width="35%" height={12} />
              <Skeleton width={80} height={15} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
