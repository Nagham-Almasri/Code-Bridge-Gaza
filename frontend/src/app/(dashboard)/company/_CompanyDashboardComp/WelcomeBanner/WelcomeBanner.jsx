
"use client";

import { useSession } from "next-auth/react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { FiPlus, FiArrowRight, FiClock } from "react-icons/fi";

export default function WelcomeBanner() {
  const { data: session } = useSession();

  // Same query as the company profile page, so the data is shared.
  const { data: profile } = useQuery({
    queryKey: ["companyProfile"],
    queryFn: async () => {
      const res = await fetch("/api/company/dashboard");
      const payload = await res.json();

      if (!res.ok) {
        throw new Error(
          payload.message || "Failed to fetch company profile"
        );
      }

      return payload;
    },
  });

  const companyName = session?.user?.name || "Your Company";
  const awaitingApproval = profile?.approvedByAdmin === false;

  return (
    <section className="relative isolate overflow-hidden rounded-[28px] bg-gradient-to-r from-[#254495] via-[#4939A1] to-[#6230A0] px-6 py-9 text-white shadow-xl shadow-indigo-100/50 sm:px-10 md:py-12">

      <div className="pointer-events-none absolute -right-16 -top-32 -z-10 size-80 rounded-full border-[45px] border-white/5" />

      <div className="pointer-events-none absolute -bottom-48 right-1/3 -z-10 size-80 rounded-full border-[40px] border-white/5" />

      <div className="relative max-w-2xl">

        <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-indigo-100">
          Company Workspace
        </span>

        <h2 className="mt-5 break-words text-2xl font-extrabold tracking-tight sm:text-3xl">
          Welcome back, {companyName} 👋
        </h2>

        <p className="mt-3 max-w-xl text-sm leading-7 text-indigo-100 sm:text-base">
          Manage your job opportunities, track applications,
          and connect with talented developers.
        </p>

        {awaitingApproval && (
          <p className="mt-4 flex max-w-xl items-start gap-2 rounded-xl border border-amber-200/40 bg-amber-300/15 px-4 py-3 text-sm leading-6 text-amber-50">
            <FiClock size={18} className="mt-0.5 shrink-0" />
            Your company is waiting for admin approval. You can post jobs
            now; each job is also reviewed before developers can see it.
          </p>
        )}

        <div className="mt-7 flex flex-wrap gap-3">

          <Link
            href="/company/jobs/new"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm font-bold text-[#4939A1] shadow-lg transition hover:-translate-y-0.5 hover:bg-indigo-50"
          >
            <FiPlus size={19} />
            Post New Job
          </Link>

          <Link
            href="/company/jobs"
            className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-white/20"
          >
            Manage Jobs
            <FiArrowRight size={17} />
          </Link>

        </div>
      </div>
    </section>
  );
}
