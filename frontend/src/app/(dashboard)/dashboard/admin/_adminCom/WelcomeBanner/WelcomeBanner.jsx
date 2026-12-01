
export default function WelcomeBanner() {
  return (
    <section className="relative overflow-hidden rounded-[28px] bg-gradient-to-r from-[#294A98] to-[#6334A8] px-7 py-7 text-white shadow-lg shadow-indigo-200/40 sm:px-10">

      <div className="relative z-10">
        <p className="text-sm font-semibold text-indigo-200">
          Good morning, Admin 👋
        </p>

        <h1 className="mt-2 text-xl font-extrabold sm:text-2xl">
          Admin Dashboard
        </h1>

        <p className="mt-2 text-base font-medium text-indigo-100 sm:text-md">
          Manage the CodeBridge Gaza platform from one place.
        </p>
      </div>

      <div className="absolute -right-12 -top-20 h-64 w-64 rounded-full bg-white/5" />
      <div className="absolute -right-5 -bottom-32 h-64 w-64 rounded-full bg-white/5" />

    </section>
  );
}
