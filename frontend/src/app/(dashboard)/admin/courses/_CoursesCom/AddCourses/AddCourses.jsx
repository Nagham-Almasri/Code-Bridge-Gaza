
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm, useFieldArray } from "react-hook-form";
import {
  FiArrowLeft,
  FiBookOpen,
  FiLink,
  FiPlus,
  FiTrash2,
} from "react-icons/fi";
import { QueryClient, useMutation, useQueryClient } from "@tanstack/react-query";
import { addCourse } from "@/app/apis/courses/addCourse.action";
import { unwrapAction } from "@/utilities/actionResult";
import { toast } from "react-toastify";

export default function AddCourse() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      title: "",
      category: "",
      level: "beginner",
      technology: "",
      courseLinks: [{ url: "" }],
      description: "",
      durationHours: "",
      provider: "",
    },
  });

  // Dynamic Course Links
  const {
    fields: courseLinks,
    append,
    remove,
  } = useFieldArray({
    control,
    name: "courseLinks",
  });

  const addCourseLink = () => {
    append({ url: "" });
  };
    const queryClient = useQueryClient();
const { mutate, isPending } = useMutation({
  mutationFn: unwrapAction(addCourse),

  onSuccess: () => {
    toast.success("Course added successfully");
    queryClient.invalidateQueries({ queryKey: ["adminCourses"] });
    queryClient.invalidateQueries({ queryKey: ["adminDashboard"] });

    router.push("/admin/courses");
  },

  onError: (error) => {
    toast.error(error.message || "An error occurred");
  },
});
function handleAddCourse(data){
  mutate(data);
}

  const errorStyle = "mt-2 text-sm text-red-500";

  return (
    <div className="mx-auto w-full max-w-[1400px]">

      {/* Back Navigation */}
      <Link
        href="/admin/courses"
        className="mb-7 inline-flex items-center gap-3 text-md font-semibold text-indigo-600 transition hover:text-violet-700"
      >
        <FiArrowLeft className="text-xl" />
        Back to Courses Management
      </Link>

      {/* Main Card */}
      <div className="overflow-hidden rounded-[30px] border border-slate-100 bg-white shadow-[0_15px_45px_rgba(40,55,120,0.08)]">

        {/* Hero Header */}
        <div className="relative overflow-hidden bg-gradient-to-r from-[#29459A] to-[#6430A8] px-5 py-12 text-white md:px-12 md:py-12">

          <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-white/[0.06]" />
          <div className="pointer-events-none absolute -bottom-44 left-1/3 h-80 w-80 rounded-full bg-white/[0.06]" />

          <div className="relative z-10 flex items-center gap-6">
            <div className="mb-5 flex size-14 md:size-16 items-center justify-center rounded-sm md:rounded-xl bg-white/15 text-xl shadow-inner">
              <FiBookOpen />
            </div>

      <div>
              <h1 className="text-2xl font-extrabold tracking-tight md:text-3xl">
              Add Course
            </h1>

            <p className="mt-3 text-base text-white/75 md:text-lg">
              Publish course content for CodeBridge Gaza developers.
            </p>
      </div>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(handleAddCourse)} noValidate>

          <div className="space-y-9 px-6 py-9 md:px-12 md:py-12">

            {/* Title & Category */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

              <div>
                <label className="mb-3 block text-base font-semibold text-slate-900">Course Title</label>

                <input
                  type="text"
                  placeholder="Enter course title"
                  className=  "h-[58px] w-full rounded-[20px] border border-[#DCE3F2] bg-white px-5 text-base text-slate-800 outline-none transition placeholder:text-[#94A3B8] focus:border-violet-400 focus:ring-2 focus:ring-violet-100"

                  {...register("title", {
                    required: "Course title is required",
                    minLength: {
                      value: 3,
                      message: "Title must be at least 3 characters",
                    },
                  })}
                />

                {errors.title && (
                  <p className={errorStyle}>{errors.title.message}</p>
                )}
              </div>

              <div>
                <label className="mb-3 block text-base font-semibold text-slate-900">Course Category</label>

                <input
                  type="text"
                  placeholder="e.g. Web Development"
                  className=    "h-[58px] w-full rounded-[20px] border border-[#DCE3F2] bg-white px-5 text-base text-slate-800 outline-none transition placeholder:text-[#94A3B8] focus:border-violet-400 focus:ring-2 focus:ring-violet-100"

                  {...register("category", {
                    required: "Course category is required",
                  })}
                />

                {errors.category && (
                  <p className={errorStyle}>{errors.category.message}</p>
                )}
              </div>

            </div>

            {/* Description */}
            <div>
              <label className="mb-3 block text-base font-semibold text-slate-900">Course Description</label>

              <textarea
                rows={5}
                placeholder="Describe the course and learning outcomes"
                className="min-h-[145px] w-full resize-y rounded-[20px] border border-[#DCE3F2] bg-white px-5 py-5 text-base text-slate-800 outline-none transition placeholder:text-[#94A3B8] focus:border-violet-400 focus:ring-2 focus:ring-violet-100"
                {...register("description", {
                  required: "Course description is required",
                  minLength: {
                    value: 10,
                    message: "Description must be at least 10 characters",
                  },
                })}
              />

              {errors.description && (
                <p className={errorStyle}>
                  {errors.description.message}
                </p>
              )}
            </div>

            {/* Technology & Level */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

              <div>
                <label className="mb-3 block text-base font-semibold text-slate-900">Technology</label>

                <input
                  type="text"
                  placeholder="e.g. HTML and CSS"
                  className=    "h-[58px] w-full rounded-[20px] border border-[#DCE3F2] bg-white px-5 text-base text-slate-800 outline-none transition placeholder:text-[#94A3B8] focus:border-violet-400 focus:ring-2 focus:ring-violet-100"

                  {...register("technology", {
                    required: "Technology is required",
                  })}
                />

                {errors.technology && (
                  <p className={errorStyle}>
                    {errors.technology.message}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-3 block text-base font-semibold text-slate-900">Difficulty Level</label>

                <select
                  className=    "h-[58px] w-full rounded-[20px] border border-[#DCE3F2] bg-white px-5 text-base text-slate-800 outline-none transition placeholder:text-[#94A3B8] focus:border-violet-400 focus:ring-2 focus:ring-violet-100"

                  {...register("level", {
                    required: "Difficulty level is required",
                  })}
                >
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
              </div>

            </div>

            {/* Provider & Duration */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

              <div>
                <label className="mb-3 block text-base font-semibold text-slate-900">Course Provider</label>

                <input
                  type="text"
                  placeholder="e.g. freeCodeCamp"
                  className=    "h-[58px] w-full rounded-[20px] border border-[#DCE3F2] bg-white px-5 text-base text-slate-800 outline-none transition placeholder:text-[#94A3B8] focus:border-violet-400 focus:ring-2 focus:ring-violet-100"

                  {...register("provider", {
                    required: "Course provider is required",
                  })}
                />

                {errors.provider && (
                  <p className={errorStyle}>
                    {errors.provider.message}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-3 block text-base font-semibold text-slate-900">Duration (Hours)</label>

                <input
                  type="number"
                  min="1"
                  placeholder="e.g. 12"
                  className=    "h-[58px] w-full rounded-[20px] border border-[#DCE3F2] bg-white px-5 text-base text-slate-800 outline-none transition placeholder:text-[#94A3B8] focus:border-violet-400 focus:ring-2 focus:ring-violet-100"

                  {...register("durationHours", {
                    required: "Course duration is required",
                    valueAsNumber: true,
                    min: {
                      value: 1,
                      message: "Duration must be at least 1 hour",
                    },
                    validate: (value) =>
                      Number.isFinite(value) ||
                      "Please enter a valid duration",
                  })}
                />

                {errors.durationHours && (
                  <p className={errorStyle}>
                    {errors.durationHours.message}
                  </p>
                )}
              </div>

            </div>

            {/* Course Links */}
            <div className="rounded-[24px] border border-[#E3E9F5] bg-[#F8FAFD] p-5 md:p-7">

              <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Course Links
                  </h2>

                  <p className="mt-2 text-base text-slate-500">
                    Add links to the course resources.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={addCourseLink}
                  className="inline-flex h-[54px] items-center justify-center gap-3 rounded-[20px] border border-indigo-500 bg-white px-6 font-semibold text-indigo-600 transition hover:bg-indigo-50"
                >
                  <FiPlus className="text-xl" />
                  Add Link
                </button>

              </div>

              <div className="space-y-4">

                {courseLinks.map((link, index) => (
                  <div
                    key={link.id}
                    className="rounded-[22px] border border-[#E3E9F5] bg-white p-5"
                  >

                    <div className="grid grid-cols-2 items-end justify-between gap-7 ">

                      <div >
                        <label className="mb-3 block text-base font-semibold text-slate-900">
                          Course URL {index + 1}
                        </label>

                        <div className="relative">
                          <FiLink className="absolute left-5 top-1/2 -translate-y-1/2 text-lg text-slate-400" />

                          <input
                            type="url"
                            placeholder="https://..."
                            className=  "h-[58px] w-full rounded-[20px] border border-[#DCE3F2] bg-white px-5 pl-14 text-base text-slate-800 outline-none transition placeholder:text-[#94A3B8] focus:border-violet-400 focus:ring-2 focus:ring-violet-100"

                            {...register(`courseLinks.${index}.url`, {
                              required: "Course URL is required",
                              pattern: {
                                value: /^https?:\/\/.+/i,
                                message: "Please enter a valid URL",
                              },
                            })}
                          />
                        </div>

                        {errors.courseLinks?.[index]?.url && (
                          <p className={errorStyle}>
                            {errors.courseLinks[index].url.message}
                          </p>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => remove(index)}
                        title="Remove Link"
                        disabled={courseLinks.length === 1}
                        className="flex h-[54px] w-12 items-center justify-center rounded-xl text-red-400 transition hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-30"
                      >
                        <FiTrash2 className="text-xl" />
                      </button>

                    </div>

                  </div>
                ))}

              </div>
            </div>

            {/* Footer Actions */}
            <div className="flex flex-col-reverse items-stretch justify-end gap-4 border-t border-slate-100 pt-8 sm:flex-row sm:items-center">

              <button
                type="button"
                onClick={() => router.push("/admin/courses")}
                className="h-[58px] rounded-[20px] border border-[#D5DDEA] bg-white px-9 font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Cancel
              </button>

     <button type="submit" disabled={isPending}  
className="h-[58px] rounded-[20px] bg-gradient-to-r from-blue-500 to-violet-600 px-9 font-bold text-white shadow-lg shadow-violet-200/70 transition hover:scale-[1.01] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60">
  {isPending ? "Publishing..." : "Publish Course"}
</button>

            </div>

          </div>
        </form>

      </div>
    </div>
  );
}
