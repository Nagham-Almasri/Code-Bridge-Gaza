
"use client";

import { useState } from "react";

import ReportsHeader from "./_ReportsCom/ReportsHeader/ReportsHeader";
import ReportsStats from "./_ReportsCom/ReportsStats/ReportsStats";
import ReportsPeriodFilter from "./_ReportsCom/ReportsPeriodFilter/ReportsPeriodFilter";
import ReportsTable from "./_ReportsCom/ReportsTable/ReportsTable";

// Temporary UI Data

const initialReports = [
  {
    id: 1,
    name: "Users Registration Report",
    date: "2024-06-01",
    status: "Ready",
  },
  {
    id: 2,
    name: "Job Applications Summary",
    date: "2024-06-01",
    status: "Ready",
  },
  {
    id: 3,
    name: "Courses Enrollment Report",
    date: "2024-05-25",
    status: "Ready",
  },
  {
    id: 4,
    name: "Monthly Platform Overview",
    date: "2024-05-15",
    status: "Processing",
  },
  {
    id: 5,
    name: "Active Users Analytics",
    date: "2024-05-10",
    status: "Ready",
  },
  {
    id: 6,
    name: "Job Listings Performance",
    date: "2024-05-05",
    status: "Ready",
  },
  {
    id: 7,
    name: "Course Completion Rates",
    date: "2024-04-30",
    status: "Processing",
  },
  {
    id: 8,
    name: "Quarterly Growth Report",
    date: "2024-04-01",
    status: "Ready",
  },
];

export default function ReportsManagementPage() {
  const [selectedPeriod, setSelectedPeriod] = useState("Monthly");

  const [reports] = useState(initialReports);

  return (
    <div className="min-h-full bg-[#F7F9FD] px-5 py-8 md:px-8 lg:px-10">

      {/* Page Header */}
      <ReportsHeader />

      {/* Statistics */}
      <ReportsStats />

      {/* Period Filter */}
      <ReportsPeriodFilter
        selectedPeriod={selectedPeriod}
        onPeriodChange={setSelectedPeriod}
      />

      {/* Reports Table */}
      <ReportsTable
        reports={reports}
        selectedPeriod={selectedPeriod}
      />

    </div>
  );
}
