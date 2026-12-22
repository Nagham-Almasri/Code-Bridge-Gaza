
"use client";

import { handleCVData } from "@/app/apis/cv/cvData.action";
import { unwrapAction } from "@/utilities/actionResult";
import {
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import React, { useEffect, useRef } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { FiBookOpen, FiPlus, FiBriefcase, FiTrash2 } from "react-icons/fi";
import { toast } from "react-toastify";

export default function CVDataInputs() {
  const router = useRouter();
  const queryClient = useQueryClient();
  // previous data
const {
  data: cvResponse,
  isLoading,
  isError,
  error,
} = useQuery({
  queryKey: ["cv"],

  queryFn: async () => {
    const response = await fetch("/api/user/cv", {
      cache: "no-store",
    });

    const payload = await response.json();

    if (!response.ok) {
      throw new Error(
        payload?.message || "Failed to fetch CV data"
      );
    }

    return payload;
  },

  refetchOnMount: "always",
});

const cv = cvResponse?.results;


  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      professionalSummary: "",
      education: [
        {
          university: "",
          degree: "",
          startDate: "",
          endDate: "",
          gpa: "",
        },
      ],
      experience: [
        {
          jobTitle: "",
          company: "",
          duration: "",
          location: "",
          description: "",
        },
      ],
      languages: [
        {
          language: "",
          proficiency: "",
        },
      ],
    },
  });
  // get previous data
const hasReset = useRef(false);

useEffect(() => {
  if (!cvResponse?.results || hasReset.current) return;

  const cv = cvResponse.results;

  const formatDate = (date) => {
    if (!date) return "";
    const parsedDate = new Date(date);

    return Number.isNaN(parsedDate.getTime())
      ? ""
      : parsedDate.toISOString().slice(0, 10);
  };

  reset({
    professionalSummary: cv.professionalSummary || "",

    education: cv.education?.length
      ? cv.education.map((item) => ({
          university: item.university || "",
          degree: item.degree || "",
          startDate: formatDate(item.startDate),
          endDate: formatDate(item.endDate),
          gpa: item.gpa || "",
        }))
      : [{ university: "", degree: "", startDate: "", endDate: "", gpa: "" }],

    experience: cv.experience?.length
      ? cv.experience.map((item) => ({
          jobTitle: item.jobTitle || "",
          company: item.company || "",
          duration: item.duration || "",
          location: item.location || "",
          description: item.description || "",
        }))
      : [{ jobTitle: "", company: "", duration: "", location: "", description: "" }],

    languages: cv.languages?.length
      ? cv.languages.map((item) => ({
          language: item.language || "",
          proficiency: item.proficiency || "",
        }))
      : [{ language: "", proficiency: "" }],
  });

  hasReset.current = true;
}, [cvResponse, reset]);

 
  const {
    fields: experienceFields,
    append: appendExperience,
    remove: removeExperience,
  } = useFieldArray({
    control,
    name: "experience",
  });

  // Education fields
  const {
    fields: educationFields,
    append: appendEducation,
    remove: removeEducation,
  } = useFieldArray({
    control,
    name: "education",
  });

  // Languages fields
  const {
    fields: languageFields,
    append: appendLanguage,
    remove: removeLanguage,
  } = useFieldArray({
    control,
    name: "languages",
  });



