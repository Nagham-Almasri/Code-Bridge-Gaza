
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FiArrowLeft,
  FiBookOpen,
  FiImage,
  FiLink,
  FiPlus,
  FiTrash2,
} from "react-icons/fi";
import { useFieldArray, useForm } from "react-hook-form";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { editCourse } from "@/app/apis/courses/editCourse.action";
import { unwrapAction } from "@/utilities/actionResult";
import { uploadCourseImage } from "@/app/apis/courses/uploadCourseImg.action";
import { EditCourseSkeleton } from "../CoursesSkeleton/EditCourseSkeleton";
import StatesHandler from "@/app/_Components/StatesHandler/StatesHandler";


export default function EditCourse({ id }) {
  const router = useRouter();
  const queryClient = useQueryClient();

  const [thumbnail, setThumbnail] = useState(null);
   const {
      data: course,
      isLoading,
      isError,
    } = useQuery({
      queryKey: ["courseDetails", id],
      queryFn: async () => {
        const response = await fetch(`/api/admin/courses/${id}`);
  
        if (!response.ok) {
          throw new Error("Failed to fetch course details");
        }
  
        const payload = await response.json();
        return payload.results;
      },
      enabled: !!id,
    });

// The saved course, in the shape the form uses. Passing it as `values`
// fills every field once the course has loaded.
const courseValues = course
  ? {
      title: course.title || "",
      category: course.category || "",
      level: course.level || "beginner",
      technology: course.technology || "",
      courseLinks: course.courseLinks?.length
        ? course.courseLinks.map((link) => ({ url: link.url || "" }))
        : [{ url: "" }],
      description: course.description || "",
      durationHours: course.durationHours ?? "",
      provider: course.provider || "",
    }
  : undefined;

const {
  register,
  control,
  handleSubmit,
  formState: { errors },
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
  values: courseValues,
});

  const { fields, append, remove } = useFieldArray({
    control,
    name: "courseLinks",
  });

  const { mutate, isPending } = useMutation({
    mutationFn: (data) => unwrapAction(editCourse)(id, data),

    onSuccess: () => {
      toast.success("Course updated successfully!");

      queryClient.invalidateQueries({
        queryKey: ["adminCourses"],
      });

      queryClient.invalidateQueries({
        queryKey: ["courseDetails", id],
      });

      router.push(`/admin/courses/${id}`);
    },

    onError: (error) => {
      toast.error(error.message || "Failed to update course");
    },
  });
  const { mutate: uploadImage, isPending: isUploadingImage } =
  useMutation({
    mutationFn: (image) => unwrapAction(uploadCourseImage)(id, image),

    onSuccess: () => {
      toast.success("Course image uploaded successfully!");

      queryClient.invalidateQueries({
        queryKey: ["courseDetails", id],
      });

      setThumbnail(null);
    },

    onError: (error) => {
      toast.error(error.message || "Failed to upload course image");
    },
  });

  const inputStyle =
    "h-[58px] w-full rounded-[20px] border border-[#DCE3F2] bg-white px-5 text-base text-slate-800 outline-none transition placeholder:text-[#94A3B8] focus:border-violet-400 focus:ring-2 focus:ring-violet-100";

  const labelStyle =
    "mb-3 block text-base font-semibold text-slate-900";

  const handleThumbnailChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      toast.error("Image size must not exceed 2MB.");
      e.target.value = "";
      return;
    }

    setThumbnail(file);
  };

  const handleCancel = () => {
    router.push(`/admin/courses/${id}`);
  };

const onSubmit = (data) => {
  const formattedData = {
    ...data,
    durationHours: Number(data.durationHours),
  };

  mutate(formattedData, {
    onSuccess: () => {
      if (thumbnail) {
        uploadImage(thumbnail);
      } else {
        router.push(`/admin/courses/${id}`);
      }
    },
  });
};

