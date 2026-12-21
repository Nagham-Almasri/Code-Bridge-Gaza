
import Image from "next/image";
import Link from "next/link";

import {
  FiArrowRight,
  FiCheckCircle,
  FiPlay,
  FiTrendingUp,
  FiBriefcase,
  FiTarget,
  FiFileText,
  FiMessageSquare,
  FiBookOpen,
} from "react-icons/fi";

import HomeNavbar from "./_Components/Navbar/HomeNavbar";
import Footer from "./_Components/Footer/Footer";

const companyFeatures = [
  "Submit job requests without creating an account",
  "Provide complete job information including title, requirements, salary, and contact details",
  "Every request is reviewed by the Administrator before publication",
];

const mainServices = [
  {
    title: "Skill Analysis",
    description:
      "Get comprehensive assessment of your technical abilities and receive personalized recommendations for improvement.",
    image: "/images/service-1.jpg",
    icon: <FiTarget />,
    href: "/profile",
  },
  {
    title: "CV Generator",
    description:
      "Create professional, ATS-optimized CVs with our smart templates and AI-powered content suggestions.",
    image: "/images/service-2.jpg",
    icon: <FiFileText />,
    href: "/cv-generator",
  },
  {
    title: "Job Matching",
    description:
      "Discover opportunities that perfectly match your skills, experience, and career goals.",
    image: "/images/service-3.jpg",
    icon: <FiBriefcase />,
    href: "/jobs",
  },
];

const smallServices = [
  {
    title: "AI Career Assistant",
    description: "24/7 intelligent guidance for your career questions.",
    icon: <FiMessageSquare />,
    href: "/ai-assistant",
  },
  {
    title: "Learning Paths",
    description: "Personalized course recommendations.",
    icon: <FiBookOpen />,
    href: "/courses",
  },
  {
    title: "Progress Analytics",
    description: "Track your career growth and achievements.",
    icon: <FiTrendingUp />,
    href: "/dashboard",
  },
];

