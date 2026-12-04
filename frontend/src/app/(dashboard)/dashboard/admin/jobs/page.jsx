
"use client";

import { useMemo, useState } from "react";

import JobsHeader from "./_JobsCom/JobsHeader/JobsHeader";
import JobsFilters from "./_JobsCom/JobsFilters/JobsFilters";
import JobsList from "./_JobsCom/JobsList/JobsList";

// Temporary Demo Data
const initialJobs = [
  {
    id: "1",
    title: "Frontend Developer",
    companyName: "Gaza Digital Studio",
    companyEmail: "jobs@gazadigital.com",
    contact: "+970 59 123 4567",
    status: "Approved",
    type: "Full-time",
    location: "Gaza, Palestine",
    salary: "$1,000 - $1,500",
    submitted: "2026-11-15",
    description:
      "We are looking for an experienced Frontend Developer to join our team and build modern web applications using React and Next.js.",
    requirements:
      "3+ years React experience, TypeScript, Tailwind CSS, REST APIs, Git proficiency.",
  },
  {
    id: "2",
    title: "Junior Product Designer",
    companyName: "Gaza Digital Studio",
    companyEmail: "hr@gazadigital.com",
    contact: "+970 59 222 1111",
    status: "Pending",
    type: "Full-time",
    location: "Gaza, Palestine",
    salary: "$700 - $1,000",
    submitted: "2026-11-20",
    description:
      "We are looking for a creative Junior Product Designer to help design user-friendly digital products.",
    requirements:
      "Figma, UI/UX fundamentals, wireframing, prototyping, and communication skills.",
  },
  {
    id: "3",
    title: "Frontend Developer",
    companyName: "TechPalestine",
    companyEmail: "jobs@techpalestine.com",
    contact: "+970 59 123 4567",
    status: "Pending",
    type: "Full-time",
    location: "Gaza, Palestine",
    salary: "$60,000 - $80,000",
    submitted: "2026-11-22",
    description:
      "We are looking for an experienced Frontend Developer to join our team and build modern web applications using React and TypeScript.",
    requirements:
      "3+ years React experience, TypeScript, Tailwind CSS, REST APIs, Git proficiency.",
  },
  {
    id: "4",
    title: "UI/UX Designer",
    companyName: "DesignHub",
    companyEmail: "careers@designhub.com",
    contact: "+970 59 333 2222",
    status: "Approved",
    type: "Part-time",
    location: "Remote",
    salary: "$800 - $1,200",
    submitted: "2026-11-23",
    description:
      "Join our design team and create beautiful and intuitive user experiences.",
    requirements:
      "Figma, user research, UI design, prototyping, and design systems.",
  },
  {
    id: "5",
    title: "Full Stack Developer",
    companyName: "Gaza Tech",
    companyEmail: "jobs@gazatech.com",
    contact: "+970 59 444 3333",
    status: "Pending",
    type: "Full-time",
    location: "Gaza, Palestine",
    salary: "$1,200 - $1,800",
    submitted: "2026-11-24",
    description:
      "Seeking a Full Stack Developer to develop and maintain scalable web applications.",
    requirements:
      "React, Next.js, Node.js, databases, REST APIs, and Git.",
  },
  {
    id: "6",
    title: "Backend Developer",
    companyName: "TechStart",
    companyEmail: "info@techstart.com",
    contact: "+970 59 555 4444",
    status: "Rejected",
    type: "Full-time",
    location: "Gaza, Palestine",
    salary: "$900 - $1,400",
    submitted: "2026-11-25",
    description:
      "Looking for a Backend Developer to build secure and scalable server-side applications.",
    requirements:
      "Node.js, Express, databases, authentication, and API development.",
  },
  {
    id: "7",
    title: "Data Analyst",
    companyName: "DataCorp",
    companyEmail: "hr@datacorp.com",
    contact: "+970 59 666 5555",
    status: "Approved",
    type: "Full-time",
    location: "Remote",
    salary: "$1,000 - $1,500",
    submitted: "2026-11-26",
    description:
      "Analyze business data and create reports to support decision-making.",
    requirements:
      "SQL, Excel, Python, data visualization, and analytical skills.",
  },
];

export default function JobsManagementPage() {
  const [jobs, setJobs] = useState(initialJobs);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Statuses");

  const [expandedJobId, setExpandedJobId] = useState(null);

  // Search and Filter
  const filteredJobs = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return jobs.filter((job) => {
      const matchesSearch =
        job.title.toLowerCase().includes(query) ||
        job.companyName.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All Statuses" ||
        job.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [jobs, searchTerm, statusFilter]);

  // Update Job Status
  const handleStatusChange = (id, newStatus) => {
    setJobs((previousJobs) =>
      previousJobs.map((job) =>
        job.id === id
          ? { ...job, status: newStatus }
          : job
      )
    );
  };

  // Expand / Collapse Job
  const handleToggleExpand = (id) => {
    setExpandedJobId((previousId) =>
      previousId === id ? null : id
    );
  };

  // Selected Job for Modal

  return (
    <>
      <div className="min-h-full bg-[#F7F9FC] px-5 py-8 md:px-8 lg:px-10">

        <div className="mx-auto w-full max-w-[1600px] space-y-9">

          {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
          Jobs Management
        </h1>

        <p className="mt-2 text-[16px] text-slate-500">
          Review, approve, manage, and publish job opportunities on CodeBridge Gaza.
        </p>
      </div>

          {/* Filters */}
          <JobsFilters
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            statusFilter={statusFilter}
            onStatusChange={setStatusFilter}
          />

          {/* Jobs List */}
          <JobsList
            jobs={filteredJobs}
            expandedJobId={expandedJobId}
            onToggleExpand={handleToggleExpand}
           
            onApprove={(id) =>
              handleStatusChange(id, "Approved")
            }
            onReject={(id) =>
              handleStatusChange(id, "Rejected")
            }
          />

        </div>
      </div>


    </>
  );
}
