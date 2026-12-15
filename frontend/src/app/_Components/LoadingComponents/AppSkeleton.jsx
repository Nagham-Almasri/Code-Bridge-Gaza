
"use client";

import Skeleton from "react-loading-skeleton";

export default function AppSkeleton({
  count = 1,
  height = 20,
  width = "100%",
  circle = false,
  borderRadius = 8,
  className = "",
}) {
  return (
    <Skeleton
      count={count}
      height={height}
      width={width}
      circle={circle}
      borderRadius={borderRadius}
      className={className}
    />
  );
}
