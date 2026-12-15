
import { FiStar, FiMessageCircle } from "react-icons/fi";

export default function WelcomeMessage() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center text-center gap-5 px-6">

      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-100 to-violet-100 text-violet-600">
        <FiStar size={30} />
      </div>

      <div className="space-y-3">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">
      Welcome to CodeBridge AI
        </h2>

        <h3 className="text-lg font-semibold text-violet-600">
          Your Career Journey Starts Here
        </h3>

        <p className="mx-auto max-w-xl text-sm leading-7 text-slate-500">
        I'm here to help you explore career paths, identify your strengths, improve your resume, and find opportunities that match your skills.
        </p>
      </div>

      <div className="flex items-center gap-2 text-sm text-slate-400">
        <FiMessageCircle size={16} />
        <span>Start a conversation — your next step begins here.</span>
      </div>

    </div>
  );
}
