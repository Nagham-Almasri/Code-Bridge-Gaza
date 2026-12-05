
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FiArrowLeft,
  FiBookOpen,
  FiImage,
  FiLink,
  FiPlus,
  FiTrash2,
  FiVideo,
} from "react-icons/fi";

const demoCourse = {
  title: "React Fundamentals",
  category: "Frontend Development",
  description:
    "Learn React from scratch and build modern web applications with hooks, context, and best practices.",
  skills: "HTML, CSS, JavaScript",
  difficulty: "Beginner",
  instructor: "Ahmed Hassan",
  duration: "8 weeks",
  videoUrl: "https://www.youtube.com/watch?v=SqcY0GIETPk",
  lessons: [
    {
      id: 1,
      title: "Introduction to React",
      videoUrl: "https://www.youtube.com/watch?v=SqcY0GIETPk",
    },
  ],
};

export default function EditCourse({ id, course = demoCourse }) {
  const router = useRouter();

  const [formData, setFormData] = useState({
    title: course.title,
    category: course.category,
    description: course.description,
    skills: course.skills,
    difficulty: course.difficulty,
    instructor: course.instructor,
    duration: course.duration,
    videoUrl: course.videoUrl,
  });

  const [lessons, setLessons] = useState(course.lessons);
  const [thumbnail, setThumbnail] = useState(null);
  const [thumbnailPreview, setThumbnailPreview] = useState(null);
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    return () => {
      if (thumbnailPreview) {
        URL.revokeObjectURL(thumbnailPreview);
      }
    };
  }, [thumbnailPreview]);

  const inputStyle =
    "h-[58px] w-full rounded-[20px] border border-[#DCE3F2] bg-white px-5 text-base text-slate-800 outline-none transition placeholder:text-[#94A3B8] focus:border-violet-400 focus:ring-2 focus:ring-violet-100";

  const labelStyle =
    "mb-3 block text-base font-semibold text-slate-900";

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
    setFeedback("");
  };

  const addLesson = () => {
    setLessons((prev) => [
      ...prev,
      {
        id: Date.now(),
        title: "",
        videoUrl: "",
      },
    ]);
  };

  const removeLesson = (id) => {
    setLessons((prev) =>
      prev.filter((lesson) => lesson.id !== id)
    );
  };

  const updateLesson = (id, field, value) => {
    setLessons((prev) =>
      prev.map((lesson) =>
        lesson.id === id
          ? { ...lesson, [field]: value }
          : lesson
      )
    );
    setFeedback("");
  };

  const handleThumbnailChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    setThumbnail(file);
    setThumbnailPreview(URL.createObjectURL(file));
    setFeedback("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // UI only - No API integration yet
    setFeedback(
      "UI preview only — changes are not saved to the server yet."
    );

    console.log({
      id,
      ...formData,
      thumbnail,
      lessons,
    });
  };

  const handleCancel = () => {
    router.push(
      id
        ? `/dashboard/admin/courses/${id}`
        : "/dashboard/admin/courses"
    );
  };

  return (
    <div className="mx-auto w-full max-w-[1400px]">

      {/* Back Navigation */}
      <Link
        href="/dashboard/admin/courses"
        className="mb-7 inline-flex items-center gap-3 text-lg font-semibold text-indigo-600 transition hover:text-violet-700"
      >
        <FiArrowLeft className="text-xl" />
        Back to Courses Management
      </Link>

      {/* Main Card */}
      <div className="overflow-hidden rounded-[30px] border border-slate-100 bg-white shadow-[0_15px_45px_rgba(40,55,120,0.08)]">

        {/* Hero Header */}
        <div className="relative overflow-hidden bg-gradient-to-r from-[#29459A] to-[#6430A8] px-8 py-12 text-white md:px-12 md:py-12">

          <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-white/[0.06]" />

          <div className="pointer-events-none absolute -bottom-44 left-1/3 h-80 w-80 rounded-full bg-white/[0.06]" />

          <div className="relative z-10">

            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-[22px] bg-white/15 text-3xl shadow-inner">
              <FiBookOpen />
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl">
              Edit Course
            </h1>

            <p className="mt-3 text-base text-white/75 md:text-lg">
              Publish course content for CodeBridge Gaza developers.
            </p>

          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>

          <div className="space-y-9 px-6 py-9 md:px-12 md:py-12">

            {/* Course Title & Category */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

              <div>
                <label className={labelStyle}>
                  Course Title
                </label>

                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) =>
                    handleChange("title", e.target.value)
                  }
                  className={inputStyle}
                  required
                />
              </div>

              <div>
                <label className={labelStyle}>
                  Course Category
                </label>

                <input
                  type="text"
                  value={formData.category}
                  onChange={(e) =>
                    handleChange("category", e.target.value)
                  }
                  className={inputStyle}
                  required
                />
              </div>

            </div>

            {/* Description */}
            <div>
              <label className={labelStyle}>
                Course Description
              </label>

              <textarea
                rows={5}
                value={formData.description}
                onChange={(e) =>
                  handleChange("description", e.target.value)
                }
                className="min-h-[145px] w-full resize-y rounded-[20px] border border-[#DCE3F2] bg-white px-5 py-5 text-base text-slate-800 outline-none transition focus:border-violet-400 focus:ring-2 focus:ring-violet-100"
                required
              />
            </div>

            {/* Skills & Difficulty */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

              <div>
                <label className={labelStyle}>
                  Required Skills
                </label>

                <input
                  type="text"
                  value={formData.skills}
                  onChange={(e) =>
                    handleChange("skills", e.target.value)
                  }
                  className={inputStyle}
                />
              </div>

              <div>
                <label className={labelStyle}>
                  Difficulty Level
                </label>

                <select
                  value={formData.difficulty}
                  onChange={(e) =>
                    handleChange("difficulty", e.target.value)
                  }
                  className={inputStyle}
                >
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
              </div>

            </div>

            {/* Instructor & Duration */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

              <div>
                <label className={labelStyle}>
                  Instructor Name
                </label>

                <input
                  type="text"
                  value={formData.instructor}
                  onChange={(e) =>
                    handleChange("instructor", e.target.value)
                  }
                  className={inputStyle}
                />
              </div>

              <div>
                <label className={labelStyle}>
                  Course Duration
                </label>

                <input
                  type="text"
                  value={formData.duration}
                  onChange={(e) =>
                    handleChange("duration", e.target.value)
                  }
                  className={inputStyle}
                />
              </div>

            </div>

            {/* Thumbnail & Video URL */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

              <div>
                <label className={labelStyle}>
                  Course Thumbnail Upload
                </label>

                <label className="flex h-[58px] cursor-pointer items-center gap-4 rounded-[20px] border border-dashed border-indigo-300 bg-indigo-50/40 px-5 text-indigo-600 transition hover:bg-indigo-50">

                  <FiImage className="shrink-0 text-xl" />

                  <span className="truncate text-base font-medium">
                    {thumbnail
                      ? thumbnail.name
                      : "Thumbnail selected"}
                  </span>

                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleThumbnailChange}
                  />

                </label>
              </div>

              <div>
                <label className={labelStyle}>
                  Course Video URL
                </label>

                <div className="relative">
                  <FiLink className="absolute left-5 top-1/2 -translate-y-1/2 text-xl text-slate-400" />

                  <input
                    type="url"
                    value={formData.videoUrl}
                    onChange={(e) =>
                      handleChange("videoUrl", e.target.value)
                    }
                    className={`${inputStyle} pl-14`}
                  />
                </div>
              </div>

            </div>

            {/* Thumbnail Preview */}
            <div className="overflow-hidden rounded-[22px] border border-[#E3E9F5] bg-[#F8FAFD]">

              {thumbnailPreview ? (
                <img
                  src={thumbnailPreview}
                  alt="Course thumbnail preview"
                  className="h-64 w-full object-cover"
                />
              ) : (
                <div className="flex h-48 items-center justify-center gap-3 text-slate-400">
                  <FiImage className="text-3xl" />
                  <span className="text-sm font-medium">
                    Current course thumbnail preview
                  </span>
                </div>
              )}

            </div>

            {/* Video Lessons */}
            <div className="rounded-[24px] border border-[#E3E9F5] bg-[#F8FAFD] p-5 md:p-7">

              <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                <div>
                  <h2 className="text-2xl font-bold text-slate-900">
                    Video Lessons
                  </h2>

                  <p className="mt-2 text-base text-slate-500">
                    Add lesson titles and their video URLs.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={addLesson}
                  className="inline-flex h-[54px] items-center justify-center gap-3 rounded-[20px] border border-indigo-500 bg-white px-6 font-semibold text-indigo-600 transition hover:bg-indigo-50"
                >
                  <FiPlus className="text-xl" />
                  Add Lesson
                </button>

              </div>

              {/* Lessons List */}
              <div className="space-y-4">

                {lessons.map((lesson, index) => (
                  <div
                    key={lesson.id}
                    className="rounded-[22px] border border-[#E3E9F5] bg-white p-5"
                  >

                    <div className="grid grid-cols-1 items-end gap-5 md:grid-cols-[1fr_1fr_auto]">

                      {/* Lesson Title */}
                      <div>
                        <label className={labelStyle}>
                          Lesson {index + 1} Title
                        </label>

                        <input
                          type="text"
                          placeholder="Lesson title"
                          value={lesson.title}
                          onChange={(e) =>
                            updateLesson(
                              lesson.id,
                              "title",
                              e.target.value
                            )
                          }
                          className={inputStyle}
                        />
                      </div>

                      {/* Video URL */}
                      <div>
                        <label className={labelStyle}>
                          Video URL
                        </label>

                        <div className="relative">
                          <FiVideo className="absolute left-5 top-1/2 -translate-y-1/2 text-lg text-slate-400" />

                          <input
                            type="url"
                            placeholder="https://..."
                            value={lesson.videoUrl}
                            onChange={(e) =>
                              updateLesson(
                                lesson.id,
                                "videoUrl",
                                e.target.value
                              )
                            }
                            className={`${inputStyle} pl-14`}
                          />
                        </div>
                      </div>

                      {/* Remove Lesson */}
                      <button
                        type="button"
                        onClick={() => removeLesson(lesson.id)}
                        title="Remove Lesson"
                        className="flex h-[54px] w-12 items-center justify-center rounded-xl text-red-400 transition hover:bg-red-50 hover:text-red-600"
                      >
                        <FiTrash2 className="text-xl" />
                      </button>

                    </div>

                  </div>
                ))}

              </div>

            </div>

            {/* Footer Actions */}
            <div className="flex flex-col-reverse items-stretch justify-end gap-4 border-t border-slate-100 pt-8 sm:flex-row sm:items-center">

              <button
                type="button"
                onClick={handleCancel}
                className="h-[58px] rounded-[20px] border border-[#D5DDEA] bg-white px-9 font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="h-[58px] rounded-[20px] bg-gradient-to-r from-blue-500 to-violet-600 px-9 font-bold text-white shadow-lg shadow-violet-200/70 transition hover:scale-[1.01] hover:shadow-xl"
              >
                Save Changes
              </button>

            </div>

            {feedback && (
              <p className="text-center text-sm text-amber-600">
                {feedback}
              </p>
            )}

          </div>
        </form>

      </div>
    </div>
  );
}
