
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
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { editCourseProgress } from "@/app/apis/courses/editCourseProgress.action";
import { unwrapAction } from "@/utilities/actionResult";
import { dropCourse } from "@/app/apis/courses/dropCourse.action";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import EnrollmentButton from "@/app/_Components/EnrollmentButton/EnrollmentButton";
import StatesHandler from "@/app/_Components/StatesHandler/StatesHandler";
import MyEnrollmentSkeleton from "../EnrollmentsSkeleton/EnrollmentSkeleton";




export default function MyEnrollment({id}) {

// get course
const {
  data,
  isPending,
  isError,
  error,
  refetch,
} = useQuery({
  queryKey: ["enrollment", id],
  queryFn: async () => {
    const response = await fetch(`/api/user/userEnrollment/${id}`);

    if (!response.ok) {
      throw new Error("Failed to load course enrollment");
    }

    const payload = await response.json();
    return payload?.results;
  },
});

const queryClient = useQueryClient();

// update progress
const {
  mutate: EditProgressMutate,
  isPending: isUpdatingProgress,
} = useMutation({
  mutationFn: ({ courseId, progress }) =>
    unwrapAction(editCourseProgress)(courseId, { progress }),

  onSuccess: (response) => {
    toast.success(response.message || "Progress updated successfully");

    queryClient.invalidateQueries({
      queryKey: ["enrollment", id],
    });

   
    queryClient.invalidateQueries({
      queryKey: ["enrollmentsCourses"],
    });
  },

  onError: (error) => {
    toast.error(error.message || "Failed to update progress");
  },
});
// drop course

const {
  mutate: dropCourseMutate,
  isPending: isDropping,
} = useMutation({
  mutationFn: unwrapAction(dropCourse),

  onSuccess: (response) => {
    toast.success(response.message || "Course dropped successfully");

    queryClient.invalidateQueries({
      queryKey: ["enrollment", id],
    });

    queryClient.invalidateQueries({
      queryKey: ["myEnrollments"],
    });
    queryClient.invalidateQueries({
      queryKey: ["enrollmentsCourses"],
    });
  },

  onError: () => {
    toast.error("Failed to drop course");
  },
});

function handleDropCourse() {
  dropCourseMutate(id);
}


// lessons
 const lessons = data?.course?.courseLinks || [];
 const progress = data?.progress || 0;
const completedLessons = Math.round(
  (progress / 100) * lessons.length
);
const progressPercentage = Math.min(100, Math.max(0, progress));
const isFinished = progressPercentage >= 100;
const motivation = isFinished
  ? { title: "Course completed!", text: "You finished all the lessons. Well done!" }
  : progressPercentage === 0
    ? { title: "Ready to start?", text: "Finish the first lesson to start tracking your progress." }
    : { title: "Keep going!", text: `You're ${progressPercentage}% through this course. Great progress!` };
const lessonUrl = (lesson) =>
  typeof lesson === "string" ? lesson : lesson?.url;
// The first lesson not done yet (or the last one when the course is finished).
const nextLessonUrl = lessonUrl(
  lessons[Math.min(completedLessons, lessons.length - 1)]
);
if (isPending) {
  return <MyEnrollmentSkeleton />;
}

if (isError) {
  return (
    <StatesHandler
      type="error"
      title="Couldn't load your enrollment"
      description={error?.message || "Something went wrong. Please try again."}
      action={
        <button
          onClick={() => refetch()}
          className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-violet-700"
        >
          Try Again
        </button>
      }
    />
  );
}

if (!data) {
  return (
    <StatesHandler
      type="empty"
      icon={FiBookOpen}
      title="Enrollment not found"
      description="We couldn't find this course enrollment."
    />
  );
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
   

<section className="relative overflow-hidden rounded-[28px] border border-violet-100 bg-gradient-to-br from-slate-50 via-violet-50 to-blue-100">
  <div className="absolute -right-16 -top-20 size-60  rounded-full bg-violet-300/30 blur-3xl" />
  <div className="absolute -bottom-20 -left-16 size-50 rounded-full bg-blue-300/30 blur-3xl" />

  <div className="relative grid items-center gap-8 p-7 md:grid-cols-[1.3fr_0.7fr] md:p-10">
    <div>
      <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-bold text-emerald-700">
        <FiCheck />
        {data?.status}
      </span>

      <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-950 md:text-4xl">
        {data?.course?.title}
      </h1>

      <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600 md:text-base">
        {data?.course?.description}
      </p>

      <div className="mt-7 flex flex-wrap gap-3">
        <div className="flex items-center gap-2 rounded-xl border border-white bg-white/80 px-4 py-3 text-sm font-semibold capitalize text-slate-700 shadow-sm">
          <FiBarChart2 className="text-lg text-violet-600" />
          {data?.course?.level}
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-white bg-white/80 px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm">
          <FiBookOpen className="text-lg text-violet-600" />
          {lessons.length} Lessons
        </div>
      </div>
    </div>

    <div className="hidden items-center justify-center md:flex">
      <div className="flex size-30 items-center justify-center rounded-[40px] bg-gradient-to-br from-blue-500 to-violet-600 shadow-xl shadow-violet-300/40 ">
        <FiBookOpen className="text-5xl text-white" />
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
             background: `conic-gradient(#7957D5 ${progressPercentage}%, #e9e5f5 ${progressPercentage}% 100%)`,
            }}
          >
            <div className="flex h-[104px] w-[104px] items-center justify-center rounded-full bg-white">
              <span className="text-2xl font-extrabold text-slate-950">
               {data?.progress}%
              </span>
            </div>
          </div>

          <div className="w-full flex-1">

            <h2 className="text-xl font-extrabold text-slate-950">
              Your Progress
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              {completedLessons} of {lessons.length} lessons completed
            </p>

            <div className="mt-5 h-3 w-full overflow-hidden rounded-full bg-slate-100">
            <div
  className="h-full rounded-full bg-gradient-to-r from-blue-500 to-violet-600 transition-all duration-500"
  style={{ width: `${progressPercentage}%` }}
