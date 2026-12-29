"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FiShare2,
  FiEdit,
  FiDownload,
  FiLoader,
} from "react-icons/fi";
import { useMutation, useQuery } from "@tanstack/react-query";
import { pdf } from "@react-pdf/renderer";
import CVDocument from "../CVDocument/CVDocument";
import { uploadCV } from "@/app/apis/cv/uploadcv.action";
import { unwrapAction } from "@/utilities/actionResult";
import { formatMajor } from "@/utilities/labels";
import { toast } from "react-toastify";
import CVPreviewSkeleton from "../CVPreviewSkeleton/CVPreviewSkeleton";
import StatesHandler from "@/app/_Components/StatesHandler/StatesHandler";

export default function CVPreview() {
  const [copied, setCopied] = useState(false);

// get cv data
const {
  data: cvResponse,
  isPending,
  isError,
  refetch,
} = useQuery({
  queryKey: ["cv"],

  queryFn: async () => {
    const res = await fetch("/api/user/cv", {
      cache: "no-store",
    });

    const payload = await res.json();

    if (!res.ok) {
      throw new Error(
        payload?.message || "Failed to fetch CV"
      );
    }

    return payload;
  },

  refetchOnMount: "always",
});

const cv = cvResponse?.results;


//   mutate cv
const uploadMutation = useMutation({
  mutationFn: unwrapAction(uploadCV),


  onError: (error) => {
   
    toast.error(error?.message || "CV upload failed");
  },
});
const [isGenerating, setIsGenerating] = useState(false);

// Builds the PDF of the CV as it is now.
async function buildPdfFile() {
  const blob = await pdf(<CVDocument cvData={cvData} />).toBlob();
  return new File([blob], `${cvData.fullName || "My"}-CV.pdf`, {
    type: "application/pdf",
  });
}

// Uploads the PDF and returns its public link.
async function uploadPdf(file) {
  const formData = new FormData();
  formData.append("file", file);
  const response = await uploadMutation.mutateAsync(formData);
  return response?.results?.pdfUrl;
}

const handleDownload = async () => {
  try {
    setIsGenerating(true);

    const file = await buildPdfFile();

    // Download
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");

    link.href = url;
    link.download = file.name;
    link.click();

    URL.revokeObjectURL(url);

    await uploadPdf(file);

  } catch (error) {
    toast.error(error?.message || "Something went wrong");

  } finally {
    setIsGenerating(false);
  }
};

  // Loading State
  if (isPending) {
    return (
      <StatesHandler
        type="loading"
        skeleton={<CVPreviewSkeleton />}
      />
    );
  }

  // Error State
  if (isError) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center px-4">

        <StatesHandler
          type="error"
          title="Couldn't load your CV"
          description={
            error?.message ||
            "Something went wrong while loading your CV."
          }
          action={
            <button
              type="button"
              onClick={() => refetch()}
              disabled={isFetching}
              className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-700 disabled:opacity-50"
            >
              {isFetching ? "Retrying..." : "Try Again"}
            </button>
          }
        />

      </div>
    );
  }

  // Empty State
  if (!cv) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center px-4">

        <StatesHandler
          type="empty"
          icon={FiFileText}
          title="No CV created yet"
          description="Create your professional CV to preview and download it."
          action={
            <Link
              href="/cv-generator"
              className="inline-flex rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"
            >
              Create Your CV
            </Link>
          }
        />

      </div>
    );
  }


