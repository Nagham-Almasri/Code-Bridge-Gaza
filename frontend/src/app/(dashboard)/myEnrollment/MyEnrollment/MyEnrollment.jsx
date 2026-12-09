
"use client";

import {
  FiArrowLeft,
  FiBookOpen,
  FiClock,
  FiUser,
  FiPlay,
  FiCheck,
  FiArrowRight,
  FiAward,
  FiBarChart2,
} from "react-icons/fi";

import Link from "next/link";
import { useMutation, useQuery } from "@tanstack/react-query";
import { editCourseProgress } from "@/app/apis/courses/editCourseProgress.action";

const course = {
  title: "Python for Beginners",
  description:
    "Learn Python programming from scratch, including variables, loops, functions and basic problem solving.",
  level: "Beginner",
  durationHours: 12,
  provider: "freeCodeCamp",
  progress: 40,
  courseLinks: [
    "https://example.com/lesson-1",
    "https://example.com/lesson-2",
    "https://example.com/lesson-3",
    "https://example.com/lesson-4",
    "https://example.com/lesson-5",
  ],
};

const completedCount = 2;

// Math.round(
//   (Number(data?.progress || 0) / 100) * data?.course?.courseLinks.length
// );

export default function MyEnrollment({id}) {

  const {data} = useQuery({
    queryFn:  async ()=>{
      const response = await fetch(`api/userEnrollment/${id}`)
      if(!response.ok){
        return null
      }
      const payload = await response.json()
      return payload?.results
    } , 
  queryKey:['enrollment', id]})
console.log(data,'data');

  const {mutate} = useMutation({mutationFn:editCourseProgress})

  function handleProgress(){
    mutate()
  }


  return (
    <div className="space-y-8">

      {/* Back */}
      <Link
        href="/courses"
        className="inline-flex items-center gap-3 text-sm font-semibold text-slate-500 transition hover:text-violet-600"
      >
        <FiArrowLeft />
        Back to Courses
      </Link>

      {/* Course Hero */}
      <section className="relative overflow-hidden rounded-[28px] border border-violet-100 bg-gradient-to-r from-blue-100 via-violet-100 to-purple-200">

        <div className="absolute -right-16 -top-20 h-72 w-72 rounded-full bg-violet-300/30 blur-3xl" />

        <div className="relative grid items-center gap-8 p-7 md:grid-cols-[1.3fr_0.7fr] md:p-10">

          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-xs font-bold text-emerald-700">
              <FiCheck />
              Enrolled
            </span>

            <h1 className="mt-5 text-2xl font-extrabold text-slate-950 md:text-3xl">
              {course.title}
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600 md:text-md">
              {course.description}
            </p>

            <div className="mt-7 flex flex-wrap gap-5 text-sm font-semibold text-slate-600">

              <div className="flex items-center gap-2">
                <FiBarChart2 className="text-lg text-violet-600" />
                {course.level}
              </div>

              <div className="flex items-center gap-2">
                <FiClock className="text-lg text-violet-600" />
                {course.durationHours} hours
              </div>

              <div className="flex items-center gap-2">
                <FiBookOpen className="text-lg text-violet-600" />
                {course.courseLinks.length} Lessons
              </div>

              <div className="flex items-center gap-2">
                <FiUser className="text-lg text-violet-600" />
                {course.provider}
              </div>

            </div>
          </div>

          <div className="hidden h-56 items-center justify-center md:flex">
            <div className="flex h-48 w-48 items-center justify-center rounded-[40px] bg-gradient-to-br from-blue-500 to-violet-600 shadow-xl shadow-violet-300/40">
              <FiBookOpen className="text-7xl text-white" />
            </div>
          </div>

        </div>
      </section>

      {/* Progress */}
      <section className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm md:p-8">

        <div className="flex flex-col items-center gap-6 md:flex-row">

          {/* Circular Progress */}
          <div
            className="relative flex h-32 w-32 shrink-0 items-center justify-center rounded-full"
            style={{
              background: `conic-gradient(#7957D5 40%, #e9e5f5 40% 100%)`,
            }}
          >
            <div className="flex h-[104px] w-[104px] items-center justify-center rounded-full bg-white">
              <span className="text-2xl font-extrabold text-slate-950">
                40%
              </span>
            </div>
          </div>

          <div className="w-full flex-1">

            <h2 className="text-xl font-extrabold text-slate-950">
              Your Progress
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              2 of 5 lessons completed
            </p>

            <div className="mt-5 h-3 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full w-[40%] rounded-full bg-gradient-to-r from-blue-500 to-violet-600"
              />
            </div>

            <p className="mt-3 text-xs font-semibold text-violet-600">
              Keep learning. You're making progress!
            </p>

          </div>

          <button
            type="button"
            className="inline-flex h-12 shrink-0 items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 px-6 text-sm font-bold text-white shadow-md transition hover:shadow-lg"
          >
            <FiPlay />
            Continue Learning
            <FiArrowRight />
          </button>

        </div>
      </section>

      {/* Curriculum */}
      <section>

        <div className="mb-6 flex items-center justify-between">

          <h2 className="flex items-center gap-3 text-xl font-extrabold text-slate-950">
            <FiBookOpen className="text-2xl text-violet-600" />
            Course Curriculum
          </h2>

          <span className="text-sm font-semibold text-slate-500">
            5 Lessons
          </span>

        </div>

        <div className="space-y-3">

          {course.courseLinks.map((url, index) => {

            const isCompleted = index < completedCount;

            return (
              <div
                key={url}
                className={`flex flex-col gap-4 rounded-2xl border p-5 transition sm:flex-row sm:items-center sm:justify-between ${
                  isCompleted
                    ? "border-emerald-100 bg-emerald-50/40"
                    : "border-slate-200 bg-white hover:border-violet-200 hover:bg-violet-50/30"
                }`}
              >

                <div className="flex items-center gap-4">

                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${
                      isCompleted
                        ? "bg-emerald-500 text-white"
                        : "bg-violet-100 text-violet-600"
                    }`}
                  >
                    {isCompleted ? (
                      <FiCheck className="text-xl" />
                    ) : (
                      <FiPlay className="text-lg" />
                    )}
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-slate-900">
                      Lesson {index + 1}
                    </h3>
      
                  </div>

                </div>

                <div className="flex items-center justify-between gap-4">

                  <span
                    className={`rounded-full px-2 py-1.5 text-xs font-semibold ${
                      isCompleted
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-violet-100 text-violet-700"
                    }`}
                  >
                    {isCompleted ? "Completed" : "Pending"}
                  </span>

                  <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-slate-500">

                    <input
                      type="checkbox"
                      defaultChecked={isCompleted}
                      className="h-5 w-5 cursor-pointer accent-violet-600"
                    />

                  

                  </label>

                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-violet-600 transition hover:text-blue-600"
                    aria-label={`Open lesson ${index + 1}`}
                  >
                    <FiArrowRight className="text-xl" />
                  </a>

                </div>

              </div>
            );
          })}

        </div>
      </section>

      {/* Motivation */}
      <section className="flex items-center gap-5 rounded-[24px] bg-gradient-to-r from-violet-100 to-blue-100 p-6">

        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-3xl text-amber-500 shadow-sm">
          <FiAward />
        </div>

        <div>
          <h3 className="font-extrabold text-slate-950">
            Keep going!
          </h3>

          <p className="mt-1 text-sm text-slate-600">
            You're 40% through this course. Great progress!
          </p>
        </div>

      </section>

    </div>
  );
}
