"use client";

import { LuBuilding2 } from "react-icons/lu";
import { FiLoader, FiSave, FiX } from "react-icons/fi";
import Link from "next/link";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { editCompanyProfile } from "@/app/apis/company/editProfile.action";
import { unwrapAction } from "@/utilities/actionResult";
import { useForm } from "react-hook-form";
import StatesHandler from "@/app/_Components/StatesHandler/StatesHandler";
import EditCompanyFormSkeleton from "../EditCompanyFormSkeleton/EditCompanyFormSkeleton";
import { useEffect } from "react";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

import {  FiMapPin } from "react-icons/fi";
import CompanyLogoCom from "../CompanyLogoCom/CompanyLogoCom";
export default function EditCompanyForm() {
  const queryClient = useQueryClient();
  const router = useRouter()
  // Form Data
  const {
    register,
    handleSubmit,
    reset,
    
  } = useForm({
    defaultValues: {
      companyName: "",
      email: "",
      description: "",
      address: "",
    },
  });

  // Get Company Profile
  const {
    data: company,
    isPending,
    isError,
    error,
    refetch,
    isFetching,
  } = useQuery({
    queryKey: ["companyProfile"],
    queryFn: async () => {
      const res = await fetch("/api/company/dashboard");
      const payload = await res.json();

      if (!res.ok) {
        throw new Error(
          payload.message || "Failed to fetch company profile"
        );
      }

      return payload;
    },
  });

  // Fill Form With Company Data
  useEffect(() => {
    if (company) {
      reset(
        {
          companyName: company.companyName || "",
          email: company.email || "",
          description: company.description || "",
          address: company.address || "",
        },
        {
          keepDirtyValues: true,
        }
      );
    }
  }, [company, reset]);

  // Edit Company Profile
  const {
    mutate,
    isPending: isUpdating,
    isError: isUpdateError,
    error: updateError,
    isSuccess: isUpdateSuccess,
  } = useMutation({
    mutationFn: unwrapAction(editCompanyProfile),

    onSuccess: async (_, variables) => {
      reset(variables);
      toast.success('Updated Successfully')
      router.push('/company/profile')
      await queryClient.invalidateQueries({
        queryKey: ["companyProfile"],
      });
    },
  });

  // Submit Form
  function handleEdit(data) {
    mutate(data);
  }

  // Loading State
  if (isPending) {
    return (
      <StatesHandler
        type="loading"
        skeleton={<EditCompanyFormSkeleton />}
      />
    );
  }

  // Error State
  if (isError && !company) {
    return (
      <StatesHandler
        type="error"
        title="Couldn't load company information"
        description={
          error?.message || "Please try again later."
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
    );
  }

  // Empty State
  if (!company?._id) {
    return (
      <StatesHandler
        type="empty"
        icon={LuBuilding2}
        title="No company profile found"
        description="Your company information is currently unavailable."
      />
    );
  }

const inputClasses =
  "w-full min-h-[50px] rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-violet-500 focus:bg-white focus:ring-2 focus:ring-violet-100 md:text-base";
  const labelClasses =
  "mb-2.5 block text-sm font-semibold text-slate-700";
  return (
    <form
onSubmit={handleSubmit(handleEdit)}
      
      className="w-full mx-auto max-w-5xl overflow-hidden rounded-[25px] border border-[#E9ECF3] bg-white shadow-sm"
    >
     {/* Company Banner */}

<div className="flex flex-col items-center gap-6 bg-gradient-to-r from-[#254495] via-[#4939A1] to-[#6230A0] px-6 py-8 text-white sm:flex-row md:px-8">

  <CompanyLogoCom
    image={company?.logo?.url}
    alt={`${company?.companyName || "Company"} logo`}
  />

  <div className="min-w-0 text-center sm:text-left">
    <h3 className="break-words text-xl font-bold md:text-3xl">
      {company?.companyName || "Company"}
    </h3>

    <div className="mt-2 flex items-center justify-center gap-2 text-sm text-indigo-200 sm:justify-start">
      <FiMapPin size={16} />

      <span>
        {company?.address || "No address provided"}
      </span>
    </div>

    <p className="mt-4 text-xs text-white/70">
      Manage your company logo and profile information.
    </p>

    <p className="mt-1 text-xs text-white/60">
      Image files up to 2MB.
    </p>
  </div>
</div>
<div className="px-5 pt-7 md:px-8">
  <h2 className="text-xl font-bold text-slate-800">
    Company Information
  </h2>

  <p className="mt-1 text-sm text-slate-500">
    Manage your company details and public information.
  </p>

  <div className="mt-5 border-b border-slate-100" />
</div>
      {/* Company Information */}
      <div className="grid grid-cols-1 gap-x-6 gap-y-7 p-5 md:grid-cols-2 md:p-8">

        {/* Company Name */}
        <div>
          <label
            htmlFor="companyName"
            className={labelClasses}
          >
            Company Name
          </label>

          <input
            id="companyName"
            {...register('companyName')}
            type="text"
            placeholder="Enter company name"
           
            className={inputClasses}
          />
        </div>

        {/* Company Email */}
        <div>
          <label
            htmlFor="email"
            className={labelClasses}
          >
            Company Email
          </label>

          <input
            id="email"
             {...register('email')}
            type="email"

            className={`${inputClasses} bg-slate-50 text-slate-500`}
          />
        </div>

        {/* Company Description */}
        <div className="md:col-span-2">
          <label
            htmlFor="description"
            className={labelClasses}
          >
            Company Description
          </label>

          <textarea
            id="description"
             {...register('description')}
            placeholder="Write a description about your company"
           
            className={`${inputClasses} min-h-[130px] resize-y`}
          />
        </div>

        {/* Company Address */}
        <div className="md:col-span-2">
          <label
            htmlFor="address"
            className={labelClasses}
          >
            Company Address
          </label>

          <input
            id="address"
              {...register('address')}
            type="text"
            placeholder="Enter company address"
         
            className={inputClasses}
          />
        </div>
      </div>

      {/* Form Actions */}
      <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 px-5 py-6 md:px-8">

        <Link
          href="/company/profile"
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
        >
          <FiX size={18} />
          Cancel
        </Link>

    <button
  type="submit"
  disabled={isUpdating}
  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
>
  {isUpdating ? (
    <>
      <FiLoader size={18} className="animate-spin" />
      Saving Changes...
    </>
  ) : (
    <>
      <FiSave size={18} />
      Save Changes
    </>
  )}
</button>

      </div>
    </form>
  );
}