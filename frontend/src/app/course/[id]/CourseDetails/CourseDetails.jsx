'use client'
import EnrollmentButton from "@/app/_Components/EnrollmentButton/EnrollmentButton";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import Link from "next/link";
import {
  FiArrowLeft,
  FiUser,
  FiClock,
  FiBookOpen,
  FiChevronRight,
  FiPlay,
} from "react-icons/fi";
import { PulseLoader } from "react-spinners";

export default function CourseDetails({id}) {
 const {
    data: courseData,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["courseDetails", id],
    queryFn: async () => {
      const response = await fetch(`/api/course/${id}`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch course");
      }

      return data;
    },
    enabled: !!id,
  });

    if (isLoading) {
    return   <PulseLoader
        color="#000"
        className=" min-h-screen flex items-center justify-center"
      />;
  }

  if (isError) {
    return (
      <p className="p-6 text-red-500">
        {error.message}
      </p>
    );
  }

  return (
    <div>
           {/* hero */}
      <section>

      
      <Link
        href="/courses"
        className="mb-8 inline-flex items-center gap-3 text-[14px] font-medium text-slate-500 transition hover:text-violet-600"
      >
        <FiArrowLeft className="text-[17px]" />
        Back to Courses
      </Link>

      {/* Course Card */}
      <div className="overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-sm">

        {/* Course Image */}
        <div className="relative h-[410px] w-full overflow-hidden">

          <Image
            src={courseData?.results?.imageUrl || "/images/courses1.png"}
            alt={ courseData?.results?.title}
            fill
            priority
            className="object-cover"
          />

          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

          {/* Course Title */}
          <div className="absolute bottom-8 left-8">

            <span className="inline-flex rounded-full bg-white px-4 py-1.5 text-[12px] font-bold text-violet-600">
              {courseData?.results?.level}
            </span>

            <h1 className="mt-4 text-[36px] font-extrabold text-white">
            { courseData?.results?.title}
            </h1>

          </div>
        </div>

        {/* Details */}
        <div className="px-8 py-8">

          {/* Meta Info */}
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4 text-[14px] font-medium text-slate-500">

            <div className="flex items-center gap-2">
              <FiUser className="text-[18px] text-blue-600" />
              <span>{ courseData?.results?.provider}</span>
            </div>

            <div className="flex items-center gap-2">
              <FiClock className="text-[18px] text-violet-600" />
              <span>{ courseData?.results?.durationHours} hours</span>
            </div>

            <div className="flex items-center gap-2">
              <FiBookOpen className="text-[18px] text-blue-600" />
              <span>{ courseData?.results?.courseLinks?.length} lessons</span>
            </div>

            <div className="flex items-center gap-2 text-violet-600">
              <FiChevronRight className="text-[18px]" />
              <span>{ courseData?.results?.category}</span>
            </div>

          </div>

          {/* Description */}
          <p className="mt-7 text-[15px] font-medium leading-7 text-slate-500">
        { courseData?.results?.description}
          </p>

          {/* Start Learning */}
           <EnrollmentButton id={ courseData?.results?._id} cls="mt-7 inline-flex h-12 items-center gap-3 rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 px-7 text-[14px] font-bold text-white shadow-md transition hover:shadow-lg">
            <FiPlay className="text-[17px]" />
            Start Learning
            </EnrollmentButton>
   

        </div>

      </div>
    </section>
     <section className="mt-10">
    
          <h2 className="mb-6 text-[22px] font-extrabold text-slate-950">
            Course Curriculum
          </h2>
    
    
          
          {courseData?.results?.courseLinks .length > 0 ? <div className="overflow-hidden rounded-[22px] border border-slate-200 bg-white">
    
            { courseData?.results?.courseLinks.map((link, index) => (
              <a
                key={link}
                href={link}
                className="flex h-[78px]  hover:bg-gray-100 transition items-center justify-between border-b border-slate-100 px-8 last:border-none"
              >
    
                <div className="flex items-center gap-5">
    
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-violet-600 text-[14px] font-bold text-white">
                    {index+1}
                  </div>
    
    
                  <h3 className="text-[15px] font-semibold text-slate-900">
                    Lecture {index+1}
                  </h3>
    
                </div>
    
    
                <div className="flex items-center gap-8">
    
                  
    
                  <FiPlay className="text-[18px] text-violet-600" />
    
                </div>
    
              </a>
            ))}
    
          </div> :  (

    <div className="rounded-[22px] border border-dashed border-slate-300 bg-white px-6 py-12 text-center">

      <FiBookOpen className="mx-auto mb-4 text-3xl text-slate-400" />

      <h3 className="font-bold text-slate-700">
        No lessons available yet
      </h3>

      <p className="mt-2 text-sm text-slate-400">
        Course content will be added soon.
      </p>

    </div>

  )}
    
    </section>
    </div>
  )
}
