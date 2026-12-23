'use client'
import { formatMajor } from "@/utilities/labels";
import { FiBookOpen, FiBriefcase, FiEdit3, FiMail} from "react-icons/fi";
import Link from "next/link";
import {  useQuery } from '@tanstack/react-query';

import ProfilePhotoCom from '@/app/_Components/ProfilePhotoCom/ProfilePhotoCom';
import StatesHandler from "@/app/_Components/StatesHandler/StatesHandler";
import ProfileSkeleton from "./ProfileSkeleton";
import { uploadPhotoFn } from "@/app/apis/user/actions/uploadphoto.action";



export default function ProfileComp() {
 

  

// get profile data

const {
  data,
  isPending,
  isError,
  error,
  refetch,
} = useQuery({
  queryKey: ["userProfile"],
  queryFn: async () => {
    const response = await fetch("/api/user/userProfile");
    const payload = await response.json();

    if (!response.ok) {
      throw new Error(payload.message || "Failed to fetch profile");
    }

    return payload;
  },
});
if (isPending) {
  return <ProfileSkeleton />;
}

if (isError) {
  return (
    <StatesHandler
      type="error"
      title="Couldn't load your profile"
      description={error.message}
      action={
        <button
          onClick={() => refetch()}
          className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"
        >
          Try Again
        </button>
      }
    />
  );
}

  return (
       <div className="p-3 md:p-6">
      <div className=" lg:flex gap-4">

        {/* Left Profile Card */}
        <div className="lg:w-1/3">
             <section className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm">
         
              {/* Avatar */}
<div className="flex flex-col items-center">
  <ProfilePhotoCom
  image={data?.results?.profileImage}
  uploadFn={uploadPhotoFn}
  fieldName="photo"
  className="size-40 rounded-full border-[6px] border-violet-200 object-cover shadow-xl"
/>

  {/* Name */}
  <h2 className="mt-9 text-center text-2xl font-bold text-slate-950">
    {data?.results?.fullName}
  </h2>

  {/* Major */}
  <p className="mt-2 text-center text-md font-semibold text-slate-500">
    {formatMajor(data?.results?.major)}
  </p>
</div>
         
               <div className="my-8 h-px bg-slate-200" />
         
               {/* Contact Information */}
               <div className="space-y-4">
         
              
         
                 <div className="flex items-center gap-4">
                   <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                     <FiMail className="text-lg" />
                   </div>
         
                   <div className="min-w-0 flex-1">
                     <p className="text-sm font-semibold text-slate-500">
                       Email
                     </p>
         
                     <p className="mt-1 text-md text-slate-900 break-all">
                         {data?.results?.email}
                     </p>
                   </div>
                 </div>
         
                
               </div>
         
               {/* Statistics */}
<div className="mt-8 grid grid-cols-2 gap-4">
  <div className="rounded-[20px] border border-violet-100 bg-[#F7F7FF] p-3 text-center">
    <p className="text-3xl font-bold text-violet-600">
      {data?.results?.appliedJobsCount ?? 0}
    </p>

    <p className="mt-1 text-sm font-medium text-slate-500">
      Jobs Applied
    </p>
  </div>

  <div className="rounded-[20px] border border-violet-100 bg-[#F7F7FF] p-3 text-center">
    <p className="text-3xl font-bold text-violet-600">
      {data?.results?.enrolledCoursesCount ?? 0}
    </p>

    <p className="mt-1 text-sm font-medium text-slate-500">
      Enrolled Courses
    </p>
  </div>
</div>
         
             
             </section>
        </div>

        {/* Main Profile Content */}
        <div className="*:mt-4 mt-6 lg:mt-0 lg:w-2/3">
             <section className="rounded-[30px] border border-slate-100 bg-white p-8 shadow-sm">
          
                {/* Badge */}
                <span className="inline-flex rounded-full border border-violet-200 bg-violet-50 px-3 py-2 text-sm font-medium uppercase tracking-wide text-violet-600">
                  Hello, I&apos;m
                </span>
          
                {/* Name */}
                <h1 className="mt-7 text-2xl font-extrabold tracking-tight text-slate-950 md:text-3xl">
                     {data?.results?.fullName}
                </h1>
          
                {/* Job Title */}
                <p className="mt-4 bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-xl font-bold text-transparent ">
                    {formatMajor(data?.results?.major)}
                </p>
          
                {/* Description */}
                <p className="mt-8 max-w-3xl text-[17px] font-medium leading-8 text-slate-500">
                  {data?.results?.bio}
                </p>
          
            {/* Actions */}
<div className="mt-10 flex flex-wrap gap-4">

  <Link
    href="/settings"
    className="inline-flex p-4 items-center justify-center gap-3 rounded-xl border-2 border-violet-600 bg-white  text-[16px] font-bold text-violet-600 transition hover:bg-violet-50"
  >
    <FiEdit3 className="text-[22px]" />
    Edit Profile
  </Link>

</div>
              </section>

          <div id="skills">
            <section className="rounded-[30px] border border-slate-100 bg-white p-8 shadow-sm">
      
      <h2 className="text-2xl font-bold text-slate-950">
        Technical Skills
      </h2>

      <div className="mt-4 flex flex-wrap gap-4">
        {data?.results?.skills.map((skill) => (
          <span
            key={skill}
            className="rounded-[14px] border capitalize border-violet-200 bg-[#F8F7FF] px-4 py-2 text-[16px] font-semibold text-violet-600 transition hover:border-violet-300 hover:bg-violet-50"
          >
            {skill}
          </span>
        ))}
      </div>

    </section>
          </div>

        

          <div>
             <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  
               
{/* Experience */}
<div className="min-w-0 rounded-[28px] border border-slate-100 bg-white p-6 shadow-sm">

  <div className="mb-6 flex items-center gap-4">

    <div className="flex size-13 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
      <FiBriefcase className="text-2xl" />
    </div>

    <h3 className="text-lg font-semibold text-slate-950">
      Experience
    </h3>

  </div>

  {data?.results?.experience?.length > 0 ? (

    <div className="min-w-0 space-y-6">

      {data.results.experience.map((item, index) => (

        <div
          key={item._id || index}
          className="min-w-0 border-l-2 border-blue-200 pl-4"
        >

          <h4 className="wrap-anywhere text-base font-bold text-slate-900">
            {item.jobTitle}
          </h4>

          <p className="mt-1 wrap-anywhere text-sm font-semibold text-blue-600">
            {item.company}
          </p>

          <div className="mt-2 flex flex-wrap gap-2 text-xs text-slate-500">

            {item.duration && (
              <span className="wrap-anywhere">
                {item.duration}
              </span>
            )}

            {item.location && (
              <span className="wrap-anywhere">
                • {item.location}
              </span>
            )}

          </div>

          {item.description && (
            <p className="mt-3 whitespace-pre-wrap wrap-anywhere text-sm leading-6 text-slate-500">
              {item.description}
            </p>
          )}

        </div>

      ))}

    </div>

  ) : (

    <p className="py-5 text-center text-sm text-slate-400">
      No work experience added yet.
    </p>

  )}

</div>

            
                 
{/* Education */}
<div className="rounded-[28px] border border-slate-100 bg-white p-6 shadow-sm">

  <div className="mb-6 flex items-center gap-4">
    <div className="flex size-13 shrink-0 items-center justify-center rounded-2xl bg-violet-50 text-violet-600">
      <FiBookOpen className="text-2xl" />
    </div>

    <div>
      <h3 className="text-lg font-semibold text-slate-950">
        Education
      </h3>

     
    </div>
  </div>

  {data?.results?.education?.length > 0 ? (
    <div className="space-y-6">
      {data.results.education.map((item, index) => (
        <div
          key={index}
          className="border-l-2 border-violet-200 pl-5"
        >
          <h4 className="text-base font-bold text-slate-900">
            {item.degree}
          </h4>

          <p className="mt-1 text-sm font-semibold text-violet-600">
            {item.university}
          </p>

          <p className="mt-2 text-xs text-slate-500">
            {item.startDate
              ? new Date(item.startDate).getFullYear()
              : ""}
            {" - "}
            {item.endDate
              ? new Date(item.endDate).getFullYear()
              : ""}
          </p>

          {item.gpa && (
            <p className="mt-2 text-sm font-medium text-slate-600">
              GPA: {item.gpa}
            </p>
          )}
        </div>
      ))}
    </div>
  ) : (
    <p className="py-5 text-center text-sm text-slate-400">
      No education information added yet.
    </p>
  )}
</div>

                </section>
          </div>
        </div>

      

      </div>
    </div>
  )
}
