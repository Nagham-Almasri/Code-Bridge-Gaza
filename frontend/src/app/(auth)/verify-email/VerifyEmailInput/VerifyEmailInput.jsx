
"use client";

import { verifyEmailFn } from "@/app/apis/verifyMail/verifyemail.action";
import { useMutation } from "@tanstack/react-query";
import React, { useSyncExternalStore } from "react";
import { useForm, useWatch } from "react-hook-form";
import { useRouter } from "next/navigation";
import { FiMail, } from "react-icons/fi";
import { resendCodeFn } from "@/app/apis/verifyMail/resendCode.action";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function VerifyEmailInput() {
  const router = useRouter();

  // The address saved at sign-up. It is empty while rendering on the server,
  // and when the person comes back later (e.g. from the login page).
  const savedEmail = useSyncExternalStore(
    () => () => {},
    () => sessionStorage.getItem("verificationEmail") || "",
    () => ""
  );

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: "",
      otp: "",
    },
  });

  // Without a saved address, the person types the email they signed up with.
  const typedEmail = useWatch({ control, name: "email" });
  const email = savedEmail || (typedEmail || "").trim().toLowerCase();
  const isValidEmail = EMAIL_PATTERN.test(email);

  // Verify Email Mutation
  const {
    mutate: verifyEmail,
    isPending,
    isSuccess,
    isError,
    error,
  } = useMutation({
    mutationFn: async (data) => {
      const result = await verifyEmailFn(data);

      if (!result.success) {
        throw new Error(result.message);
      }

      return result;
    },

    onSuccess: (data) => {

       sessionStorage.removeItem("verificationEmail");

  router.push("/login");
    },
  });
// resend
const {
  mutate: resendCode,
  isPending: isResending,
  isSuccess: isResent,
  isError: isResendError,
  error: resendError,
} = useMutation({
  mutationFn: async () => {
    const result = await resendCodeFn(email);

    if (!result.success) {
      throw new Error(result.message);
    }

    return result;
  },
});

  function handleVerifiedMail(data) {
    if (!isValidEmail) return;

    verifyEmail({
      email,
      otp: data.otp,
    });
  }


  function handleResendCode() {
  if (!isValidEmail || isResending) return;

  resendCode();
}

  return (
    <div className="w-full max-w-md mx-auto my-15 p-8 rounded-2xl shadow-lg bg-white">

      <div className="flex justify-center mb-5">
        <div className="w-16 h-16 rounded-2xl bg-violet-100 flex items-center justify-center">
          <FiMail className="text-3xl text-violet-600" />
        </div>
      </div>

      <h1 className="text-2xl font-bold text-center text-slate-900">
        Verify Your Email
      </h1>

      {savedEmail ? (
        <>
          <p className="text-center text-slate-500 mt-3">
            Enter the verification code sent to:
          </p>

          <p className="text-center text-violet-600 font-semibold mt-2 break-all">
            {savedEmail}
          </p>
        </>
      ) : (
        <p className="text-center text-slate-500 mt-3">
          Enter the email you signed up with and the code we sent to it.
          No code? Use Resend Code below.
        </p>
      )}

      <form
        onSubmit={handleSubmit(handleVerifiedMail)}
        className="mt-8"
      >
        {!savedEmail && (
          <div className="mb-5">
            <label className="mb-2 block text-sm font-semibold text-slate-900">
              Email
            </label>

            <div className="flex h-14 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 focus-within:border-violet-500">
              <FiMail className="text-xl text-slate-400" />

              <input
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: EMAIL_PATTERN,
                    message: "Enter a valid email",
                  },
                })}
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                className="h-full flex-1 bg-transparent text-sm outline-none"
              />
            </div>

            {errors.email && (
              <p className="mt-2 text-sm text-red-500">
                {errors.email.message}
              </p>
            )}
          </div>
        )}

        <label className="mb-2 block text-sm font-semibold text-slate-900">
          Verification Code
        </label>

        <div className="flex h-14 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 focus-within:border-violet-500">
          <FiMail className="text-xl text-slate-400" />

          <input
            {...register("otp", {
              required: "Verification code is required",
              pattern: {
                value: /^\d{6}$/,
                message: "Enter a valid 6-digit code",
              },
            })}
            type="text"
            inputMode="numeric"
            maxLength={6}
            placeholder="Enter your OTP"
            className="h-full flex-1 bg-transparent text-sm outline-none"
          />
        </div>

        {errors.otp && (
          <p className="mt-2 text-sm text-red-500">
            {errors.otp.message}
          </p>
        )}

        {isError && (
          <p className="mt-3 text-sm text-red-500">
            {error.message}
          </p>
        )}

        <button
          type="submit"
          disabled={isPending}
          className="h-14 w-full mt-7 rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 text-base font-bold text-white disabled:opacity-50"
        >
          {isPending ? "Verifying..." : "Verify Email"}
        </button>
      </form>

      <div className="text-center mt-6 text-sm text-slate-500">
        Didn&apos;t receive the code?{" "}
<div className="text-sm mt-4 text-center">
  <button
    type="button"
    onClick={handleResendCode}
    disabled={!isValidEmail || isResending}
    className="text-violet-600 hover:underline cursor-pointer disabled:opacity-50"
  >
    {isResending ? "Sending..." : "Resend Code"}
  </button>

  {isResent && (
    <p className="mt-2 text-green-600">
      A new verification code has been sent!
    </p>
  )}

  {isResendError && (
    <p className="mt-2 text-red-500">
      {resendError.message}
    </p>
  )}
</div>
      </div>

    </div>
  );
}
