'use client'
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiBookOpen } from "react-icons/fi";
import { AvailableCoursesSkeleton } from "../DashboardSkeleton/DashboardSkeleton";
import StatesHandler from "@/app/_Components/StatesHandler/StatesHandler";



export default function AvailableCourses() {
    // get recommended courses
const {
  data: recommendCourse,
  isPending: coursesPending,
  isError: coursesError,
} = useQuery({
  queryKey: ["recommend courses"],
  queryFn: async () => {
    const data = await fetch("/api/user/recommendedCourses");
    const response = await data.json();

    if (!data.ok) {
      throw new Error(response.message || "Failed to fetch courses");
    }

    return response;
  },
});


  
  return (
    <section className="overflow-hidden rounded-[28px] border border-slate-200 bg-white">

      {/* Header */}
      <div className="sm:flex items-center justify-between border-b border-slate-100 px-7 py-7">
        <h2 className=" font-extrabold text-slate-950">
          Recommended Courses
        </h2>

        <Link
          href="/courses"
          className="mt-3 sm:mt-0 flex items-center gap-2 text-sm font-semibold text-blue-600 transition hover:text-violet-600"
        >
          View All Courses
          <FiArrowRight className="text-lg" />
        </Link>
      </div>

   
     {/* Courses */}
<div className="px-8 py-7">

{coursesPending ? (
  <AvailableCoursesSkeleton />
  ) : coursesError ? (
    <StatesHandler
      type="error"
      icon={FiBookOpen}
      title="Couldn't load recommended courses"
      description="Something went wrong while loading courses. Please try again later."
    />
  ) : !recommendCourse?.results?.length ? (
    <StatesHandler
      icon={FiBookOpen}
      title="No recommended courses yet"
      description="Explore our courses and find something new to learn."
      action={
        <Link
          href="/courses"
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 px-5 py-2.5 text-xs font-bold text-white"
        >
          Explore Courses
          <FiArrowRight />
        </Link>
      }
    />
  ) : (
    <div className="space-y-7">
      {recommendCourse?.results?.map((course) => (
             <div
              key={course?.course?._id}
              className="md:flex items-center justify-between gap-5  rounded-[22px] border border-transparent px-5 py-4 transition-all duration-200 hover:border-[#D4E1FF] hover:bg-[#F7FAFF]"
            >

            <div className="flex items-center gap-5">
       {/* Course Image */}
<div className="relative flex h-[72px] w-[72px] shrink-0 items-center justify-center overflow-hidden rounded-[18px] bg-violet-50">
  {course?.course?.imageUrl ? (
    <Image
      src={course?.course?.imageUrl}
      alt={course?.title || "Course image"}
      fill
      sizes="72px"
      className="object-cover"
    />
  ) : (
    <div className="flex h-full w-full flex-col items-center justify-center gap-1 text-violet-500">
      <FiBookOpen className="text-2xl" />
      
    </div>
  )}
</div>

              {/* Course Info */}
              <div className="min-w-0 flex-1">
                <h3 className="sm:text-[15px] capitalize text-[13px] font-extrabold text-slate-950 transition-colors duration-200 group-hover:text-blue-600">
                  {course?.course?.title}
                </h3>

                <div className="mt-1 flex flex-wrap items-center gap-3">
                  <span className="rounded-full capitalize bg-violet-50 px-3 py-1 text-[12px] font-semibold text-violet-600">
                    {course?.course?.category}
                  </span>

                  <span className="text-[12px] capitalize font-medium text-slate-500">
                 {course?.course?.level}
                  </span>
                </div>
              </div>

              {/* View Course */}
            </div>
              <Link
                href={`course/${course?.course?._id}`}
                className="mt-3 md:mt-0 flex shrink-0 items-center gap-2 text-[12px] font-semibold text-blue-600 transition hover:text-violet-600  duration-200 group-hover:translate-x-1"
              >
                View Course
                <FiArrowRight className="text-lg" />
              </Link>

            </div>
      ))}
    </div>
  )}

</div>
    </section>
  );
}