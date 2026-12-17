"use client";

import { FiUser } from "react-icons/fi";
import StatesHandler from "@/app/_Components/StatesHandler/StatesHandler";
import ApplicationCard from "../../../jobs/[id]/_JobDetailsCom/ApplicationCard/ApplicatinCard";
export default function ApplicationsList({
  applications = [],
}) {
  return (
    <section className="rounded-2xl border border-[#E9ECF3] bg-white p-5 shadow-sm md:p-7">
      {applications.length === 0 ? (
        <div className="flex min-h-[260px] items-center justify-center">
          <StatesHandler
            type="empty"
            icon={FiUser}
            title="No applications received yet."
            description="New applications for your jobs will appear here."
          />
        </div>
      ) : (
        <div className="space-y-4">
          {applications.map((application) => (
            <ApplicationCard
              key={application._id}
              application={application}
            />
          ))}
        </div>
      )}
    </section>
  );
}