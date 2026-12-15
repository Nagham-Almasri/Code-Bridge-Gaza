
"use client";

import { SkeletonTheme } from "react-loading-skeleton";

export default function LoadingProvider({ children }) {
  return (
    <SkeletonTheme
      baseColor="#eeeaf6"
      highlightColor="#f8f6fc"
      duration={1.5}
      borderRadius="10px"
    >
      {children}
    </SkeletonTheme>
  );
}
