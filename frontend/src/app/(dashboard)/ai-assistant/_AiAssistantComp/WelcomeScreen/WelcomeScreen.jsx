import {
  FiCode,
  FiFileText,
  FiBriefcase,
  FiMessageCircle,
  FiArrowUpRight,
} from "react-icons/fi";

import { LuSparkles } from "react-icons/lu";

const suggestions = [
  {
    icon: FiCode,
    title: "Learning Roadmap",
    description: "Build a personalized learning path.",
    prompt:
      "Help me create a personalized learning roadmap for frontend development.",
    color: "bg-blue-50 text-blue-600",
  },
  {
    icon: FiFileText,
    title: "CV Improvement",
    description: "Make your CV stand out.",
    prompt:
      "How can I improve my CV to increase my chances of getting hired?",
    color: "bg-violet-50 text-violet-600",
  },
  {
    icon: FiBriefcase,
    title: "Career Guidance",
    description: "Discover your next opportunity.",
    prompt:
      "Help me choose a suitable career path based on my skills.",
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    icon: FiMessageCircle,
    title: "Interview Preparation",
    description: "Prepare with confidence.",
    prompt:
      "Help me prepare for a technical job interview.",
    color: "bg-amber-50 text-amber-600",
  },
];

export default function WelcomeScreen({
  onSelectPrompt,
}) {
  return (
    <div className="flex min-h-0 flex-1 overflow-y-auto">

      <div className="m-auto w-full max-w-[760px] px-4 py-8 sm:px-8 sm:py-12">

        {/* Welcome Header */}
        <div className="text-center">

          <div className="relative mx-auto flex size-[76px] items-center justify-center rounded-[25px] bg-gradient-to-br from-[#3479E8] to-[#753FE0] text-white shadow-lg shadow-violet-200">

            <LuSparkles size={37} />

            <div className="absolute -right-2 -top-2 size-5 rounded-full border-4 border-white bg-violet-300" />

          </div>

          <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.18em] text-violet-600 sm:text-xs">
            Your AI Career Companion
          </p>

          <h2 className="mt-3 bg-gradient-to-r from-[#254495] to-[#753FE0] bg-clip-text text-2xl font-extrabold tracking-tight text-transparent sm:text-4xl">
            Let&apos;s build your future.
          </h2>

          <p className="mx-auto mt-4 max-w-[480px] text-xs leading-6 text-slate-500 sm:text-sm">
            Get personalized guidance to learn new skills,
            prepare for interviews and grow your career.
          </p>

        </div>

        {/* Suggestions */}
        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">

          {suggestions.map((suggestion) => {
            const Icon = suggestion.icon;

            return (
              <button
                key={suggestion.title}
                type="button"
                onClick={() =>
                  onSelectPrompt(suggestion.prompt)
                }
                className="group relative min-w-0 rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:-translate-y-0.5 hover:border-violet-300 hover:bg-violet-50/30 hover:shadow-sm sm:p-5"
              >

                <div
                  className={`flex size-11 items-center justify-center rounded-xl ${suggestion.color}`}
                >
                  <Icon size={21} />
                </div>

                <h3 className="mt-4 text-sm font-bold text-slate-800">
                  {suggestion.title}
                </h3>

                <p className="mt-2 pr-4 text-xs leading-5 text-slate-500">
                  {suggestion.description}
                </p>

                <FiArrowUpRight
                  size={17}
                  className="absolute right-4 top-4 text-slate-300 transition group-hover:text-violet-600"
                />

              </button>
            );
          })}

        </div>

        <p className="mt-6 text-center text-xs text-slate-400">
          Choose a suggestion or ask your own question below.
        </p>

      </div>

    </div>
  );
}