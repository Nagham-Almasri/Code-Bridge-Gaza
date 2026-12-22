"use client";

import { handleResetPassword } from "@/app/apis/forgetPassword/resetPass.action";
import { unwrapAction } from "@/utilities/actionResult";
import { useMutation } from "@tanstack/react-query";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { FiArrowLeft, FiKey, FiLock, FiMail } from "react-icons/fi";
import { toast } from "react-toastify";

export default function CheckMailForm() {
  const router = useRouter();

  const [email, setEmail] = useState("");

  useEffect(() => {
    const savedEmail = sessionStorage.getItem("resetEmail");

    if (!savedEmail) {
      router.replace("/forgotpassword");
      return;
    }

    setEmail(savedEmail);
  }, [router]);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      otp: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const { mutate, isPending } = useMutation({
    mutationFn: unwrapAction(handleResetPassword),
    onSuccess: () => {
      toast.success("Password reset successfully");
      sessionStorage.removeItem("resetEmail");
      router.push("/login");
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  function handleReset(data) {
    mutate({
      email,
      ...data,
    });
  }
  return (
    <main className="min-h-screen bg-gradient-to-br from-[#f5f7ff] via-white to-[#f3efff] px-5 py-12">
      <div className="mx-auto flex min-h-[calc(100vh-6rem)] max-w-md items-center justify-center">
        <div className="w-full rounded-[28px] bg-white px-8 py-10 shadow-xl shadow-blue-100/60 sm:px-10">
          <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600 text-white shadow-lg shadow-violet-200">
            <FiKey className="text-[27px]" />
          </div>

          <h1 className="text-3xl font-extrabold leading-tight text-slate-950">
            Reset Your Password
          </h1>

          <p className="mt-3 text-sm font-medium leading-6 text-slate-500">
            Enter the verification code sent to your email and create a new
            password.
          </p>

          {email && (
            <p className="mt-3 flex items-center gap-2 text-sm font-bold text-violet-600">
              <FiMail />
              {email}
            </p>
          )}

          <form onSubmit={handleSubmit(handleReset)} className="mt-8 space-y-5">
            {/* OTP */}
            <div>
              <label className="mb-2 block text-sm font-bold text-slate-900">
                Verification Code
              </label>

              <div className="flex h-14 items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 focus-within:border-blue-500 focus-within:bg-white">
                <FiKey className="shrink-0 text-xl text-slate-400" />

                <input
                  {...register("otp", {
                    required: "Verification code is required",
                    minLength: {
                      value: 6,
                      message: "Enter a valid 6-digit code",
                    },
                    maxLength: {
                      value: 6,
                      message: "Enter a valid 6-digit code",
                    },
                  })}
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  placeholder="Enter 6-digit code"
                  className="h-full flex-1 bg-transparent text-sm font-medium tracking-widest text-slate-900 outline-none placeholder:tracking-normal placeholder:text-slate-400"
                />
              </div>

              {errors.otp && (
                <p className="mt-2 text-xs text-red-500">
                  {errors.otp.message}
                </p>
              )}
            </div>

            {/* New Password */}
            <div>
              <label className="mb-2 block text-sm font-bold text-slate-900">
                New Password
              </label>

              <div className="flex h-14 items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 focus-within:border-blue-500 focus-within:bg-white">
                <FiLock className="shrink-0 text-xl text-slate-400" />

                <input
                  {...register("newPassword", {
                    required: "New password is required",
                    minLength: {
                      value: 8,
                      message: "Password must be at least 8 characters",
                    },
                  })}
                  type="password"
                  placeholder="Enter new password"
                  className="h-full flex-1 bg-transparent text-sm font-medium text-slate-900 outline-none placeholder:text-slate-400"
                />
              </div>

              {errors.newPassword && (
                <p className="mt-2 text-xs text-red-500">
                  {errors.newPassword.message}
                </p>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="mb-2 block text-sm font-bold text-slate-900">
                Confirm Password
              </label>

              <div className="flex h-14 items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 focus-within:border-blue-500 focus-within:bg-white">
                <FiLock className="shrink-0 text-xl text-slate-400" />

                <input
                  {...register("confirmPassword", {
                    required: "Please confirm your password",
                    validate: (value) =>
                      value === watch("newPassword") ||
                      "Passwords do not match",
                  })}
                  type="password"
                  placeholder="Confirm new password"
                  className="h-full flex-1 bg-transparent text-sm font-medium text-slate-900 outline-none placeholder:text-slate-400"
                />
              </div>

              {errors.confirmPassword && (
                <p className="mt-2 text-xs text-red-500">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isPending}
              className="h-14 w-full rounded-2xl bg-gradient-to-r from-blue-500 to-violet-600 text-base font-extrabold text-white shadow-lg shadow-violet-300/60 transition hover:scale-[1.01] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:scale-100"
            >
              {isPending ? "Resetting..." : "Reset Password"}
            </button>
          </form>

          <div className="mt-7 flex justify-center">
            <Link
              a
              href="/login"
              className="group flex items-center gap-2 text-sm font-bold text-violet-600 transition hover:text-violet-700"
            >
              <FiArrowLeft className="text-base transition-transform group-hover:-translate-x-1" />
              Back to Login
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
