
"use client";
import { formatExperience, formatMajor } from "@/utilities/labels";

import { zodResolver } from "@hookform/resolvers/zod";
import React, { useEffect, useRef, useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import {
  FiSave,
  FiTarget,
  FiCode,
  FiPlus,
  FiX,
} from "react-icons/fi";
import { FiBriefcase } from "react-icons/fi";
import ErrorMessage from "@/app/_Components/ErrorMessage/ErrorMessage";
import profileSchema from "../../../schema/profile.schema";
import { QueryClient, QueryClientProvider, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { editProfileData } from "@/app/apis/user/actions/editProfile.action";
import { unwrapAction } from "@/utilities/actionResult";
import { toast } from "react-toastify";
import ProfilePhotoCom from "@/app/_Components/ProfilePhotoCom/ProfilePhotoCom";

export default function ProfileForm() {
 const queryClient = useQueryClient()
// get profile data

 const {data:profileData , isPending}= useQuery({queryKey:['userProfile'], 
 queryFn:async ()=>{
    const data = await fetch(`/api/user/userProfile`)
    const payload = await data.json();

    if (!data.ok) {
      throw new Error(payload.message || 'Failed to fetch profile');
    }
    else {
     return payload
 }
 }})

 
const { mutate, data: editProfilePayload, isPending: isSaving } = useMutation({
  mutationFn: unwrapAction(editProfileData),

  onSuccess: () => {
    toast.success("Profile Updated Successfully", {
      position: "top-right",
    });

    queryClient.invalidateQueries({
      queryKey: ["userProfile"],
    });
  },

  onError: (error) => {
    toast.error(error?.message || "Failed to update profile", {
      position: "top-right",
    });
  },
});


 


  const {
    register,
    handleSubmit,
    watch,
  setValue,
  reset,
  getValues,
  control,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      bio: "",
      location: "",
      major: "",
      experienceLevel: "",
      jobTitle: "",
      skills: [],
    careerInterests: [],
    },
  });

  const {
    fields: skillFields,
    append: addSkill,
    remove: removeSkill,
  } = useFieldArray({
    control,
    name: "skills",
  });

  const careerInterests = watch("careerInterests") || [];
  // previous data
   useEffect(() => {
  if (profileData?.results) {
    const profile = profileData.results;

    reset({
      fullName: profile.fullName || "",
      email: profile.email || "",
      major: profile.major || "",
      experienceLevel: profile.experienceLevel || "",
      phone: profile.phone || "",
      location: profile.location || "",
      bio: profile.bio || "",
      jobTitle: profile.jobTitle || "",

      skills: (profile.skills || []).map((skill) => ({
        value: skill,
      })),

      careerInterests: profile.careerInterests || [],
    });
  }
}, [profileData, reset]);

  // Input styling based on validation
  const getInputClass = (error) =>
    `h-12 w-full rounded-xl border ${
      error
        ? "border-red-500"
        : "border-slate-200 focus:border-violet-400"
    } bg-slate-50/50 px-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:bg-white focus:ring-4 focus:ring-violet-50`;

  const getTextareaClass = (error) =>
    `w-full resize-none rounded-xl border ${
      error
        ? "border-red-500"
        : "border-slate-200 focus:border-violet-400"
    } bg-slate-50/50 px-4 py-3 text-sm leading-6 text-slate-800 outline-none transition placeholder:text-slate-400 focus:bg-white focus:ring-4 focus:ring-violet-50`;


  function handlePersonalData(data) {
    const body = {
      fullName: data.fullName,
      major: data.major,
      bio: data.bio,
      jobTitle: data.jobTitle,
      experienceLevel: data.experienceLevel,
      phone: data.phone,
      location: data.location,
       careerInterests: data.careerInterests || [],
     skills: data.skills.map((skill) => skill.value.trim()),
    };

   mutate(body);

  }


const newSkillRef = useRef(null);

function handleAddSkill() {
  const value = newSkillRef.current?.value.trim();

  if (!value) return;

  const currentSkills = getValues("skills") || [];

  const alreadyExists = currentSkills.some(
    (skill) =>
      skill.value?.trim().toLowerCase() === value.toLowerCase()
  );

  if (alreadyExists) {
    toast.error("This skill already exists.");
    return;
  }

  addSkill({ value });

  newSkillRef.current.value = "";
}
  return (
    <div className="min-h-screen bg-slate-50/70 px-4 py-8 sm:px-7 lg:px-10">
      <div className="mx-auto max-w-5xl space-y-8">

        {/* Page Heading */}
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
            Profile Settings
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Manage your personal information, skills and career preferences.
          </p>
        </div>

        {/* Profile Header */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="h-2 bg-gradient-to-r from-blue-500 via-violet-500 to-purple-600" />

          <div className="flex flex-wrap items-center justify-between gap-5 p-6 sm:p-8">
            <div className="flex items-center gap-4">
             <ProfilePhotoCom
           image={profileData?.results?.profileImage}
            alt={`${profileData?.results?.fullName} avatar`}
           className="size-[68px] rounded-2xl object-cover shadow-lg shadow-violet-100"
>
             Change Photo
           </ProfilePhotoCom>

              <div>
                <h2 className="text-lg font-bold text-slate-900">
                 {profileData?.results?.fullName}
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  {formatMajor(profileData?.results?.major)}
                </p>
                <span className="mt-2 inline-flex rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-600">
                   {formatExperience(profileData?.results?.experienceLevel)}
                </span>
              </div>
            </div>

            {/* <button
              type="button"
              className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-violet-300 hover:bg-violet-50 hover:text-violet-600"
            >
              Change Photo
            </button> */}
          </div>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit(handlePersonalData)}
          className="space-y-7"
        >

          {/* Personal Information */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-7 flex items-center gap-3 border-b border-slate-100 pb-5">
              <div className="flex size-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <FiBriefcase size={19} />
              </div>

              <div>
                <h2 className="font-bold text-slate-900">
                  Personal Information
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Your basic account and professional details
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-x-6 gap-y-6 md:grid-cols-2">

              {/* Full Name */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Full Name
                </label>
                <input
                  {...register("fullName")}
                  placeholder="Ahmed Hassan"
                  className={getInputClass(errors.fullName)}
                />
                {errors.fullName && (
                  <ErrorMessage msg={errors.fullName.message} />
                )}
              </div>

              {/* Email */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Email Address
                </label>
                <input
                  type="email"
                  {...register("email")}
                  placeholder="ahmed@example.com"
                  className={getInputClass(errors.email)}
                />
                {errors.email && (
                  <ErrorMessage msg={errors.email.message} />
                )}
              </div>

              {/* Phone */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Phone Number
                </label>
                <input
                  {...register("phone")}
                  placeholder="059XXXXXXX"
                  className={getInputClass(errors.phone)}
                />
                {errors.phone && (
                  <ErrorMessage msg={errors.phone.message} />
                )}
              </div>

              {/* Location */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Location
                </label>
                <input
                  {...register("location")}
                  placeholder="Gaza, Palestine"
                  className={getInputClass(errors.location)}
                />
                {errors.location && (
                  <ErrorMessage msg={errors.location.message} />
                )}
              </div>

              {/* Bio */}
              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Professional Bio
                </label>
                <textarea
                  {...register("bio")}
                  rows={4}
                  placeholder="Tell us about yourself and your professional background..."
                  className={getTextareaClass(errors.bio)}
                />
                {errors.bio && (
                  <ErrorMessage msg={errors.bio.message} />
                )}
              </div>
            </div>
          </section>

          {/* Professional Information */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-7 flex items-center gap-3 border-b border-slate-100 pb-5">
              <div className="flex size-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                <FiTarget size={19} />
              </div>

              <div>
                <h2 className="font-bold text-slate-900">
                  Professional Details
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Your education and current career position
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

              {/* Job Title */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Job Title
                </label>
                <input
                  {...register("jobTitle")}
                  placeholder="Backend Developer"
                  className={getInputClass(errors.jobTitle)}
                />
                {errors.jobTitle && (
                  <ErrorMessage msg={errors.jobTitle.message} />
                )}
              </div>

              {/* Major */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Major / Field of Study
                </label>
                <select
                  {...register("major")}
                  className={getInputClass(errors.major)}
                >
                   <option value="frontend">Front-End Developer</option>
            <option value="backend">Back-End Developer</option>
            <option value="fullstack">Full-Stack Developer</option>
             <option value="uiux">UI/UX Designer</option>
            <option value="mobileapp">Mobile App Developer</option>
            <option value="dataanalyst">Data Analyst</option>
            <option value="aiml">AI/Machine Learning Engineer</option>
            <option value="cybersecurity">Cybersecurity</option>
            <option value="softwareengineer">Software Engineer</option>
            <option value="other">Other</option>
                </select>
                {errors.major && (
                  <ErrorMessage msg={errors.major.message} />
                )}
              </div>

              {/* Experience Level */}
              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Experience Level
                </label>
                <select
                  {...register("experienceLevel")}
                  className={getInputClass(errors.experienceLevel)}
                >
                  <option value="">Select your level</option>
                  <option value="student">Student</option>
                  <option value="freshgraduate">Fresh Graduate</option>
                  <option value="junior">Junior</option>
                  <option value="midlevel">Mid Level</option>
                </select>
                {errors.experienceLevel && (
                  <ErrorMessage msg={errors.experienceLevel.message} />
                )}
              </div>
            </div>
          </section>

          {/* Skills */}
         <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
  {/* Header */}
  <div className="mb-7 flex items-center justify-between gap-3 border-b border-slate-100 pb-5">
    <div className="flex items-center gap-3">
      <div className="flex size-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
        <FiCode size={19} />
      </div>

      <div>
        <h2 className="font-bold text-slate-900">
          Skills & Expertise
        </h2>
        <p className="mt-1 text-xs text-slate-500">
          Highlight your technical skills
        </p>
      </div>
    </div>

    <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-600">
      {skillFields.length} Skills
    </span>
  </div>

  {/* Skills List */}
  <div className="flex flex-wrap items-start gap-2.5">
    {skillFields.map((skill, index) => (
      <div key={skill.id} className="flex flex-col gap-1">
        <div
          className={`group flex items-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-semibold transition ${
            errors.skills?.[index]?.value
              ? "border-red-300 bg-red-50 text-red-600"
              : "border-violet-100 bg-violet-50/70 text-violet-700 hover:border-violet-200 hover:bg-violet-50"
          }`}
        >
          <input
            {...register(`skills.${index}.value`)}
            className="w-24 min-w-0 bg-transparent text-sm font-semibold outline-none"
          />

          <button
            type="button"
            onClick={() => removeSkill(index)}
            className="rounded-md p-0.5 text-violet-400 transition hover:bg-red-100 hover:text-red-500"
            aria-label={`Remove skill ${index + 1}`}
          >
            <FiX size={15} />
          </button>
        </div>

        {errors.skills?.[index]?.value && (
          <ErrorMessage
            msg={errors.skills[index].value.message}
          />
        )}
      </div>
    ))}

    {/* Empty State */}
    {skillFields.length === 0 && (
      <p className="text-sm text-slate-400">
        No skills added yet. Add your first skill.
      </p>
    )}
  </div>

 {/* Add Skill */}
<div className="mt-6 flex flex-col gap-2 sm:flex-row">
  <input
    ref={newSkillRef}
    type="text"
    placeholder="e.g. React, Python, Docker..."
    onKeyDown={(e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        handleAddSkill();
      }
    }}
    className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:bg-white focus:ring-2 focus:ring-violet-100 sm:flex-1"
  />

  <button
    type="button"
    onClick={handleAddSkill}
    className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-violet-700"
  >
    <FiPlus size={16} />
    Add Skill
  </button>
</div>

  {/* General Skills Error */}
  {errors.skills?.message && (
    <div className="mt-2">
      <ErrorMessage msg={errors.skills.message} />
    </div>
  )}
</section>

          {/* Career Interests */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-7 flex items-center gap-3 border-b border-slate-100 pb-5">
              <div className="flex size-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <FiTarget size={19} />
              </div>

              <div>
                <h2 className="font-bold text-slate-900">
                  Career Interests
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Select the fields you are interested in pursuing
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
           {[
  "Backend Development",
  "Frontend Development",
  "Web Development",
  "Mobile Development",
  "Data Analysis",
  "AI & Machine Learning",
  "Cybersecurity",
  "UI/UX Design",
].map((interest) => {
  const selected = careerInterests.includes(interest);

  return (
    <button
      key={interest}
      type="button"
      onClick={() => {
        const current = getValues("careerInterests") || [];

        const updated = current.includes(interest)
          ? current.filter((item) => item !== interest)
          : [...current, interest];

        setValue("careerInterests", updated, {
          shouldDirty: true,
          shouldValidate: true,
          shouldTouch: true,
        });
      }}
      className={`rounded-xl border px-4 py-3 text-sm font-semibold transition ${
        selected
          ? "border-violet-300 bg-violet-50 text-violet-700 shadow-sm"
          : "border-slate-200 bg-white text-slate-600 hover:border-violet-300 hover:bg-violet-50/50"
      }`}
    >
      {selected && (
        <span className="mr-2 text-violet-600">✓</span>
      )}
      {interest}
    </button>
  );
})}
            </div>

            {errors.careerInterests && (
              <ErrorMessage msg={errors.careerInterests.message} />
            )}

            <p className="mt-5 text-xs text-slate-400">
              You can select multiple career interests.
            </p>
          </section>

          {/* Save Changes */}
          <div className="flex flex-col-reverse items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:px-8">
            <p className="text-center text-xs text-slate-400 sm:text-left">
              Make sure your information is up to date.
            </p>

            <button
              type="submit"
              disabled = {isSaving}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 px-8 text-sm font-bold text-white shadow-lg shadow-violet-100 transition hover:-translate-y-0.5 hover:shadow-xl sm:w-auto disabled:opacity-50"
            >
              <FiSave size={18} />
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
