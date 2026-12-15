'use client'

import CourseCard from '@/app/_Components/CourseCard/CourseCard';
import StatesHandler from '@/app/_Components/StatesHandler/StatesHandler';
import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import React from 'react'
import CourseSkeleton from '../CourseSkeleton/CourseSkeleton';

export default function UserCourses() {
    const router = useRouter()
      // Get user courses
const {
  data: userData,
  isPending,
  isError: userError,
  error,
  refetch,
} = useQuery({
    queryKey: ["enrollmentsCourses"],
    queryFn: async () => {
      const response = await fetch("/api/user/userCourses");
      const data = await response.json();

      if (!response.ok) {
        router.push('/login')
        throw new Error(data.message || "Must login first");
      }

      return data;
    },
  });
 ;
  const enrollments = userData?.results?.filter(
  (item) => item.course !== null
) || [];
if (isPending) {
  return <CourseSkeleton count={3} />;
}

if (userError) {
  return (
    <StatesHandler
      type="error"
      title="Couldn't load your courses"
      description={error?.message || "Failed to load enrolled courses."}
      action={
        <button
          onClick={() => refetch()}
          className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-700"
        >
          Try Again
        </button>
      }
    />
  );
}
  return (
            <section>
              <div className="mb-7">
                <h2 className="text-[23px] font-extrabold text-slate-950">
                  Your Courses
                </h2>
    
                <p className="mt-1 text-[13px] font-medium text-slate-500">
                  Courses you have already added or enrolled in.
                </p>
              </div>
    
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
    
                {enrollments?.length > 0 ? (
                  enrollments.map((item) => (
                    <CourseCard
                      key={item._id}
                      course={item}
                      href={`/myEnrollment/${item?.course?._id}`}
                    />
                  ))
                ) : (
                  <p className="col-span-full py-8 text-center text-slate-500">
                    You haven't enrolled in any courses yet.
                  </p>
                )}
    
              </div>
            </section>
    
  )
}
