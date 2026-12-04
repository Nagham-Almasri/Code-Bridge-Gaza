import JobDetails from "./JobDetails/JobDetails";

export default async function Page({ params }) {
  const { id } = await params;

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 md:px-10">
      <JobDetails id={id} />
    </div>
  );
}