export default function Home() {
  return (
    <>
      <HomeNavbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white">
        <div className="relative flex min-h-[650px] items-center justify-center overflow-hidden bg-[url('/images/hero-section.jpg')] bg-cover bg-center px-4 py-24 sm:min-h-[700px] sm:px-6 lg:min-h-[760px]">

          <div className="absolute inset-0 bg-slate-950/50" />

          <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center text-center">

            <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl md:text-6xl lg:text-7xl">
              Build Your Future
            </h1>

            <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-violet-300 sm:text-4xl md:text-6xl lg:text-7xl">
              Tech Career Today
            </h2>

            <p className="mt-6 max-w-2xl text-sm font-medium leading-7 text-white/90 sm:mt-8 sm:text-base md:text-lg md:leading-8">
              Analyze your skills, build professional CVs, and discover
              perfect job opportunities with AI-powered tools designed
              for developers.
            </p>

            <div className="mt-8 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row">

              <Link
                href="/signup/personal"
                className="flex h-13 w-full items-center justify-center rounded-xl bg-white px-8 text-sm font-extrabold text-[#3157f5] shadow-xl transition hover:scale-[1.03] sm:h-[58px] sm:w-auto sm:min-w-[205px] sm:rounded-2xl sm:text-base"
              >
                Get Started Free
              </Link>

              <Link
                href="/ai-assistant"
                className="flex h-13 w-full items-center justify-center gap-3 rounded-xl border border-white/25 bg-white/10 px-8 text-sm font-extrabold text-white backdrop-blur-md transition hover:bg-white/20 sm:h-[58px] sm:w-auto sm:min-w-[205px] sm:rounded-2xl sm:text-base"
              >
                <FiPlay />
                Try AI Assistant
              </Link>

            </div>
          </div>

          {/* Floating Skill Card */}
          <div className="absolute bottom-24 left-[7%] z-20 hidden w-[230px] rounded-2xl bg-white p-5 shadow-xl lg:block">

            <div className="flex items-center gap-4">
              <div className="flex size-11 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-violet-600 text-white">
                <FiTrendingUp size={21} />
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-500">
                  Skill Match Rate
                </p>
                <p className="text-lg font-extrabold text-slate-950">
                  94%
                </p>
              </div>
            </div>

            <div className="mt-3 h-2 rounded-full bg-slate-100">
              <div className="h-2 w-[94%] rounded-full bg-gradient-to-r from-blue-500 to-violet-600" />
            </div>
          </div>

          {/* Floating Job Card */}
          <div className="absolute bottom-12 right-[7%] z-20 hidden w-[245px] rounded-2xl bg-white p-5 shadow-xl lg:block">

            <div className="flex items-center gap-3">
              <div className="flex size-11 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-violet-600 text-white">
                <FiBriefcase size={21} />
              </div>

              <div>
                <p className="text-sm font-extrabold text-slate-900">
                  Senior Developer
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Remote · $120k/year
                </p>
              </div>
            </div>

            <div className="mt-3 flex gap-2">
              <span className="rounded-md bg-blue-50 px-2 py-1 text-[10px] font-bold text-blue-600">
                React
              </span>
              <span className="rounded-md bg-violet-50 px-2 py-1 text-[10px] font-bold text-violet-600">
                Node.js
              </span>
            </div>
          </div>

          {/* Bottom Shape */}
          <div className="absolute bottom-0 left-0 right-0 z-20">
            <svg
              viewBox="0 0 1440 120"
              preserveAspectRatio="none"
              className="h-[65px] w-full sm:h-[90px]"
            >
              <path
                d="M0,72 C220,105 420,35 700,70 C980,105 1160,30 1440,58 L1440,120 L0,120 Z"
                fill="white"
              />
            </svg>
          </div>

        </div>
      </section>

      {/* About Section */}
      <section id="about" className="my-6 bg-gray-100 px-4 py-14 sm:px-6 md:py-20">

        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">

          <div className="flex justify-center">
            <div className="relative w-full max-w-md">

              <div className="absolute inset-0 rotate-[-3deg] rounded-[28px] bg-gradient-to-br from-blue-500 to-violet-600 shadow-2xl shadow-violet-300/70" />

              <div className="relative mx-3 overflow-hidden rounded-[28px] shadow-2xl sm:mx-5">
                <Image
                  src="/images/about-section.jpg"
                  alt="Developers working together"
                  width={600}
                  height={650}
                  sizes="(max-width: 768px) 90vw, 40vw"
                  className="h-[300px] w-full object-cover transition duration-300 hover:scale-105 sm:h-[420px]"
                />
              </div>

            </div>
          </div>

          <div className="mx-auto max-w-xl">

            <span className="inline-flex rounded-full border border-violet-200 bg-violet-50 px-4 py-2 text-xs font-bold text-violet-600">
              About CodeBridge Gaza
            </span>

            <h2 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl md:text-5xl">
              Empowering Developers to{" "}
              <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
                Achieve More
              </span>
            </h2>

            <p className="mt-6 text-sm font-medium leading-7 text-slate-600 sm:text-base sm:leading-8">
              CodeBridge Gaza is your comprehensive career development
              platform. We combine AI-powered skill analysis,
              professional CV generation, and intelligent job matching
              to help developers in Gaza build successful tech careers.
            </p>

            <p className="mt-4 text-sm font-medium leading-7 text-slate-500 sm:text-base sm:leading-8">
              Our platform provides the tools you need to assess your
              abilities, showcase your talents, and connect with
              opportunities that match your skills and aspirations.
            </p>

            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FeatureCard
                title="AI-Powered Analysis"
                subtitle="Smart skill assessment"
              />
              <FeatureCard
                title="Professional CVs"
                subtitle="Stand out templates"
              />
            </div>

            <Link
              href="#features"
              className="mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 px-7 text-sm font-extrabold text-white shadow-lg transition hover:scale-[1.03]"
            >
              Learn More
              <FiArrowRight />
            </Link>

          </div>
        </div>
      </section>

      {/* Companies Section */}
      <section className="my-6 bg-gray-50 px-4 py-14 sm:px-6 md:py-20">

        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">

          <div className="flex justify-center">
            <div className="relative w-full max-w-md">

              <div className="absolute inset-0 rounded-[30px] bg-gradient-to-br from-blue-400/20 to-violet-500/20 blur-2xl" />

              <div className="relative overflow-hidden rounded-[28px] shadow-2xl shadow-violet-200">
                <Image
                  src="/images/companies-section.png"
                  alt="Company team working together"
                  width={600}
                  height={650}
                  sizes="(max-width: 768px) 90vw, 40vw"
                  className="h-[300px] w-full object-cover transition duration-300 hover:scale-105 sm:h-[450px]"
                />
              </div>

            </div>
          </div>

          <div className="mx-auto max-w-2xl">

            <span className="inline-flex rounded-full border border-violet-200 bg-white px-4 py-2 text-xs font-bold text-violet-600 shadow-sm">
              For Companies
            </span>

            <h2 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl md:text-5xl">
              Find the Right Talent{" "}
              <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
                Post Your Job Today
              </span>
            </h2>

            <p className="mt-6 text-sm font-medium leading-7 text-slate-500 sm:text-base sm:leading-8">
              CodeBridge Gaza allows companies and job providers to
              submit job requests through the platform without creating
              an account. Every submitted request is reviewed by the
              Administrator before being published, ensuring that
              developers can access relevant, high-quality career
              opportunities.
            </p>

            <div className="mt-7 space-y-5">
              {companyFeatures.map((feature) => (
                <div
                  key={feature}
                  className="flex items-start gap-3 text-sm font-semibold text-slate-900"
                >
                  <FiCheckCircle className="mt-0.5 shrink-0 text-xl text-violet-600 sm:text-2xl" />
                  <p className="leading-6">{feature}</p>
                </div>
              ))}
            </div>

            <Link
              href="/signup/company"
              className="mt-8 inline-flex h-12 w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 px-8 text-sm font-extrabold text-white shadow-lg transition hover:scale-[1.02] sm:w-auto"
            >
              Post a Job
              <FiArrowRight />
            </Link>

          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="features" className="bg-white px-4 py-16 sm:px-6 md:py-24">

        <div className="mx-auto max-w-7xl">

          <div className="text-center">

            <span className="inline-flex rounded-full border border-violet-200 bg-violet-50 px-5 py-2 text-sm font-bold text-[#4f46e5]">
              Our Services
            </span>

            <h2 className="mt-6 text-2xl font-bold leading-tight tracking-tight text-slate-950 sm:text-3xl md:text-4xl">
              Professional Career{" "}
              <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
                Development Tools
              </span>
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm font-medium leading-7 text-slate-500 sm:text-base">
              Everything you need to build and advance your tech career.
            </p>

          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
            {mainServices.map((service) => (
              <MainServiceCard
                key={service.title}
                service={service}
              />
            ))}
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:mt-20 lg:grid-cols-3">
            {smallServices.map((service) => (
              <SmallServiceCard
                key={service.title}
                service={service}
              />
            ))}
          </div>

        </div>
      </section>

      {/* Call To Action */}
      <section className="relative overflow-hidden bg-white px-4 py-16 sm:px-6 md:py-24">

        <div className="absolute left-0 top-0 size-72 rounded-full bg-blue-200/30 blur-3xl" />
        <div className="absolute bottom-0 right-0 size-72 rounded-full bg-violet-200/40 blur-3xl" />

        <div className="relative mx-auto max-w-4xl">

          <div className="rounded-[24px] border border-slate-100 bg-white/90 px-5 py-12 text-center shadow-2xl shadow-slate-300/60 backdrop-blur sm:rounded-[28px] sm:px-10 sm:py-16 md:px-16 md:py-20">

            <h2 className="text-2xl font-bold leading-tight tracking-tight text-slate-950 sm:text-3xl md:text-5xl">
              Ready to Accelerate Your{" "}
              <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
                Tech Career?
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-sm font-medium leading-7 text-slate-500 sm:mt-8 sm:text-base sm:leading-8 md:text-lg">
              Join developers building successful careers with
              CodeBridge Gaza.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">

              <Link
                href="/signup/personal"
                className="flex min-h-12 w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 px-7 py-3 text-sm font-semibold text-white shadow-xl transition hover:scale-[1.03] sm:w-auto sm:px-10"
              >
                Get Started Free
                <FiArrowRight size={20} />
              </Link>

              <Link
                href="/contact"
                className="flex min-h-12 w-full items-center justify-center rounded-xl border-2 border-violet-100 bg-white px-7 py-3 text-sm font-semibold text-slate-500 transition hover:border-violet-300 hover:text-violet-600 sm:w-auto sm:px-10"
              >
                Contact Us
              </Link>

            </div>

          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

// Feature Card
function FeatureCard({ title, subtitle }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-4 shadow-sm sm:gap-4 sm:px-5">

      <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600">
        <FiCheckCircle className="text-xl" />
      </div>

      <div className="min-w-0">
        <h3 className="text-sm font-extrabold text-slate-950">
          {title}
        </h3>
        <p className="mt-1 text-xs font-medium text-slate-400">
          {subtitle}
        </p>
      </div>

    </div>
  );
}

// Main Service Card
function MainServiceCard({ service }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg shadow-slate-200/70 transition duration-300 hover:-translate-y-2 hover:shadow-2xl">

      <div className="relative h-48 w-full overflow-hidden sm:h-56">
        <Image
          src={service.image}
          alt={service.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />

        <div className="absolute bottom-5 left-5 flex size-12 items-center justify-center rounded-xl border border-white/30 bg-white/15 text-2xl text-white backdrop-blur-md">
          {service.icon}
        </div>
      </div>

      <div className="flex flex-1 flex-col px-6 py-6 sm:px-8">

        <h3 className="text-lg font-bold tracking-tight text-slate-950 sm:text-xl">
          {service.title}
        </h3>

        <p className="mt-4 flex-1 text-sm leading-7 text-slate-500">
          {service.description}
        </p>

        <Link
          href={service.href}
          className="group/link mt-6 inline-flex items-center gap-3 text-sm font-semibold text-blue-600 transition hover:text-violet-600"
        >
          Explore Service
          <FiArrowRight className="text-lg transition group-hover/link:translate-x-2" />
        </Link>

      </div>
    </article>
  );
}

// Small Service Card
function SmallServiceCard({ service }) {
  return (
    <article className="flex h-full flex-col gap-5 rounded-[22px] border border-slate-200 bg-gray-50 px-5 py-6 transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-xl sm:flex-row sm:items-start sm:px-7 sm:py-8">

      <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600 text-2xl text-white shadow-lg sm:size-14 sm:text-3xl">
        {service.icon}
      </div>

      <div className="min-w-0">

        <h3 className="text-lg font-bold tracking-tight text-slate-950 sm:text-xl">
          {service.title}
        </h3>

        <p className="mt-3 text-sm leading-6 text-slate-500">
          {service.description}
        </p>

        <Link
          href={service.href}
          className="group mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 transition hover:text-violet-600"
        >
          Explore
          <FiArrowRight className="transition group-hover:translate-x-2" />
        </Link>

      </div>
    </article>
  );
}
