import LoginForm from "./LoginForm/LoginForm";
import AuthSide from "@/app/_Components/AuthSide/AuthSide";
import Logo from "@/app/_Components/Logo/Logo";

export const metadata = {
  title: "Login | CodeBridge Gaza",
};

export default function page() {
  return (
    <main className="min-h-dvh bg-[#f4f2ff]">
      <div className="grid min-h-dvh lg:grid-cols-2">

        {/* Login Section */}
        <section className="flex min-w-0 flex-col px-4 py-6 sm:px-8 sm:py-8 lg:px-10 xl:px-16">

          <Logo />

          <div className="flex flex-1 items-center justify-center py-8 sm:py-12">
            <LoginForm />
          </div>

        </section>

        {/* Auth Side */}
        <AuthSide />

      </div>
    </main>
  );
}