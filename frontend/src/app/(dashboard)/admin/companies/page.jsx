import CompaniesList from "./_CompaniesComp/CompaniesList/CompaniesList";

export default function page() {
  return (
    <div className="min-h-full min-w-0 bg-[#F8FAFD] px-4 py-6 sm:px-6 lg:px-8">

      <div className="mx-auto max-w-[1600px] space-y-6">

        <div>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Companies Management
          </h1>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            Manage, verify and monitor registered companies.
          </p>
        </div>

        <CompaniesList />

      </div>

    </div>
  );
}