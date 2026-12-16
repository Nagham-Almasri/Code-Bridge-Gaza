
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export default function JobsSkeleton() {
  return (
    <div className="space-y-5">
      {[1, 2, 3].map((item) => (
        <div
          key={item}
          className="rounded-2xl border border-[#E7EAF0] bg-white p-5 shadow-sm sm:p-6"
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <Skeleton
                width={48}
                height={48}
                borderRadius={16}
              />

              <div className="space-y-1.5">
                <Skeleton width={120} height={19} />
                <Skeleton width={90} height={14} />
              </div>
            </div>

            <Skeleton
              width={90}
              height={29}
              borderRadius={20}
            />
          </div>

          {/* Job Information */}
          <div className="mt-6 grid grid-cols-1 gap-5 border-y border-slate-100 py-5 sm:grid-cols-3">
            {[1, 2, 3].map((col) => (
              <div key={col} className="space-y-2">
                <Skeleton width={115} height={12} />
                <Skeleton width={145} height={16} />
              </div>
            ))}
          </div>

          {/* Actions */}
          <div className="mt-5 flex gap-2">
            <Skeleton
              width={112}
              height={38}
              borderRadius={12}
            />
            <Skeleton
              width={135}
              height={38}
              borderRadius={12}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
