"use client";

import { useEffect, useRef, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { FiCamera, FiTrash2, FiLoader } from "react-icons/fi";
import { LuBuilding2 } from "react-icons/lu";

import { uploadCompanyLogoFn } from "@/app/apis/company/uploadCompanyLogo.action";
import { unwrapAction } from "@/utilities/actionResult";
import { deleteCompanyLogoFn } from "@/app/apis/company/deleteCompanyLogo.action";

export default function CompanyLogoCom({
  image,
  alt = "Company logo",
}) {
  const inputRef = useRef(null);
  const queryClient = useQueryClient();

  const [preview, setPreview] = useState(null);
  const [validationError, setValidationError] = useState("");

  // Clean up preview URL
  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  // Upload Company Logo
  const {
    mutate: uploadLogo,
    isPending: isUploading,
    error: uploadError,
    reset: resetUpload,
  } = useMutation({
    mutationFn: unwrapAction(uploadCompanyLogoFn),

    onSuccess: async (response) => {
      if (response?.logo) {
        queryClient.setQueryData(
          ["companyProfile"],
          (oldData) =>
            oldData
              ? {
                  ...oldData,
                  logo: response.logo,
                }
              : oldData
        );
      }

      await queryClient.invalidateQueries({
        queryKey: ["companyProfile"],
      });

      setPreview(null);
    },

    onError: () => {
      setPreview(null);
    },

    onSettled: () => {
      if (inputRef.current) {
        inputRef.current.value = "";
      }
    },
  });

  // Delete Company Logo
  const {
    mutate: deleteLogo,
    isPending: isDeleting,
    error: deleteError,
    reset: resetDelete,
  } = useMutation({
    mutationFn: unwrapAction(deleteCompanyLogoFn),

    onSuccess: async () => {
      queryClient.setQueryData(
        ["companyProfile"],
        (oldData) =>
          oldData
            ? {
                ...oldData,
                logo: null,
              }
            : oldData
      );

      setPreview(null);

      await queryClient.invalidateQueries({
        queryKey: ["companyProfile"],
      });
    },
  });

  const isBusy = isUploading || isDeleting;

  // Handle Upload
  function handlePhotoChange(e) {
    const file = e.target.files?.[0];

    if (!file || isBusy) return;

    setValidationError("");
    resetUpload();
    resetDelete();

    if (!file.type.startsWith("image/")) {
      setValidationError("Please select a valid image.");
      e.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setValidationError("Image size must not exceed 2MB.");
      e.target.value = "";
      return;
    }

   

    const previewUrl = URL.createObjectURL(file);

    setPreview(previewUrl);

    const formData = new FormData();

    formData.append("image", file);

    uploadLogo(formData);
  }

  // Handle Delete
  function handleDeleteLogo() {
    if (!image || isBusy) return;

 

    setValidationError("");
    resetUpload();
    resetDelete();

    deleteLogo();
  }

  const errorMessage =
    validationError ||
    uploadError?.message ||
    deleteError?.message;

  return (
    <div className="flex shrink-0 flex-col items-center gap-3">

      {/* Hidden File Input */}
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handlePhotoChange}
        disabled={isBusy}
      />

      {/* Company Logo */}
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        disabled={isBusy}
        aria-label="Change company logo"
        aria-busy={isBusy}
        className="group relative size-28 overflow-hidden rounded-full border-4 border-white/40 bg-white/10 shadow-xl transition disabled:cursor-wait md:size-32"
      >
        {preview || image ? (
          <img
            src={preview || image}
            alt={alt}
            className="size-full object-cover"
          />
        ) : (
          <div className="flex size-full items-center justify-center bg-white/10 text-white">
            <LuBuilding2 size={48} />
          </div>
        )}

        {/* Hover Overlay */}
        <div
          className={`absolute inset-0 flex flex-col items-center justify-center gap-2 bg-slate-950/60 text-white transition-all duration-300 ${
            isBusy
              ? "opacity-100"
              : "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
          }`}
        >
          {isBusy ? (
            <>
              <FiLoader size={25} className="animate-spin" />

              <span className="text-xs font-semibold">
                {isUploading ? "Uploading..." : "Removing..."}
              </span>
            </>
          ) : (
            <>
              <FiCamera size={25} />

              <span className="text-xs font-semibold">
                Change Logo
              </span>
            </>
          )}
        </div>
      </button>

      {/* Logo Actions */}
      <div className="flex flex-wrap items-center justify-center gap-2">

        {/* Change Logo */}
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={isBusy}
          className="inline-flex items-center gap-1.5 rounded-lg bg-white/15 px-3 py-2 text-xs font-medium text-white transition hover:bg-white/25 disabled:opacity-50"
        >
          <FiCamera size={14} />
          Change
        </button>

        {/* Remove Logo */}
        {image && (
          <button
            type="button"
            onClick={handleDeleteLogo}
            disabled={isBusy}
            className="inline-flex items-center gap-1.5 rounded-lg border border-red-300/40 bg-red-500/10 px-3 py-2 text-xs font-medium text-red-200 transition hover:bg-red-500/25 disabled:opacity-50"
          >
            {isDeleting ? (
              <FiLoader size={14} className="animate-spin" />
            ) : (
              <FiTrash2 size={14} />
            )}

            Remove
          </button>
        )}
      </div>

      {/* Error Message */}
      {errorMessage && (
        <p
          role="alert"
          className="max-w-[200px] text-center text-xs font-medium text-red-200"
        >
          {errorMessage}
        </p>
      )}
    </div>
  );
}