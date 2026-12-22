"use client";

import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { signOut } from "next-auth/react";

import {
  FiTrash2,
  FiX,
  FiEye,
  FiEyeOff,
  FiLoader,
  FiAlertTriangle,
  FiLock,
} from "react-icons/fi";

import { deleteCompanyAccountFn } from "@/app/apis/company/deleteCompanyAccount.action";
import { unwrapAction } from "@/utilities/actionResult";

export default function DeleteCompanyAccount() {
  const dialogRef = useRef(null);

  const [showPassword, setShowPassword] = useState(false);

  const queryClient = useQueryClient();

  // Form
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      password: "",
    },
  });

  // Delete Account Mutation
  const {
    mutate: deleteAccount,
    isPending,
    isError,
    error,
    reset: resetMutation,
  } = useMutation({
    mutationFn: unwrapAction(deleteCompanyAccountFn),

    onSuccess: async () => {
      reset();

      await queryClient.cancelQueries();

      queryClient.clear();

      await signOut({
        callbackUrl: "/login",
      });
    },
  });

  // Open Modal
  function handleOpenModal() {
    reset();
    resetMutation();
    setShowPassword(false);

    dialogRef.current?.showModal();
  }

  // Close Modal
  function handleCloseModal() {
    if (isPending) return;

    reset();
    resetMutation();
    setShowPassword(false);

    dialogRef.current?.close();
  }

  // Submit Delete Request
  function handleDelete(data) {
    if (isPending) return;
 

    deleteAccount(data);
  }

  return (
    <>
      {/* Danger Zone Banner */}
      <section className="mx-auto w-full max-w-5xl overflow-hidden rounded-[25px] border border-red-200 bg-white shadow-sm">

        {/* Banner Header */}
        <div className="flex items-center gap-4 border-b border-red-100 bg-red-50/60 px-5 py-5 md:px-8">

          <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-600">
            <FiAlertTriangle size={25} />
          </div>

          <div>
            <h2 className="text-lg font-bold text-red-700">
              Danger Zone
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Manage sensitive account actions.
            </p>
          </div>
        </div>

        {/* Banner Content */}
        <div className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:justify-between md:p-8">

          <div className="max-w-xl">
            <h3 className="font-bold text-slate-800">
              Delete Company Account
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-slate-500">
              Delete your company account. Please review
              this action carefully before proceeding.
            </p>
          </div>

          <button
            type="button"
            onClick={handleOpenModal}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-red-300 px-5 py-3 text-sm font-semibold text-red-600 transition hover:border-red-600 hover:bg-red-600 hover:text-white"
          >
            <FiTrash2 size={18} />
            Delete Account
          </button>
        </div>
      </section>

      {/* Confirmation Modal */}
      <dialog
        ref={dialogRef}
        onCancel={(e) => {
          e.preventDefault();
          handleCloseModal();
        }}
        aria-labelledby="delete-account-title"
        className="fixed inset-0 m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-[25px] border-0 bg-white p-6 shadow-2xl backdrop:bg-slate-950/50 backdrop:backdrop-blur-sm md:p-8"
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between">

          <div className="flex size-14 items-center justify-center rounded-2xl bg-red-100 text-red-600">
            <FiTrash2 size={27} />
          </div>

          <button
            type="button"
            onClick={handleCloseModal}
            disabled={isPending}
            aria-label="Close dialog"
            className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 disabled:opacity-50"
          >
            <FiX size={23} />
          </button>
        </div>

        {/* Modal Title */}
        <h2
          id="delete-account-title"
          className="mt-5 text-xl font-bold text-slate-900"
        >
          Delete Company Account?
        </h2>

        <p className="mt-3 text-sm leading-relaxed text-slate-500">
          Are you sure you want to delete your company
          account? Enter your current password to confirm.
        </p>

        {/* Confirmation Form */}
        <form
          onSubmit={handleSubmit(handleDelete)}
          className="mt-6 space-y-5"
        >
          {/* Password Field */}
          <div>
            <label
              htmlFor="delete-password"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Current Password
            </label>

            <div className="relative">

              <FiLock
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                id="delete-password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                autoComplete="current-password"
                disabled={isPending}
                aria-invalid={Boolean(errors.password)}
                {...register("password", {
                  required: "Password is required.",
                })}
                className={`w-full rounded-xl border bg-slate-50 py-3.5 pl-11 pr-12 text-sm text-slate-900 outline-none transition focus:ring-2 disabled:opacity-60 ${
                  errors.password
                    ? "border-red-400 focus:ring-red-100"
                    : "border-slate-200 focus:border-violet-500 focus:ring-violet-100"
                }`}
              />

              {/* Show / Hide Password */}
              <button
                type="button"
                onClick={() =>
                  setShowPassword((prev) => !prev)
                }
                aria-label={
                  showPassword
                    ? "Hide password"
                    : "Show password"
                }
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
              >
                {showPassword ? (
                  <FiEyeOff size={19} />
                ) : (
                  <FiEye size={19} />
                )}
              </button>
            </div>

            {/* Validation Error */}
            {errors.password && (
              <p className="mt-2 text-xs font-medium text-red-500">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* API Error */}
          {isError && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-xl border border-red-100 bg-red-50 p-3 text-sm text-red-600"
            >
              <FiAlertTriangle
                size={18}
                className="mt-0.5 shrink-0"
              />

              <span>
                {error?.message ||
                  "Failed to delete account. Please try again."}
              </span>
            </div>
          )}

          {/* Modal Actions */}
          <div className="grid grid-cols-2 gap-3 pt-2">

            <button
              type="button"
              onClick={handleCloseModal}
              disabled={isPending}
              className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isPending}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isPending ? (
                <>
                  <FiLoader
                    size={17}
                    className="animate-spin"
                  />
                  Deleting...
                </>
              ) : (
                <>
                  <FiTrash2 size={17} />
                  Delete Account
                </>
              )}
            </button>

          </div>
        </form>
      </dialog>
    </>
  );
}