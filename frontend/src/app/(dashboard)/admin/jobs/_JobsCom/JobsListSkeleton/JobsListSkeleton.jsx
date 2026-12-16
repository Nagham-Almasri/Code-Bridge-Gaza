
"use client";

import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export default function JobsListSkeleton() {
  return (
    <div className="space-y-5">
      {[1, 2, 3].map((item) => (
        <div
          key={item}
          className="rounded-2xl border border-slate-200 bg-white p-5"
        >
          <div className="flex items-center gap-4">
            <Skeleton circle width={48} height={48} />
            <div className="flex-1">
              <Skeleton width="45%" height={20} />
              <Skeleton width="30%" height={14} className="mt-2" />
            </div>
            <Skeleton width={85} height={30} borderRadius={20} />
          </div>
        </div>
      ))}
    </div>
  );
}