async function handleData(data) {
  try {
    const payload = await unwrapAction(handleCVData)(data);

    if (payload?.success === false) {
      throw new Error(
        payload?.message || "Failed to save CV"
      );
    }

    await queryClient.invalidateQueries({
      queryKey: ["cv"],
    });

    await queryClient.invalidateQueries({
      queryKey: ["userProfile"],
    });

    toast.success(
      payload?.message || "CV saved successfully",
      {
        position: "top-right",
      }
    );

    router.push("/cv-generator/cv-preview");

  } catch (error) {
    toast.error(
      error?.message || "Failed to save CV"
    );
  }
}
  const inputClass =
    "h-13 w-full rounded-xl border border-slate-200 px-5 text-[14px] text-slate-900 outline-none transition focus:border-violet-400";

  const textareaClass =
    "w-full resize-none rounded-xl border border-slate-200 px-5 py-4 text-[14px] leading-7 text-slate-900 outline-none transition focus:border-violet-400";

  return (
    <form onSubmit={handleSubmit(handleData)} className="space-y-8">

      {/* Professional Summary & Experience */}

      <section className="rounded-[24px] border border-slate-200 bg-white p-8 shadow-sm">

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <FiBriefcase className="text-[22px] text-violet-600" />
            <h2 className="text-[20px] font-extrabold text-slate-950">
              Work Experience
            </h2>
          </div>

          <button
            type="button"
            onClick={() =>
              appendExperience({
                jobTitle: "",
                company: "",
                duration: "",
                location: "",
                description: "",
              })
            }
            className="flex items-center gap-2 text-[14px] font-semibold text-violet-600 hover:text-violet-700"
          >
            <FiPlus />
            Add Experience
          </button>
        </div>

        {/* Professional Summary */}

        <div className="mb-6">
          <label className="mb-2 block text-[14px] font-semibold text-slate-900">
            Professional Summary
          </label>

          <textarea
            {...register("professionalSummary")}
            rows={5}
            placeholder="Write your professional summary..."
            className={textareaClass}
          />
        </div>

        {/* Experience Fields */}

        <div className="space-y-5">
          {experienceFields.map((field, index) => (
            <div
              key={field.id}
              className="rounded-[18px] border border-slate-200 p-5"
            >
              <div className="mb-5 flex justify-between">
                <h3 className="font-bold text-slate-800">
                  Experience {index + 1}
                </h3>

                {experienceFields.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeExperience(index)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <FiTrash2 />
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                <input
                  {...register(`experience.${index}.jobTitle`)}
                  placeholder="Job Title"
                  className={inputClass}
                />

                <input
                  {...register(`experience.${index}.company`)}
                  placeholder="Company"
                  className={inputClass}
                />

                <input
                  {...register(`experience.${index}.duration`)}
                  placeholder="Duration (e.g. 3 months)"
                  className={inputClass}
                />

                <input
                  {...register(`experience.${index}.location`)}
                  placeholder="Location"
                  className={inputClass}
                />

                <textarea
                  {...register(`experience.${index}.description`)}
                  placeholder="Describe your responsibilities and achievements..."
                  rows={4}
                  className={`${textareaClass} md:col-span-2`}
                />

              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}

      <section className="rounded-[24px] border border-slate-200 bg-white p-8 shadow-sm">

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <FiBookOpen className="text-[22px] text-blue-600" />
            <h2 className="text-[20px] font-extrabold text-slate-950">
              Education
            </h2>
          </div>

          <button
            type="button"
            onClick={() =>
              appendEducation({
                university: "",
                degree: "",
                startDate: "",
                endDate: "",
                gpa: "",
              })
            }
            className="flex items-center gap-2 text-[14px] font-semibold text-violet-600 hover:text-violet-700"
          >
            <FiPlus />
            Add Education
          </button>
        </div>

        <div className="space-y-5">
          {educationFields.map((field, index) => (
            <div
              key={field.id}
              className="rounded-[18px] border border-slate-200 p-5"
            >
              <div className="mb-5 flex justify-between">
                <h3 className="font-bold text-slate-800">
                  Education {index + 1}
                </h3>

                {educationFields.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeEducation(index)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <FiTrash2 />
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                <input
                  {...register(`education.${index}.degree`)}
                  placeholder="Degree"
                  className={inputClass}
                />

                <input
                  {...register(`education.${index}.university`)}
                  placeholder="University"
                  className={inputClass}
                />

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Start Date
                  </label>
                  <input
                    type="date"
                    {...register(`education.${index}.startDate`)}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    End Date
                  </label>
                  <input
                    type="date"
                    {...register(`education.${index}.endDate`)}
                    className={inputClass}
                  />
                </div>

                <input
                  {...register(`education.${index}.gpa`)}
                  placeholder="GPA"
                  className={inputClass}
                />

              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Languages */}

      <section className="rounded-[24px] border border-slate-200 bg-white p-8 shadow-sm">

        <div className="mb-8 flex justify-between items-center">
          <h2 className="text-[20px] font-extrabold text-slate-950">
            Languages
          </h2>

          <button
            type="button"
            onClick={() =>
              appendLanguage({
                language: "",
                proficiency: "",
              })
            }
            className="flex items-center gap-2 text-[14px] font-semibold text-violet-600"
          >
            <FiPlus />
            Add Language
          </button>
        </div>

        <div className="space-y-5">
          {languageFields.map((field, index) => (
            <div key={field.id} className="flex flex-wrap gap-4">

              <input
                {...register(`languages.${index}.language`)}
                placeholder="Language"
                className={`${inputClass} flex-1`}
              />

              <select
                {...register(`languages.${index}.proficiency`)}
                className={`${inputClass} flex-1`}
              >
                <option value="">Select Proficiency</option>
                <option value="Native">Native</option>
                <option value="Fluent">Fluent</option>
                <option value="Advanced">Advanced</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Beginner">Beginner</option>
              </select>

              {languageFields.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeLanguage(index)}
                  className="text-red-500"
                >
                  <FiTrash2 />
                </button>
              )}

            </div>
          ))}
        </div>
      </section>

      {/* Submit */}

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={isSubmitting}
           className="inline-flex w-full h-14 items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 px-8 text-[16px] font-bold text-white shadow-lg shadow-violet-200 transition hover:scale-[1.02] hover:shadow-xl"
         >
          {isSubmitting ? "Saving..." : "Save CV"}
        </button>
      </div>

    </form>
  );
}
