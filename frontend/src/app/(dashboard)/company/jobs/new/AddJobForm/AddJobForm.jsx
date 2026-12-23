"use client";

import Link from "next/link";
import {
  FiArrowLeft,
  FiBriefcase,
  FiUser,
  FiMail,
  FiPhone,
  FiDollarSign,
  FiUsers,
  FiCode,
  FiFileText,
  FiSend,
  FiX,
  FiClock,
  FiMapPin,
} from "react-icons/fi";
import { useForm } from "react-hook-form";
import ErrorMessage from "@/app/_Components/ErrorMessage/ErrorMessage";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addJob } from "@/app/apis/company/addJob.action";
import { unwrapAction } from "@/utilities/actionResult";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";




export default function AddJobForm() {
  const router = useRouter()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      title: "",
      location: "",
      employmentType: "",
      experienceLevel: "",
      salaryRange: "",
      description: "",
      requiredSkills: [],
      applicationDeadline: "",
      openings: 0,
    },
  });

 const queryClient = useQueryClient();
const { mutate, isPending } = useMutation({
  mutationFn: unwrapAction(addJob),

  onSuccess: () => {
    toast.success("Job added successfully");
    queryClient.invalidateQueries({ queryKey: ["companyJobs"] });

    router.push("/company/jobs");
  },

  onError: (error) => {
    toast.error(error.message || "An error occurred");
  },
});
  function handleAddJob(data) {
    // Leave out optional fields left empty (experience level, deadline):
    // the server rejects an empty string for them.
    const jobData = Object.fromEntries(
      Object.entries(data).filter(([, value]) => value !== "")
    );
    mutate(jobData);
  }
  return (
    <div className="min-h-screen bg-[#F7F8FC] pb-12">
      {/* Hero */}
      <div className="relative overflow-hidden bg-gradient-to-r from-[#F0F1FF] via-[#F7F5FF] to-[#F8F5FF] px-5 py-12 sm:py-14">
        <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-purple-200/20 blur-2xl" />
        <div className="pointer-events-none absolute -left-16 bottom-0 h-52 w-52 rounded-full bg-blue-200/20 blur-2xl" />

        <div className="relative mx-auto max-w-4xl text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-purple-100 bg-white/80 px-4 py-2 text-xs font-semibold text-[#6345C5] shadow-sm">
            <FiBriefcase size={15} />
            COMPANY WORKSPACE
          </span>

          <h1 className="text-3xl font-extrabold tracking-tight text-[#171B35] sm:text-4xl md:text-5xl">
            Post a{" "}
            <span className="bg-gradient-to-r from-[#3479E8] to-[#783CE0] bg-clip-text text-transparent">
              Job Opportunity
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
            Connect with talented developers in Gaza. Fill in the details below
            and our team will review your listing within 1–2 business days.
          </p>
        </div>
      </div>

      {/* Form Container */}
      <div className="mx-auto mt-8 w-full max-w-4xl px-4 sm:px-6">
        <Link
          href="/company/jobs"
          className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-[#6045C5]"
        >
          <FiArrowLeft size={17} />
          Back to My Jobs
        </Link>

        <form
          onSubmit={handleSubmit(handleAddJob)}
          className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-[0_8px_35px_rgba(35,42,90,0.05)]"
        >
          {/* Form Header */}
          <div className="flex items-center gap-4 border-b border-slate-100 px-5 py-6 sm:px-8">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#3479E8] to-[#753FE0] text-white shadow-lg shadow-purple-200">
              <FiBriefcase size={23} />
            </div>

            <div>
              <h2 className="text-lg font-bold text-[#191D36] sm:text-xl">
                Job Details
              </h2>
              <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                All fields marked with * are required
              </p>
            </div>
          </div>

          {/* Fields */}
          <div className="space-y-8 p-5 sm:p-8">
            <div className="h-px bg-slate-100" />

            {/* Job Information */}
            <section>
              <SectionHeader
                title="Job Information"
                subtitle="Provide the main details about the opportunity."
              />

              <div className="grid grid-cols-1 gap-x-6 gap-y-5 md:grid-cols-2">
                {/* job title */}
                 <div>
                <label className="mb-2  text-[13px] font-semibold text-[#252941] flex items-center gap-3">
                  <FiBriefcase className='text-[#7950D5]'/>
                    Job Title
                    </label>

                <input
                       id="jobTitle"
                    {...register("title", {
                      required: "Job title is required",
                    })}
                    type="text"
                    
                    placeholder="e.g. Frontend Developer"
                    className="h-[49px] w-full min-w-0 rounded-xl border border-[#e2e6ee] bg-white px-[15px] text-[13px] text-[#20243d] outline-none transition-colors placeholder:text-[#a1a9b8] focus:border-[#7860d6] focus:ring-[3px] focus:ring-[#7860d6]/10"
                />

                {errors.title && (<ErrorMessage msg={errors?.title?.message} />                )}
              </div>
            {/* job type */}
                <div>
                  <label htmlFor="jobType" className='mb-2 flex items-center gap-2 text-[13px] font-semibold text-[#252941]'>
                    <FiBriefcase className='text-[#7950D5]' />
                    Job Type
                    
                  </label>
                  <select
                    id="jobType"
                    className="h-[49px] w-full min-w-0 rounded-xl border border-[#e2e6ee] bg-white px-[15px] text-[13px] text-[#20243d] outline-none transition-colors placeholder:text-[#a1a9b8] focus:border-[#7860d6] focus:ring-[3px] focus:ring-[#7860d6]/10 cursor-pointer" 
                    {...register("employmentType", {
                      required: "Job type is required",
                    })}
                  >
                    <option value="" disabled>
                      Select job type...
                    </option>
                    <option value="contract">Contract</option>
                    <option value="internship">Internship</option>
                    <option value="remote">Remote</option>
                    <option value="part-time">Part-time</option>
                    <option value="full-time">Full-time</option>
                  
                  </select>
                    {errors.employmentType && <ErrorMessage msg={errors?.employmentType?.message} />}
                </div>
               
                {/* salary */}
                <div>
                  <label htmlFor="salary" className='mb-2 flex items-center gap-2 text-[13px] font-semibold text-[#252941]'>
                    <FiDollarSign className='text-[#7950D5]' />
                    Salary
                  </label>
                  <input
                    id="salary"
                    {...register("salaryRange")}
                    type="text"
                    placeholder="e.g. $3,000/month or Negotiable"
                    className="h-[49px] w-full min-w-0 rounded-xl border border-[#e2e6ee] bg-white px-[15px] text-[13px] text-[#20243d] outline-none transition-colors placeholder:text-[#a1a9b8] focus:border-[#7860d6] focus:ring-[3px] focus:ring-[#7860d6]/10"
                  />
                   {errors.salaryRange && <ErrorMessage msg={errors?.salaryRange?.message} />}
                </div>
                
                     {/* openings */}
                <div>
                  <label htmlFor="positions" className='mb-2 flex items-center gap-2 text-[13px] font-semibold text-[#252941]'>
                    <FiUsers className={'text-[#7950D5]'} />
                    Number of Available Positions
                  </label>
                  <input
                    id="positions"
                    {...register("openings", {
                      required: "Number of positions is required",
                      valueAsNumber: true,
                      min: {
                        value: 1,
                        message: "At least one position is required",
                      },
                    })}
                    placeholder="e.g. 3"
                    className="h-[49px] w-full min-w-0 rounded-xl border border-[#e2e6ee] bg-white px-[15px] text-[13px] text-[#20243d] outline-none transition-colors placeholder:text-[#a1a9b8] focus:border-[#7860d6] focus:ring-[3px] focus:ring-[#7860d6]/10"
                  />
                  {errors.openings && <ErrorMessage msg={errors?.openings?.message} />}
                </div>
                 
                      {/* location */}
                <div>
                  <label htmlFor="location" className='mb-2 flex items-center gap-2 text-[13px] font-semibold text-[#252941]'>
                    <FiMapPin className={'text-[#7950D5]'} />
                    Work Location
                  </label>
                  <input
                    id="location"
                    {...register("location", {
                      required: "Work location is required",
                      validate: (value) =>
                        (value || "").trim().length > 0 || "Work location is required",
                    })}
                    type="text"
                    placeholder="e.g. Gaza / Remote"
                    className="h-[49px] w-full min-w-0 rounded-xl border border-[#e2e6ee] bg-white px-[15px] text-[13px] text-[#20243d] outline-none transition-colors placeholder:text-[#a1a9b8] focus:border-[#7860d6] focus:ring-[3px] focus:ring-[#7860d6]/10"
                  />
                  {errors.location && <ErrorMessage msg={errors?.location?.message} />}
                </div>
                 
                  {/* experience level */}
                <div>
                  <label htmlFor="experienceLevel" className='mb-2 flex items-center gap-2 text-[13px] font-semibold text-[#252941]'>
                    <FiClock className={'text-[#7950D5]'} />
                    Experience Level
                  </label>
                  <select
                    id="experienceLevel"
                    {...register("experienceLevel")}
className="h-[49px] w-full min-w-0 rounded-xl border border-[#e2e6ee] bg-white px-[15px] text-[13px] text-[#20243d] outline-none transition-colors placeholder:text-[#a1a9b8] focus:border-[#7860d6] focus:ring-[3px] focus:ring-[#7860d6]/10 cursor-pointer"                   >
                    <option value="" disabled>
                      Select experience level...
                    </option>
                    <option value="entry">Entry Level</option>
                    <option value="junior">Junior</option>
                    <option value="mid">Mid Level</option>
                    <option value="senior">Senior</option>
                    <option value="lead">Leader</option>
                  </select>
            {errors.experienceLevel && <ErrorMessage msg={errors?.experienceLevel?.message} />}

                </div>

                {/* deadline */}
                <div>
                  <label htmlFor="applicationDeadline" className='mb-2 flex items-center gap-2 text-[13px] font-semibold text-[#252941]'>
                    <FiClock className={'text-[#7950D5]'} />
                    Application Deadline
                  </label>

                  <input
                    id="applicationDeadline"
                    type="date"
                    className="h-[49px] w-full min-w-0 rounded-xl border border-[#e2e6ee] bg-white px-[15px] text-[13px] text-[#20243d] outline-none transition-colors placeholder:text-[#a1a9b8] focus:border-[#7860d6] focus:ring-[3px] focus:ring-[#7860d6]/10"
                    {...register("applicationDeadline", {
                      // Optional, but it can't already be over.
                      validate: (value) =>
                        !value ||
                        value >= new Date().toLocaleDateString("en-CA") ||
                        "The deadline can't be in the past",
                    })}
                  />
                  {errors.applicationDeadline && <ErrorMessage msg={errors?.applicationDeadline?.message} />}
                </div>
                 
              </div>
            </section>

            <div className="h-px bg-slate-100" />

            {/* Requirements */}
            <section>
              <SectionHeader
                title="Requirements & Description"
                subtitle="Help candidates understand what you're looking for."
              />

              <div className="space-y-5">
                {/* skills */}
                <div>
                  <label htmlFor="requiredSkills" className='mb-2 flex items-center gap-2 text-[13px] font-semibold text-[#252941]'>
                    <FiCode className={'text-[#7950D5]'} />
                    Required Skills
                  </label>
                  <input
                    id="requiredSkills"
                    {...register("requiredSkills", {
                      required: "At least one skill is required",
                      setValueAs: (value) => {
                        if (Array.isArray(value)) return value;

                        return String(value || "")
                          .split(",")
                          .map((skill) => skill.trim())
                          .filter(Boolean);
                      },
                    })}
                    type="text"
                    placeholder="e.g. React, TypeScript, Node.js, PostgreSQL"
                    className="h-[49px] w-full min-w-0 rounded-xl border border-[#e2e6ee] bg-white px-[15px] text-[13px] text-[#20243d] outline-none transition-colors placeholder:text-[#a1a9b8] focus:border-[#7860d6] focus:ring-[3px] focus:ring-[#7860d6]/10"
                  />
                  {errors.requiredSkills && <ErrorMessage msg={errors?.requiredSkills?.message} />}
                  <p className="mt-2 text-xs text-slate-400">
                    Separate skills with commas.
                  </p>
                </div>
                 
                  {/* description */}
                <div>
                  <label htmlFor="description" className='mb-2 flex items-center gap-2 text-[13px] font-semibold text-[#252941]'>
                    <FiFileText className={'text-[#7950D5]'} />
                    Job Description
                  </label>
                  <textarea
                    id="description"
                    {...register("description", {
                      required: "Job description is required",
                      validate: (value) =>
                        (value || "").trim().length >= 20 ||
                        "Write at least 20 characters",
                    })}
                    rows={7}
                    placeholder="Describe the role, responsibilities, requirements, and any additional information..."
                    className="h-[49px] w-full min-w-0 rounded-xl border border-[#e2e6ee] bg-white px-[15px] text-[13px] text-[#20243d] outline-none transition-colors placeholder:text-[#a1a9b8] focus:border-[#7860d6] focus:ring-[3px] focus:ring-[#7860d6]/10 h-auto min-h-[170px] resize-y py-4 leading-7"
                  />
                  {errors.description && <ErrorMessage msg={errors?.description?.message} />}
                  <p className="mt-2 text-xs text-slate-400">
                    At least 20 characters. Include responsibilities, qualifications, and what makes
                    this opportunity special.
                  </p>
                </div>
                 
              </div>
            </section>
          </div>

          {/* Actions */}
          <div className="flex flex-col-reverse gap-3 border-t border-slate-100 bg-slate-50/60 px-5 py-6 sm:flex-row sm:items-center sm:px-8">
            <Link
              href="/company/jobs"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-[#5846B5] bg-white px-7 text-sm font-semibold text-[#5846B5] transition-colors hover:bg-purple-50"
            >
              <FiX size={17} />
              Cancel
            </Link>

            <button
              type="submit"
              disabled={isPending}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#3479E8] to-[#753FE0] px-8 text-sm font-bold text-white shadow-lg shadow-purple-200/70 transition hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
            >
              <FiSend size={17} />
              Submit Job
            </button>
          </div>
        </form>

        <p className="mt-5 text-center text-xs text-slate-400">
          Your job listing will be reviewed by the CodeBridge Gaza team.
        </p>
      </div>
    </div>
  );
}

function SectionHeader({ title, subtitle }) {
  return (
    <div className="mb-5">
      <h3 className="text-sm font-bold text-[#242844]">{title}</h3>
      <p className="mt-1 text-xs text-slate-400">{subtitle}</p>
    </div>
  );
}
