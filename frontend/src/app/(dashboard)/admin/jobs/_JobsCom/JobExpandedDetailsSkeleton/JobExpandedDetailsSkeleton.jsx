
"use client";

import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export default function JobExpandedDetailsSkeleton() {
  return (
    <div className="border-t border-slate-100 bg-slate-50/70 p-5 md:p-7">
      <div className="mb-6 flex justify-end gap-3">
        <Skeleton width={100} height={40} borderRadius={12} />
        <Skeleton width={100} height={40} borderRadius={12} />
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {[1, 2, 3, 4].map((item) => (
          <div
            key={item}
            className="rounded-2xl border border-slate-200 bg-white p-5"
          >
            <Skeleton width="45%" height={18} />
            <div className="mt-6 space-y-5">
              {[1, 2, 3].map((row) => (
                <div key={row}>
                  <Skeleton width="35%" height={12} />
                  <Skeleton width="75%" height={18} className="mt-2" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
