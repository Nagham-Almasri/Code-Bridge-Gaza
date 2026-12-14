
"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import {
  FiArrowRight,
  FiMail,
  FiCheckCircle,
} from "react-icons/fi";

export default function ProfileCard() {
  const { data, isPending, isError } = useQuery({
    queryKey: ["userProfile"],
    queryFn: async () => {
      const res = await fetch("/api/user/userProfile");
      const payload = await res.json();

      if (!res.ok) {
        throw new Error(payload.message || "Failed to fetch profile");
      }

      return payload;
    },
  });

  const profile = data?.results;

if (isPending) {
  return (
    <div className="animate-pulse rounded-[28px] bg-gradient-to-r from-[#304FAD] to-[#6436B5] px-6 py-8">
      <div className="flex items-center gap-5">
        <div className="size-16 rounded-[18px] bg-white/20" />

        <div className="space-y-3">
          <div className="h-3 w-24 rounded bg-white/20" />
          <div className="h-5 w-40 rounded bg-white/20" />
          <div className="h-3 w-32 rounded bg-white/20" />
        </div>
      </div>
    </div>
  );
}

if (isError || !profile) {
  return (
    <div className="flex min-h-[150px] flex-col items-center justify-center rounded-[28px] bg-gradient-to-r from-[#304FAD] to-[#6436B5] px-6 py-8 text-center text-white">
      <h3 className="text-sm font-bold">
        Unable to load profile information
      </h3>

      <p className="mt-2 text-xs leading-5 text-white/70">
        Please try again later.
      </p>
    </div>
  );
}

  const initials = profile.fullName
    ?.split(" ")
    .filter(Boolean)
    .map((name) => name[0])
    .slice(0, 2)
    .join("")
    .toUpperCase() || "U";

  return (
    <div className="rounded-[28px] bg-gradient-to-r from-[#304FAD] to-[#6436B5] px-5 py-5 text-white shadow-lg shadow-violet-200/40">

      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">

        {/* User Info */}
        <div className="flex items-start gap-5">

          {/* Avatar */}
          <div className="flex size-12 md:size-16 shrink-0 items-center justify-center overflow-hidden rounded-[18px] bg-white/20 text-xl font-extrabold">
            {profile.profileImage ? (
              <img
                src={profile.profileImage}
                alt={profile.fullName}
                className="h-full w-full object-cover"
              />
            ) : (
              initials
            )}
          </div>

          {/* Details */}
          <div>
            <p className="text-[13px] font-medium text-white/80">
              Welcome back
            </p>

            <h2 className="mt-1 text-xl font-extrabold">
              {profile.fullName}
            </h2>

            <p className="mt-1 text-sm font-medium text-white/90 capitalize">
              {profile.major || "No major specified"}
            </p>

            {/* Contact */}
            <div className="mt-2 flex flex-wrap items-center gap-5 text-sm font-medium">

              <div className="flex items-center gap-2 text-white/75">
                <FiMail className="text-md" />
                <span>{profile.email}</span>
              </div>

              <div className="flex items-center gap-2 text-emerald-300">
                <FiCheckCircle className="text-md" />
                <span className="font-bold">Active</span>
              </div>

            </div>

            {/* Skills */}
            <div className="mt-4 flex flex-wrap gap-2">
              {profile.skills?.length > 0 ? (
                profile.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full capitalize border border-white/25 bg-white/15 px-4 py-1 text-[11px] font-semibold text-white"
                  >
                    {skill}
                  </span>
                ))
              ) : (
                <span className="text-xs text-white/70">
                  No skills added yet.
                </span>
              )}
            </div>
          </div>
        </div>

        {/* View Profile */}
        <Link
          href="/profile"
          className="inline-flex shrink-0 items-center justify-center gap-3 rounded-2xl bg-white px-5 py-3 text-sm font-bold text-violet-600 transition hover:scale-[1.02]"
        >
          <FiArrowRight className="text-lg" />
          View Profile
        </Link>

      </div>
    </div>
  );
}
