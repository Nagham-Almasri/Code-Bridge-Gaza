
import Link from "next/link";
import { FiPlus } from "react-icons/fi";

export default function WelcomeBanner({ companyName }) {
  return (
    <section className="relative isolate overflow-hidden rounded-[25px] bg-gradient-to-r from-[#254495] via-[#4939A1] to-[#6230A0] px-8 py-12 text-white shadow-xl shadow-indigo-100 md:px-12 md:py-14">
      
      {/* Decorative circles */}
      <div className="pointer-events-none absolute -right-10 -top-36 -z-10 h-96 w-96 rounded-full border-[55px] border-white/5" />

      <div className="pointer-events-none absolute -right-24 -bottom-64 -z-10 h-96 w-96 rounded-full border-[45px] border-white/5" />

      <div className="relative max-w-3xl">
        <p className="mb-5 text-sm font-bold uppercase tracking-[0.2em] text-indigo-200">
          Company Dashboard
        </p>

        <h2 className="text-xl font-extrabold leading-tight tracking-tight md:text-2xl">
          Welcome back, {companyName}!
        </h2>

        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-indigo-100 md:text-md">
          Manage your job opportunities and review applications
          from talented developers.
        </p>

        <Link
          href="/company/jobs/new"
          className="mt-9 inline-flex items-center gap-3 rounded-2xl bg-white px-7 py-4 font-bold text-[#4939A1] shadow-lg transition hover:-translate-y-1 hover:bg-indigo-50"
        >
          <FiPlus size={20} strokeWidth={2.5} />
          Post New Job
        </Link>
      </div>
    </section>
  );
}