const isSaving = isPending || isUploadingImage;
if (isLoading || isError || !course) {
  return (
    <StatesHandler
      type={
        isLoading
          ? "loading"
          : isError || !course
            ? "error"
            : "empty"
      }
      title="Failed to load course"
      description="We couldn't load this course. Please try again."
      skeleton={<EditCourseSkeleton />}
      action={
        <button
          onClick={() => router.back()}
          className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700"
        >
          Go Back
        </button>
      }
    />
  );
}
  return (
    <div className="mx-auto w-full max-w-[1400px]">
      {/* Back Navigation */}
      <Link
        href="/admin/courses"
        className="mb-7 inline-flex items-center gap-3 text-lg font-semibold text-indigo-600 transition hover:text-violet-700"
      >
        <FiArrowLeft className="text-xl" />
        Back to Courses Management
      </Link>

      {/* Main Card */}
      <div className="overflow-hidden rounded-[30px] border border-slate-100 bg-white shadow-[0_15px_45px_rgba(40,55,120,0.08)]">
        {/* Hero Header */}
        <div className="relative overflow-hidden bg-gradient-to-r from-[#29459A] to-[#6430A8] px-8 py-12 text-white md:px-12 md:py-12">
          <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-white/[0.06]" />
          <div className="pointer-events-none absolute -bottom-44 left-1/3 h-80 w-80 rounded-full bg-white/[0.06]" />

          <div className="relative z-10">
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-[22px] bg-white/15 text-3xl shadow-inner">
              <FiBookOpen />
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl">
              Edit Course
            </h1>

            <p className="mt-3 text-base text-white/75 md:text-lg">
              Update course content for CodeBridge Gaza developers.
            </p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="space-y-9 px-6 py-9 md:px-12 md:py-12">
            {/* Course Title & Category */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div>
                <label className={labelStyle}>Course Title</label>
                <input
                  type="text"
                  {...register("title", {
                    required: "Course title is required",
                  })}
                  className={inputStyle}
                  placeholder="Enter course title"
                />
                {errors.title && (
                  <p className="mt-2 text-sm text-red-500">
                    {errors.title.message}
                  </p>
                )}
              </div>

              <div>
                <label className={labelStyle}>Course Category</label>
                <input
                  type="text"
                  {...register("category", {
                    required: "Course category is required",
                  })}
                  className={inputStyle}
                  placeholder="Enter course category"
                />
                {errors.category && (
                  <p className="mt-2 text-sm text-red-500">
                    {errors.category.message}
                  </p>
                )}
              </div>
            </div>

            {/* Description */}
            <div>
              <label className={labelStyle}>Course Description</label>
              <textarea
                rows={5}
                {...register("description", {
                  required: "Course description is required",
                })}
                className="min-h-[145px] w-full resize-y rounded-[20px] border border-[#DCE3F2] bg-white px-5 py-5 text-base text-slate-800 outline-none transition focus:border-violet-400 focus:ring-2 focus:ring-violet-100"
                placeholder="Describe the course..."
              />
              {errors.description && (
                <p className="mt-2 text-sm text-red-500">
                  {errors.description.message}
                </p>
              )}
            </div>

            {/* Technology & Level */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div>
                <label className={labelStyle}>Technology</label>
                <input
                  type="text"
                  {...register("technology", {
                    required: "Technology is required",
                  })}
                  className={inputStyle}
                  placeholder="e.g. React, Python, SQL"
                />
                {errors.technology && (
                  <p className="mt-2 text-sm text-red-500">
                    {errors.technology.message}
                  </p>
                )}
              </div>

              <div>
                <label className={labelStyle}>Difficulty Level</label>
                <select
                  {...register("level", {
                    required: "Level is required",
                  })}
                  className={inputStyle}
                >
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
                {errors.level && (
                  <p className="mt-2 text-sm text-red-500">
                    {errors.level.message}
                  </p>
                )}
              </div>
            </div>

            {/* Provider & Duration */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div>
                <label className={labelStyle}>Provider</label>
                <input
                  type="text"
                  {...register("provider", {
                    required: "Provider is required",
                  })}
                  className={inputStyle}
                  placeholder="e.g. freeCodeCamp"
                />
                {errors.provider && (
                  <p className="mt-2 text-sm text-red-500">
                    {errors.provider.message}
                  </p>
                )}
              </div>

              <div>
                <label className={labelStyle}>Duration (Hours)</label>
                <input
                  type="number"
                  min="1"
                  {...register("durationHours", {
                    required: "Duration is required",
                    valueAsNumber: true,
                    min: {
                      value: 1,
                      message: "Duration must be at least 1 hour",
                    },
                  })}
                  className={inputStyle}
                  placeholder="e.g. 12"
                />
                {errors.durationHours && (
                  <p className="mt-2 text-sm text-red-500">
                    {errors.durationHours.message}
                  </p>
                )}
              </div>
            </div>

            {/* Course Links */}
            <div className="rounded-[24px] border border-[#E3E9F5] bg-[#F8FAFD] p-5 md:p-7">
              <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">
                    Course Links
                  </h2>
                  <p className="mt-2 text-base text-slate-500">
                    Add one or more links to the course content.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => append({ url: "" })}
                  className="inline-flex h-[54px] items-center justify-center gap-3 rounded-[20px] border border-indigo-500 bg-white px-6 font-semibold text-indigo-600 transition hover:bg-indigo-50"
                >
                  <FiPlus className="text-xl" />
                  Add Link
                </button>
              </div>

              <div className="space-y-4">
                {fields.map((field, index) => (
                  <div
                    key={field.id}
                    className="flex flex-col gap-4 rounded-[22px] border border-[#E3E9F5] bg-white p-5 sm:flex-row sm:items-end"
                  >
                    <div className="flex-1">
                      <label className={labelStyle}>
                        Course Link {index + 1}
                      </label>

                      <div className="relative">
                        <FiLink className="absolute left-5 top-1/2 -translate-y-1/2 text-xl text-slate-400" />

                        <input
                          type="url"
                          {...register(`courseLinks.${index}.url`, {
                            required: "Course link is required",
                          })}
                          placeholder="https://..."
                          className={`${inputStyle} pl-14`}
                        />
                      </div>

                      {errors.courseLinks?.[index]?.url && (
                        <p className="mt-2 text-sm text-red-500">
                          {errors.courseLinks[index].url.message}
                        </p>
                      )}
                    </div>

                    {fields.length > 1 && (
                      <button
                        type="button"
                        onClick={() => remove(index)}
                        title="Remove Link"
                        className="flex h-[54px] w-12 shrink-0 items-center justify-center rounded-xl text-red-400 transition hover:bg-red-50 hover:text-red-600"
                      >
                        <FiTrash2 className="text-xl" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Thumbnail Upload */}
            <div>
              <label className={labelStyle}>
                Course Thumbnail Upload
              </label>

              <label className="flex h-[58px] cursor-pointer items-center gap-4 rounded-[20px] border border-dashed border-indigo-300 bg-indigo-50/40 px-5 text-indigo-600 transition hover:bg-indigo-50">
                <FiImage className="shrink-0 text-xl" />

                <span className="truncate text-base font-medium">
                  {thumbnail ? thumbnail.name : "Choose course image"}
                </span>

                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleThumbnailChange}
                />
              </label>
            </div>

            {/* Footer Actions */}
            <div className="flex flex-col-reverse items-stretch justify-end gap-4 border-t border-slate-100 pt-8 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={handleCancel}
                className="h-[58px] rounded-[20px] border border-[#D5DDEA] bg-white px-9 font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={isSaving}
                className="h-[58px] rounded-[20px] bg-gradient-to-r from-blue-500 to-violet-600 px-9 font-bold text-white shadow-lg shadow-violet-200/70 transition hover:scale-[1.01] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSaving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
