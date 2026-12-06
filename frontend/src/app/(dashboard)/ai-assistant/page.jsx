
import AssistantContainer from "./_AICom/AssistantContainer/AssistantContainer";

export default function page() {
  return (
    <div className="relative min-h-full overflow-hidden bg-[#EEF2FF] px-4 py-6 md:px-6 md:py-8">

      {/* Background glow */}
      <div className="pointer-events-none absolute left-[8%] top-[28%] h-40 w-40 rounded-full bg-violet-300/20 blur-3xl" />

      <div className="pointer-events-none absolute right-[12%] top-[18%] h-44 w-44 rounded-full bg-blue-300/20 blur-3xl" />

      <div className="pointer-events-none absolute bottom-[8%] left-[38%] h-48 w-48 rounded-full bg-indigo-300/20 blur-3xl" />

      <AssistantContainer />

    </div>

  );
}