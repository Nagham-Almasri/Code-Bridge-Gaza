export default function AuthSide() {
  return (
    <aside className="relative hidden min-h-dvh min-w-0 items-center justify-center overflow-hidden bg-[#eef2ff] px-8 py-16 lg:flex xl:px-12">

      {/* Decorative Shapes */}

      <div className="pointer-events-none absolute left-[12%] top-[14%] size-6 rounded-full bg-blue-400 shadow-xl shadow-blue-300/60 xl:size-8" />

      <div className="pointer-events-none absolute right-[15%] top-[10%] size-12 rotate-12 rounded-2xl border-[7px] border-blue-500 shadow-xl shadow-blue-300/60 xl:size-16 xl:border-[10px]" />

      <div className="pointer-events-none absolute bottom-[18%] left-[12%] size-10 -rotate-12 rounded-xl border-[7px] border-violet-500 shadow-xl shadow-violet-300/60 xl:size-14 xl:rounded-2xl xl:border-[10px]" />

      <div className="pointer-events-none absolute right-[8%] top-[43%] size-16 rounded-full border-[7px] border-blue-400 xl:size-24 xl:border-[9px]" />

      {/* Main Content */}
      <div className="relative z-10 flex w-full max-w-lg flex-col items-center gap-10 text-center xl:gap-14">

        {/* Main Illustration */}
        <div className="flex size-52 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-violet-700 shadow-2xl shadow-violet-400/50 xl:size-64 2xl:size-72">

          <div className="flex size-24 items-center justify-center rounded-full border-[8px] border-white xl:size-28 xl:border-[10px]">

            <div className="flex size-14 items-center justify-center rounded-full border-[6px] border-white xl:size-16 xl:border-[8px]">

              <div className="size-6 rounded-full bg-white xl:size-7" />

            </div>

          </div>

        </div>

        {/* Text */}
        <div className="max-w-md">

          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 xl:text-3xl 2xl:text-4xl">
            Welcome Back!
          </h2>

          <p className="mt-4 text-base font-medium leading-7 text-slate-500 xl:text-lg">
            Continue your career development journey
          </p>

        </div>

      </div>
    </aside>
  );
}