/>
            </div>

            <p className="mt-3 text-xs font-semibold text-violet-600">
              {isFinished
                ? "All lessons completed."
                : progressPercentage === 0
                  ? "Mark each lesson as completed when you finish it."
                  : "Keep learning. You're making progress!"}
            </p>

          </div>
{data?.status === "dropped" ? (
    <EnrollmentButton
            id={id}
            cls="inline-flex h-12 shrink-0 items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 px-6 text-sm font-bold text-white shadow-md transition hover:shadow-lg"
          >
            <FiPlay />
            Continue Learning and Enroll Again
            <FiArrowRight />
          </EnrollmentButton>
) : (
  <a
    href={nextLessonUrl || undefined}
    target="_blank"
    rel="noopener noreferrer"
    aria-disabled={!nextLessonUrl}
    className={`inline-flex h-12 shrink-0 items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 px-6 text-sm font-bold text-white shadow-md transition hover:shadow-lg ${nextLessonUrl ? "" : "pointer-events-none opacity-50"}`}
  >
    <FiPlay />
    Continue Learning
    <FiArrowRight />
  </a>
)}
{data?.status === "enrolled" && (
  <button
    type="button"
    onClick={handleDropCourse}
    disabled={isDropping}
    className="inline-flex h-12 shrink-0 items-center justify-center rounded-xl border border-red-200 bg-white px-5 text-sm font-bold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
  >
    {isDropping ? "Dropping..." : "Drop Course"}
  </button>
)}
        </div>
      </section>

    {/* Curriculum */}
<section>
  <div className="mb-6 flex items-center justify-between gap-3">
    <div>
      <h2 className="flex items-center gap-3 text-xl font-extrabold text-slate-950">
        <FiBookOpen className="text-2xl text-violet-600" />
        Course Curriculum
      </h2>

      <p className="mt-2 text-sm text-slate-500">
        Track your learning progress lesson by lesson.
      </p>
    </div>

    <span className="rounded-full bg-violet-50 px-4 py-2 text-xs font-bold text-violet-600">
      {completedLessons} / {lessons.length} Completed
    </span>
  </div>

  <div className="space-y-3">
    {lessons.map((lesson, index) => {
      const isCompleted = index < completedLessons;

      const lessonProgress = Math.round(
        ((index + 1) / lessons.length) * 100
      );

      return (
        <div
          key={index}
          className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-violet-200 hover:shadow-sm"
        >
          <div className="flex min-w-0 items-center gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-sm font-bold text-violet-600">
              {String(index + 1).padStart(2, "0")}
            </span>

            <div className="min-w-0">
              <h3 className="text-sm font-bold text-slate-900">
                Lesson {index + 1}
              </h3>

              <p className="mt-1 text-xs text-slate-500">
                {isCompleted
                  ? "You've completed this lesson"
                  : index === completedLessons
                    ? `Up next: finish it to reach ${lessonProgress}%`
                    : "Not started yet"}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            {/* Complete Lesson */}
            <button
              type="button"
              disabled={isCompleted || isUpdatingProgress}
              onClick={() =>
                EditProgressMutate({
                  courseId: data.course._id,
                  progress: lessonProgress,
                })
              }
              className={`flex h-9 w-9 items-center justify-center rounded-full border-2 transition ${
                isCompleted
                  ? "border-emerald-500 bg-emerald-500 text-white"
                  : "border-slate-300 text-transparent hover:border-violet-500"
              } disabled:cursor-not-allowed`}
              title={isCompleted ? "Completed" : "Mark as completed"}
              aria-label={
                isCompleted
                  ? `Lesson ${index + 1} completed`
                  : `Mark lesson ${index + 1} as completed`
              }
            >
              <FiCheck className="text-lg" />
            </button>

            {/* Open Lesson */}
            <a
              href={lessonUrl(lesson)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open lesson ${index + 1}`}
              className="flex h-9 items-center gap-2 rounded-xl bg-violet-50 px-3 text-xs font-bold text-violet-600 transition hover:bg-violet-100"
            >
              <FiPlay />
              <span className="hidden sm:inline">Open Lesson</span>
              <FiArrowRight />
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
            {motivation.title}
          </h3>

          <p className="mt-1 text-sm text-slate-600">
            {motivation.text}
          </p>
        </div>

      </section>

    </div>
  );
}
