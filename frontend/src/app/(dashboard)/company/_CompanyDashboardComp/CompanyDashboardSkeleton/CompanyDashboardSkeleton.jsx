
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export default function RecentJobsSkeleton() {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {[1, 2, 3, 4].map((item) => (
        <div
          key={item}
          className="rounded-2xl border border-[#E9ECF3] bg-white p-5 shadow-sm"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Skeleton width={48} height={48} borderRadius={12} />

              <div>
                <Skeleton width={120} height={16} />
                <div className="mt-1">
                  <Skeleton width={90} height={12} />
                </div>
              </div>
            </div>

            <Skeleton width={65} height={25} borderRadius={20} />
          </div>

          {/* Job Details */}
          <div className="mt-7 grid grid-cols-2 gap-x-4 gap-y-5">
            {[1, 2, 3, 4].map((detail) => (
              <div key={detail} className="flex items-center gap-2">
                <Skeleton circle width={16} height={16} />
                <Skeleton width={85} height={13} />
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="mt-6 flex items-center justify-between border-t border-[#F0F1F5] pt-4">
            <div className="flex items-center gap-2">
              <Skeleton width={36} height={36} borderRadius={10} />

              <div>
                <Skeleton width={25} height={13} />
                <Skeleton width={65} height={10} />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Skeleton width={55} height={24} borderRadius={8} />
              <Skeleton width={55} height={15} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