const cvData = {
  fullName: cv.personalInfo?.fullName || "",
  title: formatMajor(cv.personalInfo?.major),
  email: cv.personalInfo?.email || "",

  summary: cv.professionalSummary || "",

  experience: (cv.experience || []).map((item) => ({
    company: item.company,
    jobTitle: item.jobTitle,
    location: item.location,
    duration: item.duration,
    description: item.description
      ? [item.description]
      : [],
  })),

  education: (cv.education || []).map((item) => ({
    university: item.university,
    degree: item.degree,
    startDate: item.startDate
      ? new Date(item.startDate).getFullYear()
      : "",
    endDate: item.endDate
      ? new Date(item.endDate).getFullYear()
      : "",
    gpa: item.gpa,
  })),

  skills: cv.skills || [],

  languages: cv.languages || [],
};
  // Shares a public link to the PDF of the CV. The page link itself is
  // private (it needs a login and shows the viewer their own CV).
  const handleShare = async () => {
    try {
      setIsGenerating(true);

      const pdfUrl = await uploadPdf(await buildPdfFile());

      if (!pdfUrl) {
        toast.error("Unable to create a link to your CV");
        return;
      }

      if (navigator.share) {
        try {
          await navigator.share({ title: "My CV", url: pdfUrl });
          return;
        } catch (error) {
          if (error?.name === "AbortError") return;
        }
      }

      await navigator.clipboard.writeText(pdfUrl);
      setCopied(true);
      toast.success("Link to your CV copied");
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      toast.error(error?.message || "Unable to share your CV");
    } finally {
      setIsGenerating(false);
    }
  };




  return (
    <div className="min-h-screen bg-[#f3f4f6] px-4 py-8">

      {/* Actions */}
      <div className="mx-auto mb-6 flex max-w-[850px] flex-wrap justify-end gap-3">

        <button
          type="button"
          onClick={handleShare}
          disabled={isGenerating || uploadMutation.isPending}
          className="flex h-11 items-center gap-2 rounded-lg border border-gray-300 bg-white px-5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <FiShare2 />
          {copied ? "Copied!" : "Share"}
        </button>

        <Link
          href="/cv-generator"
          className="flex h-11 items-center gap-2 rounded-lg border border-gray-300 bg-white px-5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
        >
          <FiEdit />
          Edit CV
        </Link>

<button
  type="button"
  onClick={handleDownload}
  disabled={isGenerating || uploadMutation.isPending}
  className="flex h-11 items-center gap-2 rounded-lg bg-[#263F91] px-5 text-sm font-semibold text-white transition hover:bg-[#1e3275] disabled:cursor-not-allowed disabled:opacity-60"
>
  {isGenerating || uploadMutation.isPending ? (
    <FiLoader className="animate-spin" />
  ) : (
    <FiDownload />
  )}

  {uploadMutation.isPending
    ? "Uploading CV..."
    : isGenerating
      ? "Preparing PDF..."
      : "Download PDF"}
</button>

      </div>

      {/* CV Paper */}
      <div className="mx-auto w-full max-w-[794px] overflow-hidden bg-white shadow-md">

        <div
          id="cv-content"
          className="min-h-[1123px] px-[65px] py-[70px] text-black"
          style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
        >

          {/* Header */}
          <header className="mb-8">
            <h1 className="mb-1 text-[34px] font-extrabold capitalize leading-tight tracking-tight">
              {cvData.fullName}
            </h1>

            <p className="mb-2 text-[15px] font-medium uppercase tracking-wide">
              {cvData.title}
            </p>

            <div className="flex flex-wrap items-center gap-x-2 text-[11px] font-semibold">
              {cvData.location && <span>{cvData.location}</span>}

              {cvData.phone && (
                <>
                  {cvData.location && <span>|</span>}
                  <span>{cvData.phone}</span>
                </>
              )}

              {cvData.email && (
                <>
                  {(cvData.location || cvData.phone) && <span>|</span>}
                  <span>{cvData.email}</span>
                </>
              )}
            </div>
          </header>

          {/* Summary */}
          {cvData.summary && (
            <section className="mb-7">
              <SectionTitle title="Professional Summary" />

              <p className="text-[12px] leading-[1.65]">
                {cvData.summary}
              </p>
            </section>
          )}

          {/* Experience */}
          {cvData.experience.length > 0 && (
            <section className="mb-7">
              <SectionTitle title="Experience" />

              <div className="space-y-5">
                {cvData.experience.map((item, index) => (
                  <div key={index}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="text-[12px] font-bold">
                        {item.company} | {item.jobTitle}
                      </p>

                      <span className="text-[11px] font-semibold">
                        {item.duration}
                      </span>
                    </div>

                    {item.location && (
                      <p className="mt-1 text-[11px] text-gray-700">
                        {item.location}
                      </p>
                    )}

                    <ul className="mt-2 list-disc space-y-1 pl-5 text-[11px] leading-relaxed">
                      {item.description.map((point, i) => (
                        <li key={i}>{point}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Education */}
          {cvData.education.length > 0 && (
            <section className="mb-7">
              <SectionTitle title="Education" />

              <div className="space-y-4">
                {cvData.education.map((item, index) => (
                  <div key={index}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="text-[12px] font-bold">
                        {item.university}
                      </p>

                      <span className="text-[11px] font-semibold">
                        {item.startDate} – {item.endDate}
                      </span>
                    </div>

                    <p className="mt-1 text-[11px]">
                      {item.degree}
                    </p>

                    {item.gpa && (
                      <p className="mt-1 text-[11px]">
                        GPA: {item.gpa}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Skills */}
          {cvData.skills.length > 0 && (
            <section className="mb-7">
              <SectionTitle title="Skills" />

              <ul className="list-disc space-y-1 pl-5 text-[11px] leading-relaxed capitalize">
                {cvData.skills.map((skill, index) => (
                  <li key={index}>{skill}</li>
                ))}
              </ul>
            </section>
          )}

          {/* Languages */}
          {cvData.languages.length > 0 && (
            <section className="mb-7">
              <SectionTitle title="Languages" />

              <ul className="list-disc space-y-1 pl-5 text-[11px] leading-relaxed">
                {cvData.languages.map((item, index) => (
                  <li key={index}>
                    {item.language} — {item.proficiency}
                  </li>
                ))}
              </ul>
            </section>
          )}

        </div>
      </div>
    </div>
  );
}

function SectionTitle({ title }) {
  return (
    <h2 className="mb-3 border-b border-black pb-2 text-[14px] font-bold">
      {title}
    </h2>
  );
}