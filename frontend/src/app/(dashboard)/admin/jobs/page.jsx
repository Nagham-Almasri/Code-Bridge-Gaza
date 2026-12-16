
"use client";

import JobsList from "./_JobsCom/JobsList/JobsList";

export default function JobsManagementPage() {
  return (
    <div className="min-h-full bg-[#F7F9FC] px-5 py-8 md:px-8 lg:px-10">
      <div className="mx-auto w-full max-w-[1600px] space-y-9">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
            Jobs Management
          </h1>

          <p className="mt-2 text-[16px] text-slate-500">
            Review, approve, manage, and publish job opportunities on CodeBridge Gaza.
          </p>
        </div>

        <JobsList/>
      </div>
    </div>
  );
}
