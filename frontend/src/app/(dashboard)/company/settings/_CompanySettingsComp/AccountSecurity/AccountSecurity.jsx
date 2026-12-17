import Link from "next/link";

export default function AccountSecurity() {
  return (
    <section className="w-full max-w-4xl rounded-[22px] border border-[#E5E7EB] bg-white p-5 shadow-sm md:p-8">
      <h3 className="text-xl font-extrabold text-[#111827] md:text-2xl">
        Account security
      </h3>

      <p className="mt-2 text-sm leading-relaxed text-[#64748B] md:text-base">
        Password recovery is shared across developer,
        company, and admin accounts.
      </p>

      <Link
        href="/forgotpassword"
        className="mt-6 inline-flex items-center justify-center rounded-2xl border border-[#6355E8] px-5 py-3 text-sm font-semibold text-[#5145F5] transition hover:bg-violet-50 md:text-base"
      >
        Reset Password
      </Link>
    </section>
  );
}