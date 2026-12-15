"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  FiArrowLeft,
  FiBriefcase,
  FiMail,
  FiFileText,
  FiPhone,
  FiMapPin,
  FiLock,
  FiEye
} from "react-icons/fi";
import { companySchema } from "../schema/company.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import ErrorMessage from "@/app/_Components/ErrorMessage/ErrorMessage";
import { handleCompanySignup } from "../../action/companySignUp.action";
import { toast } from "react-toastify";
export default function CompanySignUpForm() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm ({
    resolver: zodResolver(companySchema),
    defaultValues: {
   companyName : '',
   email:'',
   description:'',
   address:'',
   password:'',
   confirmPassword:'',
    },
  });



  async function handleSignUp(data) {
  setIsLoading(true);

  try {
    const result = await handleCompanySignup(data);

    if (result.success) {
  sessionStorage.setItem(
    "verificationEmail",
    result.email || data.email
  );

  toast.success(result.message, {
    position: "top-right",
    style: { padding: "0.5rem" },
  });

  router.push("/verify-email");
} else {
      toast.error(
        result.message || "Company name or email already exists",
        {
          position: "top-right",
          style: { padding: "0.5rem" },
        }
      );
    }
  } catch (error) {
    toast.error("Something went wrong. Please try again.", {
      position: "top-right",
      style: { padding: "0.5rem" },
    });
  } finally {
    setIsLoading(false);
  }
}


  return (
    <div>
          <main className="min-h-screen bg-gradient-to-br from-[#f4f3ff] via-white to-[#eeebff] px-5 py-14">
      <div className="mx-auto max-w-[990px]">

        <button
          type="button"
          onClick={() => router.push("/signup")}
          className="mb-7 flex items-center gap-3 text-lg font-bold text-violet-600 transition hover:gap-4"
        >
          <FiArrowLeft className="text-xl" />
          Change account type
        </button>

        <section className="overflow-hidden rounded-[36px] bg-white shadow-[0_25px_80px_rgba(44,55,120,0.12)]">

          <div className="bg-gradient-to-r from-[#294a98] to-[#6330a4] px-8 py-10 sm:px-12">
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/15 text-3xl text-white">
              <FiBriefcase />
            </div>

            <h1 className="text-3xl font-extrabold text-white sm:text-[38px]">
              Register Your Company
            </h1>

            <p className="mt-3 text-base font-medium text-blue-100 sm:text-lg">
              Join CodeBridge Gaza to connect with talented developers.
            </p>
          </div>

          <div className="p-7 sm:p-12">
            <form onSubmit={handleSubmit(handleSignUp)} className="space-y-7">

              <div className="grid grid-cols-1 gap-x-7 gap-y-6 md:grid-cols-2">

                <div>
                  <label className="mb-3 flex items-center gap-2 text-base font-bold text-slate-900">
                    <FiBriefcase className="text-xl text-violet-600" />
                    Company Name
                  </label>
                  {errors?.companyName?.message ? <>
                    <input
                    {...register('companyName')}
                    type="text"
                    placeholder="Enter company name"
                    
                    className="h-[62px] w-full rounded-[20px] border-2 border-red-500 bg-white px-5 text-base font-medium outline-none transition focus:border-red-500"
                  />
                   <ErrorMessage msg={errors?.companyName?.message}></ErrorMessage>
                  </>:<>
                      <input
                    {...register('companyName')}
                    type="text"
                    placeholder="Enter company name"
                    
                    className="h-[62px] w-full rounded-[20px] border-2 border-slate-200 bg-white px-5 text-base font-medium outline-none transition focus:border-violet-500"
                  /></>}
              
                </div>

                <div>
                  <label className="mb-3 flex items-center gap-2 text-base font-bold text-slate-900">
                    <FiMail className="text-xl text-violet-600" />
                    Company Email
                  </label>
                  {errors?.email?.message ? <>     <input
                     {...register('email')}
                    type="email"
                    placeholder="company@example.com"
                    
                    className="h-[62px] w-full rounded-[20px] border-2 border-red-500 bg-white px-5 text-base font-medium outline-none transition focus:border-violet-500"
                  />
                   <ErrorMessage msg={errors?.email?.message}></ErrorMessage>
                  </> : <>     <input
                     {...register('email')}
                    type="email"
                    placeholder="company@example.com"
                    
                    className="h-[62px] w-full rounded-[20px] border-2 border-slate-200 bg-white px-5 text-base font-medium outline-none transition focus:border-violet-500"
                  /></>}
             
                </div>

                <div className="md:col-span-2">
                  <label className="mb-3 flex items-center gap-2 text-base font-bold text-slate-900">
                    <FiFileText className="text-xl text-violet-600" />
                    Company Description
                  </label>
                  {errors?.description?.message ? <>
                      <textarea
                     {...register('description')}
                    placeholder="Tell us about your company"
                
                    className="w-full resize-none rounded-[20px] border-2 border-red-500 bg-white p-5 text-base font-medium outline-none transition focus:border-violet-500"
                  />
                   <ErrorMessage msg={errors?.description?.message}></ErrorMessage>
                  </> : <>
                      <textarea
                     {...register('description')}
                    placeholder="Tell us about your company"
                
                    className="w-full resize-none rounded-[20px] border-2 border-slate-200 bg-white p-5 text-base font-medium outline-none transition focus:border-violet-500"
                  />
                  </>}
              
                </div>

            

                <div>
                  <label className="mb-3 flex items-center gap-2 text-base font-bold text-slate-900">
                    <FiMapPin className="text-xl text-violet-600" />
                    Company Location
                  </label>
                  {errors?.address?.message ? <>     
                     <input
                    {...register('address')}
                    type="text"
                    placeholder="City, Country"
                    
                    className="h-[62px] w-full rounded-[20px] border-2 border-red-500 bg-white px-5 text-base font-medium outline-none transition focus:border-violet-500"
                  />
                   <ErrorMessage msg={errors?.address?.message}></ErrorMessage>
                  </>: <>        <input
                    {...register('address')}
                    type="text"
                    placeholder="City, Country"
                    
                    className="h-[62px] w-full rounded-[20px] border-2 border-slate-200 bg-white px-5 text-base font-medium outline-none transition focus:border-violet-500"
                  /></>}
          
                </div>

                <div>
                  <label className="mb-3 flex items-center gap-2 text-base font-bold text-slate-900">
                    <FiLock className="text-xl text-violet-600" />
                    Password
                  </label>
                  {errors?.password?.message ? <><div className="relative">
                    <input
                      {...register('password')}
                      type= 'password'
                      placeholder="At least 8 characters"
                      minLength={8}
                      
                      className="h-[62px] w-full rounded-[20px] border-2 border-red-500 bg-white px-5 pr-14 text-base font-medium outline-none transition focus:border-violet-500"
                    />
                    <button
                      type="button"
                  
                      className="absolute right-5 top-1/2 -translate-y-1/2 text-xl text-slate-400"
                    >
                      <FiEye />
                    </button>
                  </div>
                   <ErrorMessage msg={errors?.password?.message}></ErrorMessage>
                  </>:<><div className="relative">
                    <input
                      {...register('password')}
                      type= 'password'
                      placeholder="At least 8 characters"
                      minLength={8}
                      
                      className="h-[62px] w-full rounded-[20px] border-2 border-slate-200 bg-white px-5 pr-14 text-base font-medium outline-none transition focus:border-violet-500"
                    />
                    <button
                      type="button"
                  
                      className="absolute right-5 top-1/2 -translate-y-1/2 text-xl text-slate-400"
                    >
                      <FiEye />
                    </button>
                  </div></>}
                  
                </div>

                <div>
                  <label className="mb-3 flex items-center gap-2 text-base font-bold text-slate-900">
                    <FiLock className="text-xl text-violet-600" />
                    Confirm Password
                  </label>
                  {errors?.confirmPassword?.message ? <>   <div className="relative">
                    <input
                       {...register('confirmPassword')}
                      type="password"
                      placeholder="Confirm your password"
                      
                      className="h-[62px] w-full rounded-[20px] border-2 border-red-500 bg-white px-5 pr-14 text-base font-medium outline-none transition focus:border-violet-500"
                    />
                    <button
                      type="button"
                      
                      className="absolute right-5 top-1/2 -translate-y-1/2 text-xl text-slate-400"
                    >
                     <FiEye />
                    </button>
                  </div>
                   <ErrorMessage msg={errors?.confirmPassword?.message}></ErrorMessage>
                  </>:<>   <div className="relative">
                    <input
                       {...register('confirmPassword')}
                      type="password"
                      placeholder="Confirm your password"
                      
                      className="h-[62px] w-full rounded-[20px] border-2 border-slate-200 bg-white px-5 pr-14 text-base font-medium outline-none transition focus:border-violet-500"
                    />
                    <button
                      type="button"
                      
                      className="absolute right-5 top-1/2 -translate-y-1/2 text-xl text-slate-400"
                    >
                     <FiEye />
                    </button>
                  </div></>}
               
                </div>

              </div>

              <div className="flex flex-col gap-4 pt-2 sm:flex-row">
                <button
                  type="button"
                  onClick={() => router.push("/signup")}
                  className="h-[72px] rounded-[20px] border-2 border-violet-600 px-8 text-lg font-bold text-violet-600 transition hover:bg-violet-50"
                >
                  Back
                </button>
               {isLoading ? (        <button
                disabled
                  type="submit"
                  className="h-[72px] flex-1 rounded-[20px] bg-gradient-to-r from-blue-500 to-violet-600 text-lg font-extrabold text-white shadow-lg shadow-violet-200 transition hover:scale-[1.01] cursor-not-allowed opacity-50"
                >
                  Create Company Account
                </button>):(        <button
                  type="submit"
                  className="h-[72px] flex-1 rounded-[20px] bg-gradient-to-r from-blue-500 to-violet-600 text-lg font-extrabold text-white shadow-lg shadow-violet-200 transition hover:scale-[1.01]"
                >
                  Create Company Account
                </button>)}
        
              </div>

              <p className="pt-1 text-center text-base text-slate-500">
                Already have an account?{" "}
                <Link
                  href="/login"
                  className="font-extrabold text-violet-600 hover:underline"
                >
                  Log In
                </Link>
              </p>

            </form>
          </div>
        </section>
      </div>
    </main>
    </div>
  )
}
