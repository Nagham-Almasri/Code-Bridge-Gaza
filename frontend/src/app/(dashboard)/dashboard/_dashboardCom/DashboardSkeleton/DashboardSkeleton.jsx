
import Skeleton from "react-loading-skeleton";

// Profile Card
export function ProfileCardSkeleton() {
  return (
    <div className="rounded-[28px] bg-gradient-to-r from-[#304FAD] to-[#6436B5] px-5 py-6 shadow-lg">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex items-start gap-5">
          <Skeleton
            width={64}
            height={64}
            borderRadius={18}
            baseColor="rgba(255,255,255,0.18)"
            highlightColor="rgba(255,255,255,0.35)"
          />

          <div className="flex-1 space-y-3">
            <Skeleton width={90} height={12}
              baseColor="rgba(255,255,255,0.18)"
              highlightColor="rgba(255,255,255,0.35)" />
            <Skeleton width={180} height={23}
              baseColor="rgba(255,255,255,0.18)"
              highlightColor="rgba(255,255,255,0.35)" />
            <Skeleton width={130} height={13}
              baseColor="rgba(255,255,255,0.18)"
              highlightColor="rgba(255,255,255,0.35)" />

            <div className="flex flex-wrap gap-2 pt-2">
              {[65, 80, 55, 75].map((width, i) => (
                <Skeleton
                  key={i}
                  width={width}
                  height={25}
                  borderRadius={30}
                  baseColor="rgba(255,255,255,0.18)"
                  highlightColor="rgba(255,255,255,0.35)"
                />
              ))}
            </div>
          </div>
        </div>

        <Skeleton
          width={135}
          height={44}
          borderRadius={16}
          baseColor="rgba(255,255,255,0.18)"
          highlightColor="rgba(255,255,255,0.35)"
        />
      </div>
    </div>
  );
}



// Shared Section Header
function SectionHeaderSkeleton({ titleWidth = 150 }) {
  return (
    <div className="flex items-center justify-between border-b border-slate-100 px-7 py-7">
      <Skeleton width={titleWidth} height={18} />
      <Skeleton width={90} height={15} />
    </div>
  );
}

// Recommended Jobs
export function RecommendedJobsSkeleton() {
  return (
    
      <div className="space-y-7 px-8 py-7">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="flex items-center gap-5 px-2 py-2">
            <Skeleton width={42} height={42} borderRadius={12} />

            <div className="min-w-0 flex-1 space-y-2">
              <Skeleton width="65%" height={15} />
              <Skeleton width="85%" height={12} />
            </div>

            <Skeleton width={75} height={15} />
          </div>
        ))}
      </div>

  );
}

// Recent Applications
export function RecentApplicationsSkeleton() {
  return (
  
      <div className="px-8 py-6">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="flex items-center gap-4 border-b border-slate-100 py-5 last:border-0"
          >
            <div className="min-w-0 flex-1 space-y-2">
              <Skeleton width="65%" height={14} />
              <Skeleton width="40%" height={11} />
            </div>

            <Skeleton width={65} height={25} borderRadius={20} />
            <Skeleton width={35} height={13} />
          </div>
        ))}
      </div>

  );
}

// Recommended Courses
export function AvailableCoursesSkeleton() {
  return (
   
      <div className="space-y-7 px-8 py-7">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="flex items-center gap-4 px-2 py-2">
            <Skeleton width={72} height={72} borderRadius={18} />

            <div className="min-w-0 flex-1 space-y-3">
              <Skeleton width="90%" height={14} />
              <div className="flex gap-2">
                <Skeleton width={70} height={23} borderRadius={20} />
                <Skeleton width={55} height={13} />
              </div>
            </div>

            <Skeleton width={75} height={14} />
          </div>
        ))}
      </div>
  );
}

// Completed Courses
export function LatestCoursesSkeleton() {
  return (
   

      <div className="space-y-2 px-6 py-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="flex items-center gap-3 py-4">
            <Skeleton width={36} height={36} borderRadius={12} />

            <div className="flex-1 space-y-2">
              <Skeleton width="75%" height={12} />
              <Skeleton width="45%" height={11} />
            </div>

            <Skeleton width={50} height={27} borderRadius={10} />
          </div>
        ))}
      </div>

  );
}
