
import JobCard from "../JobCard/JobCard";

export default function JobsList({
  jobs,
  expandedJobId,
  onToggleExpand,
  onViewDetails,
  onApprove,
  onReject,
}) {
  if (jobs.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-16 text-center">
        <h3 className="text-lg font-bold text-slate-800">
          No Jobs Found
        </h3>

        <p className="mt-2 text-sm text-slate-500">
          Try changing your search or status filter.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {jobs.map((job) => (
        <JobCard
          key={job.id}
          job={job}
          isExpanded={expandedJobId === job.id}
          onToggleExpand={onToggleExpand}
          onViewDetails={onViewDetails}
          onApprove={onApprove}
          onReject={onReject}
        />
      ))}
    </div>
  );
}
