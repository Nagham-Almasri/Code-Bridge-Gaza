"use client";

import Link from "next/link";
import { useState } from "react";
import {
  FiEye,
  FiEyeOff,
  FiLock,
  FiMail,
  FiLoader,
} from "react-icons/fi";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import ErrorMessage from "@/app/_Components/ErrorMessage/ErrorMessage";
import { loginSchema } from "../schema/login.schema";
import { signIn, getSession } from "next-auth/react";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

export default function LoginForm() {
  const router = useRouter();

  const [isLoading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function handleLogin(data) {
    if (isLoading) return;

    setLoading(true);

    try {
      const result = await signIn("credentials", {
        email: data.email,
        password: data.password,
        redirect: false,
      });

      if (result?.error === "EMAIL_NOT_VERIFIED") {
        sessionStorage.setItem("verificationEmail", data.email.trim().toLowerCase());
        toast.info("Please verify your email first. Enter the code we sent you.", {
          position: "top-right",
        });
        router.push("/verify-email");
        return;
      }

      if (!result?.ok || result?.error) {
        toast.error("Invalid email or password", {
          position: "top-right",
        });

        return;
      }

      const updatedSession = await getSession();

      const role = updatedSession?.user?.role?.toUpperCase();

      const routes = {
        USER: "/dashboard",
        ADMIN: "/admin",
        COMPANY: "/company",
      };

      if (!role || !routes[role]) {
        toast.error("Unable to retrieve user information.");
        return;
      }

      toast.success("Login successfully", {
        position: "top-right",
      });

      router.replace(routes[role]);

    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto w-full min-w-0 max-w-[460px] rounded-[24px] border border-violet-100/60 bg-white px-5 py-7 shadow-xl shadow-blue-100/60 sm:rounded-[28px] sm:px-9 sm:py-10">

      {/* Sign Up */}
      <p className="mb-5 text-sm font-medium text-slate-500">
        Don&apos;t have an account?{" "}

        <Link
          href="/signup/personal"
          className="font-bold text-violet-600 transition hover:text-violet-700 hover:underline"
        >
          Sign Up
        </Link>
      </p>

      {/* Heading */}
      <h1 className="text-[25px] font-extrabold leading-tight tracking-tight text-slate-950 sm:text-[30px] xl:text-[32px]">
        Welcome Back to

        <span className="block">
          CodeBridge Gaza
        </span>
      </h1>

      <p className="mt-3 text-sm font-medium leading-6 text-slate-500">
        Continue your career development journey
      </p>

      {/* Login Form */}
      <form
        onSubmit={handleSubmit(handleLogin)}
        className="mt-7 sm:mt-9"
      >

        <fieldset
          disabled={isLoading}
          className="min-w-0 space-y-5 disabled:opacity-80"
        >

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="mb-2.5 block text-sm font-semibold text-slate-900"
            >
              Email Address
            </label>

            <div
              className={`flex h-[52px] min-w-0 items-center gap-3 rounded-xl border bg-slate-50 px-3.5 transition focus-within:bg-white sm:h-14 sm:rounded-2xl sm:px-4 ${
                errors.email
                  ? "border-red-500"
                  : "border-slate-200 focus-within:border-blue-500"
              }`}
            >
              <FiMail className="shrink-0 text-lg text-slate-400 sm:text-xl" />

              <input
                {...register("email")}
                id="email"
                type="email"
                autoComplete="email"
                placeholder="Enter your email"
                aria-invalid={Boolean(errors.email)}
                className="h-full w-full min-w-0 flex-1 bg-transparent text-base font-medium text-slate-900 outline-none placeholder:text-slate-400 sm:text-sm"
              />
            </div>

            {errors.email && (
              <ErrorMessage msg={errors.email.message} />
            )}
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="mb-2.5 block text-sm font-semibold text-slate-900"
            >
              Password
            </label>

            <div
              className={`flex h-[52px] min-w-0 items-center gap-3 rounded-xl border bg-slate-50 px-3.5 transition focus-within:bg-white sm:h-14 sm:rounded-2xl sm:px-4 ${
                errors.password
                  ? "border-red-500"
                  : "border-slate-200 focus-within:border-blue-500"
              }`}
            >
              <FiLock className="shrink-0 text-lg text-slate-400 sm:text-xl" />

              <input
                {...register("password")}
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Enter your password"
                aria-invalid={Boolean(errors.password)}
                className="h-full w-full min-w-0 flex-1 bg-transparent text-base font-medium text-slate-900 outline-none placeholder:text-slate-400 sm:text-sm"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={
                  showPassword
                    ? "Hide password"
                    : "Show password"
                }
                className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-violet-600"
              >
                {showPassword ? (
                  <FiEyeOff size={19} />
                ) : (
                  <FiEye size={19} />
                )}
              </button>
            </div>

            {errors.password && (
              <ErrorMessage msg={errors.password.message} />
            )}
          </div>

          {/* Forgot Password */}
          <div className="flex justify-end">
            <Link
              href="/forgotpassword"
              className="text-sm font-semibold text-violet-600 transition hover:text-violet-700 hover:underline"
            >
              Forgot Password?
            </Link>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isLoading}
            className="flex h-[52px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 text-base font-bold text-white shadow-lg shadow-violet-200/80 transition hover:brightness-105 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 sm:h-14 sm:rounded-2xl"
          >
            {isLoading ? (
              <>
                <FiLoader className="animate-spin text-lg" />
                Logging in...
              </>
            ) : (
              "Login"
            )}
          </button>

        </fieldset>
      </form>
    </div>
  );
}