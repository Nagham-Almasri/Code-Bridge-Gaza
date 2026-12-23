"use client";
import React from "react";

import Link from "next/link";
import { FiArrowLeft, FiMail, FiKey } from "react-icons/fi";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { handleForgetPassword } from "@/app/apis/forgetPassword/forgetPass.action";
import { unwrapAction } from "@/utilities/actionResult";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

export default function ForgetPassForm() {
    const router = useRouter()
  const { register, handleSubmit } = useForm({
    defaultValues: { email: "" },
  });

  const { mutate, isPending } = useMutation({
    mutationFn: unwrapAction(handleForgetPassword),
    onSuccess: (_,variables) => {
      toast.success("Code Sent To Your Mail Successfully");
      sessionStorage.setItem("resetEmail", variables.email);
      // redirect to check-email page
      router.push('/forgotpassword/check-email')
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });
  function handleForgetPass(data) {
    mutate(data);
  }
  return (
    <main className="min-h-screen bg-gradient-to-br from-[#f5f7ff] via-white to-[#f3efff] px-5 py-12">
      <div className="mx-auto flex min-h-[calc(100vh-6rem)] max-w-md items-center justify-center">
        <div className="w-full rounded-[28px] bg-white px-8 py-10 shadow-xl shadow-blue-100/60 sm:px-10">
          <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600 text-white shadow-lg shadow-violet-200">
            <FiKey className="text-[27px]" />
          </div>

          <h1 className="text-3xl font-extrabold leading-tight text-slate-950">
            Forgot Your Password?
          </h1>

          <p className="mt-3 text-sm font-medium leading-6 text-slate-500">
            Enter your registered email address and we&apos;ll send you a link to
            reset your password.
          </p>

          <form
            onSubmit={handleSubmit(handleForgetPass)}
            className="mt-8 space-y-5"
          >
            <div>
              <label className="mb-2 block text-sm font-bold text-slate-900">
                Email Address
              </label>

              <div className="flex h-14 items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 transition focus-within:border-blue-500 focus-within:bg-white">
                <FiMail className="shrink-0 text-xl text-slate-400" />

                <input
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^\S+@\S+\.\S+$/,
                      message: "Please enter a valid email",
                    },
                  })}
                  type="email"
                  placeholder="you@example.com"
                  className="h-full flex-1 bg-transparent text-sm font-medium text-slate-900 outline-none placeholder:text-slate-400"
                />
              </div>
            </div>

            <button
              type="submit"
              className="h-14 w-full rounded-2xl bg-gradient-to-r from-blue-500 to-violet-600 text-base font-extrabold text-white shadow-lg shadow-violet-300/60 transition hover:scale-[1.01] hover:shadow-xl"
            >
              Send Reset Link
            </button>
          </form>

          {/* Back To Login */}
          <div className="mt-7 flex justify-center">
            <Link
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
