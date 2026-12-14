'use client'

import CourseCard from '@/app/_Components/CourseCard/CourseCard';
import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import React from 'react'

export default function UserCourses() {
    const router = useRouter()
      // Get user courses
  const {
    data: userData,
    isPending,
    isError: userError,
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

  if(isPending){
    return <p className='py-8 text-center text-slate-500'>Loading your enrollments</p>
  }
if(userError){
      <p className="py-10 text-center text-red-500">
        Failed to load courses. Please try again.
      </p>}
  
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
