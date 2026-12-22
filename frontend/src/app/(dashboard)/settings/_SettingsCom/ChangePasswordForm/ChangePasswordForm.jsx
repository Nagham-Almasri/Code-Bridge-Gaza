"use client";

import Link from "next/link";
import { useState } from "react";
import { useSession } from "next-auth/react";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";

import {
  FiArrowLeft,
  FiLock,
  FiEye,
  FiEyeOff,
  FiCheckCircle,
  FiCircle,
  FiShield,
  FiLoader,
} from "react-icons/fi";

import ErrorMessage from "@/app/_Components/ErrorMessage/ErrorMessage";
import { changePassword } from "@/app/apis/changePassword/changePassword.action";
import { unwrapAction } from "@/utilities/actionResult";

const settingsRoutes = {
  USER: "/settings",
  COMPANY: "/company/settings",
  ADMIN: "/admin/settings",
};

export default function ChangePasswordForm() {

  const [showOldPassword, setShowOldPassword] =
    useState(false);

  const [showNewPassword, setShowNewPassword] =
    useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      oldPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const newPassword = watch("newPassword");

  // Password Requirements
  const requirements = [
    {
      label: "At least 8 characters",
      valid: newPassword.length >= 8,
    },
    {
      label: "At least one uppercase letter",
      valid: /[A-Z]/.test(newPassword),
    },
    {
      label: "At least one lowercase letter",
      valid: /[a-z]/.test(newPassword),
    },
    {
      label: "At least one number",
      valid: /[0-9]/.test(newPassword),
    },
    {
      label: "At least one special character",
      valid: /[^A-Za-z0-9\s]/.test(newPassword),
    },
  ];

  // Change Password Mutation
  const { mutate, isPending } = useMutation({
    mutationFn: unwrapAction(changePassword),

    onSuccess: () => {
      toast.success("Password changed successfully");

      reset();

      setShowOldPassword(false);
      setShowNewPassword(false);
      setShowConfirmPassword(false);
    },

    onError: (error) => {
      toast.error(
        error.message || "Failed to change password"
      );
    },
  });

  function handleChangePassword(data) {
    if (isPending) return;

    mutate(data);
  }

  const inputClasses =
    "h-[49px] w-full rounded-xl border border-[#E2E6EE] bg-white pl-11 pr-12 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:ring-[3px] focus:ring-violet-100";

  const labelClasses =
    "mb-2 block text-[13px] font-semibold text-slate-700";

  const eyeButtonClasses =
    "absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-400 transition hover:text-violet-600";

  const lockIconClasses =
    "absolute left-4 top-1/2 -translate-y-1/2 text-violet-500";

  return (
    <div className="min-h-full bg-[#F8FAFD] px-4 py-6 sm:px-6 sm:py-9">

      <div className="mx-auto w-full max-w-3xl">

        {/* Back to Settings */}


        <div className="overflow-hidden rounded-[25px] border border-slate-200 bg-white shadow-sm">

          {/* Header */}
          <div className="relative overflow-hidden bg-gradient-to-r from-[#254495] via-[#4939A1] to-[#6230A0] px-5 py-8 sm:px-8 sm:py-10">

            {/* Decorative Shapes */}
            <div className="pointer-events-none absolute -right-12 -top-16 size-52 rounded-full bg-white/10" />

            <div className="pointer-events-none absolute -bottom-24 right-24 size-48 rounded-full bg-white/5" />

            <div className="relative">

              <div className="flex size-14 items-center justify-center rounded-2xl border border-white/20 bg-white/15 text-white backdrop-blur-sm">
                <FiShield size={28} />
              </div>

              <h1 className="mt-5 text-2xl font-bold text-white sm:text-3xl">
                Change Password
              </h1>

              <p className="mt-3 max-w-md text-sm leading-6 text-white/75">
                Keep your account secure by updating your
                password regularly.
              </p>

            </div>

          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(handleChangePassword)}>

            <fieldset
              disabled={isPending}
              className="min-w-0 space-y-6 p-5 disabled:opacity-70 sm:p-8"
            >

              {/* Section Header */}
              <div>
                <h2 className="text-lg font-bold text-slate-800">
                  Password Information
                </h2>

                <p className="mt-2 text-xs leading-5 text-slate-500">
                  Enter your current password and choose
                  a strong new password.
                </p>
              </div>

              {/* Current Password */}
              <div>

                <label
                  htmlFor="oldPassword"
                  className={labelClasses}
                >
                  Current Password
                </label>

                <div className="relative">

                  <FiLock
                    size={17}
                    className={lockIconClasses}
                  />

                  <input
                    id="oldPassword"
                    type={showOldPassword ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder="Enter current password"
                    className={inputClasses}
                    {...register("oldPassword", {
                      required: "Current password is required",
                    })}
                  />

                  <button
                    type="button"
                    aria-label={
                      showOldPassword
                        ? "Hide current password"
                        : "Show current password"
                    }
                    onClick={() =>
                      setShowOldPassword((previous) => !previous)
                    }
                    className={eyeButtonClasses}
                  >
                    {showOldPassword ? (
                      <FiEyeOff size={18} />
                    ) : (
                      <FiEye size={18} />
                    )}
                  </button>

                </div>

                {errors.oldPassword && (
                  <ErrorMessage msg={errors.oldPassword.message} />
                )}

              </div>

              {/* New Password */}
              <div>

                <label
                  htmlFor="newPassword"
                  className={labelClasses}
                >
                  New Password
                </label>

                <div className="relative">

                  <FiLock
                    size={17}
                    className={lockIconClasses}
                  />

                  <input
                    id="newPassword"
                    type={showNewPassword ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="Enter new password"
                    className={inputClasses}
                    {...register("newPassword", {
                      required: "New password is required",

                      minLength: {
                        value: 8,
                        message: "Password must be at least 8 characters",
                      },

                      pattern: {
                        value:
                          /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9\s]).{8,}$/,

                        message:
                          "Password must meet all requirements",
                      },

                      validate: (value) =>
                        value !== watch("oldPassword") ||
                        "New password must be different from current password",
                    })}
                  />

                  <button
                    type="button"
                    aria-label={
                      showNewPassword
                        ? "Hide new password"
                        : "Show new password"
                    }
                    onClick={() =>
                      setShowNewPassword((previous) => !previous)
                    }
                    className={eyeButtonClasses}
                  >
                    {showNewPassword ? (
                      <FiEyeOff size={18} />
                    ) : (
                      <FiEye size={18} />
                    )}
                  </button>

                </div>

                {errors.newPassword && (
                  <ErrorMessage msg={errors.newPassword.message} />
                )}

              </div>

              {/* Confirm Password */}
              <div>

                <label
                  htmlFor="confirmPassword"
                  className={labelClasses}
                >
                  Confirm New Password
                </label>

                <div className="relative">

                  <FiLock
                    size={17}
                    className={lockIconClasses}
                  />

                  <input
                    id="confirmPassword"
                    type={
                      showConfirmPassword ? "text" : "password"
                    }
                    autoComplete="new-password"
                    placeholder="Confirm new password"
                    className={inputClasses}
                    {...register("confirmPassword", {
                      required: "Please confirm your password",

                      validate: (value) =>
                        value === watch("newPassword") ||
                        "Passwords do not match",
                    })}
                  />

                  <button
                    type="button"
                    aria-label={
                      showConfirmPassword
                        ? "Hide confirmed password"
                        : "Show confirmed password"
                    }
                    onClick={() =>
                      setShowConfirmPassword((previous) => !previous)
                    }
                    className={eyeButtonClasses}
                  >
                    {showConfirmPassword ? (
                      <FiEyeOff size={18} />
                    ) : (
                      <FiEye size={18} />
                    )}
                  </button>

                </div>

                {errors.confirmPassword && (
                  <ErrorMessage msg={errors.confirmPassword.message} />
                )}

              </div>

              {/* Password Requirements */}
              <div className="rounded-2xl border border-violet-100 bg-gradient-to-br from-violet-50 to-blue-50 p-4 sm:p-5">

                <div className="flex items-center gap-2 text-violet-700">

                  <FiShield size={19} />

                  <h3 className="text-sm font-bold">
                    Password Requirements
                  </h3>

                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">

                  {requirements.map((requirement) => (
                    <div
                      key={requirement.label}
                      className={`flex items-center gap-2 text-xs transition-colors ${
                        requirement.valid
                          ? "text-emerald-600"
                          : "text-slate-500"
                      }`}
                    >

                      {requirement.valid ? (
                        <FiCheckCircle
                          size={15}
                          className="shrink-0"
                        />
                      ) : (
                        <FiCircle
                          size={14}
                          className="shrink-0 text-slate-400"
                        />
                      )}

                      <span>{requirement.label}</span>

                    </div>
                  ))}

                </div>

              </div>

            </fieldset>

            {/* Form Footer */}
            <div className="flex flex-col-reverse gap-3 border-t border-slate-100 bg-slate-50/60 px-5 py-5 sm:flex-row sm:justify-end sm:px-8">

              <button
                type="submit"
                disabled={isPending}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#3479E8] to-[#753FE0] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
              >

                {isPending ? (
                  <>
                    <FiLoader
                      size={18}
                      className="animate-spin"
                    />
                    Updating Password...
                  </>
                ) : (
                  <>
                    <FiLock size={17} />
                    Update Password
                  </>
                )}

              </button>

            </div>

          </form>

        </div>

        {/* Security Note */}
        <div className="mt-5 flex items-start gap-2 px-2 text-xs leading-5 text-slate-400">

          <FiShield size={16} className="mt-0.5 shrink-0" />

          <p>
            For your security, never share your password
            with anyone or reuse passwords from other accounts.
          </p>

        </div>

      </div>

    </div>
  );
}