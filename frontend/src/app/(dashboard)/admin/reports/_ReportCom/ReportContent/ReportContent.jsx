
"use client";

import { useQuery } from "@tanstack/react-query";
import { FiBarChart2 } from "react-icons/fi";
import ReportsStats from "../ReportsStats/ReportsStats";
import ReportsTrends from "../ReportTrends/ReportTrends";
import ReportsBreakdown from "../ReportsBreakdown/ReportsBreakdown";
import StatesHandler from "@/app/_Components/StatesHandler/StatesHandler";
import ReportsSkeleton from "../ReportSkeleton/ReportSkeleton";


export default function ReportsContent() {
  const { isLoading, isError, error, refetch, data } = useQuery({
    queryKey: ["adminDashboard"],
    queryFn: async () => {
      const response = await fetch("/api/admin/dashboard");

      if (!response.ok) {
        throw new Error("Failed to fetch dashboard");
      }

      const payload = await response.json();
      return payload.results;
    },
    staleTime: 5 * 60 * 1000,
  });

  if (isLoading) {
    return <ReportsSkeleton />;
  }

  if (isError) {
    return (
      <StatesHandler
        type="error"
        title="Couldn't load platform reports"
        description={error?.message || "Something went wrong."}
        action={
          <button
            onClick={() => refetch()}
            className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"
          >
            Try Again
          </button>
        }
      />
    );
  }

  if (!data) {
    return (
      <StatesHandler
        type="empty"
        icon={FiBarChart2}
        title="No reports available"
        description="There is no platform analytics data available yet."
      />
    );
  }

  return (
    <>
      <ReportsStats />
      <ReportsTrends />
      <ReportsBreakdown />
    </>
  );
}
