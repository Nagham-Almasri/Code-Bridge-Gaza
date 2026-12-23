
"use client";

import { useRef, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { FiCamera, FiUser } from "react-icons/fi";
import { toast } from "react-toastify";
import { uploadPhotoFn } from "@/app/apis/user/actions/uploadphoto.action";
import { unwrapAction } from "@/utilities/actionResult";


export default function ProfilePhotoCom({
  image,
  className = "",
  alt = "Profile photo",
}) {
  const inputRef = useRef(null);
  const queryClient = useQueryClient();
  const [preview, setPreview] = useState(null);

  const { mutate: uploadPhoto, isPending } = useMutation({
    mutationFn: unwrapAction(uploadPhotoFn),

    onSuccess: (response) => {
      const updatedImage = response?.results?.profileImage;

      queryClient.setQueryData(["userProfile"], (oldData) =>
        oldData
          ? {
              ...oldData,
              results: {
                ...oldData.results,
                profileImage: updatedImage,
              },
            }
          : oldData
      );

      setPreview(null);
      if (inputRef.current) inputRef.current.value = "";
      toast.success("Profile photo updated");
    },

    // Without this a failed upload kept showing the new photo as if it saved.
    onError: (error) => {
      setPreview(null);
      if (inputRef.current) inputRef.current.value = "";
      toast.error(error?.message || "Failed to upload photo");
    },
  });

  function handlePhotoChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image.");
      e.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert("Image size must not exceed 2MB.");
      e.target.value = "";
      return;
    }

    const previewUrl = URL.createObjectURL(file);
    setPreview(previewUrl);

    const formData = new FormData();
    formData.append("photo", file);

    uploadPhoto(formData, {
      onError: () => setPreview(null),
    });
  }

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handlePhotoChange}
        disabled={isPending}
      />

      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        disabled={isPending}
        aria-label="Change profile photo"
        className={`group relative block cursor-pointer overflow-hidden rounded-full disabled:cursor-wait ${className}`}
      >
        {preview || image ? (
          <img
            src={preview || image}
            alt={alt}
            className="size-full object-cover"
          />
        ) : (
          <div className="flex size-full items-center justify-center bg-gradient-to-br from-blue-500 to-violet-600 text-white">
            <FiUser size={40} />
          </div>
        )}

        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-slate-950/50 text-white opacity-0 transition-all duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
          {isPending ? (
            <span className="text-sm font-semibold">Uploading...</span>
          ) : (
            <>
              <FiCamera size={26} />
              <span className="text-xs font-semibold">Change Photo</span>
            </>
          )}
        </div>
      </button>
    </>
  );
}
