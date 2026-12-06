
import {
  FiMessageCircle,
  FiTarget,
  FiBriefcase,
} from "react-icons/fi";

export default function AssistantHero() {
  return (
    <section className="flex flex-col items-center pt-2 text-center">

      <div className="relative size-20 md:size-50">

        <div className="h-full w-full rounded-[18px] bg-gradient-to-br from-[#356DF3] via-[#514FEF] to-[#7838F2] shadow-[0_25px_60px_rgba(109,74,255,0.28)] md:rounded-[28px]">
          <div className="flex h-full items-center justify-center">
            <FiMessageCircle
              className="text-[42px] text-white md:text-[112px]"
              strokeWidth={2.2}
            />
          </div>
        </div>

        <div className="absolute -right-3 -top-3 flex size-11 items-center justify-center rounded-xl bg-white shadow-[0_15px_35px_rgba(71,85,105,0.16)] md:-right-5 md:-top-5 md:size-18 md:rounded-[20px]">
          <FiTarget className="text-[21px] text-blue-600 md:text-[34px]" />
        </div>

        <div className="absolute -bottom-3 -left-3 flex size-11 items-center justify-center rounded-xl bg-white shadow-[0_15px_35px_rgba(71,85,105,0.16)] md:-bottom-5 md:-left-5 md:size-18 md:rounded-[20px]">
          <FiBriefcase className="text-[20px] text-violet-600 md:text-[33px]" />
        </div>

      </div>

      <h1 className="mt-8 bg-gradient-to-r from-[#3574F4] to-[#8B4BF5] bg-clip-text text-2xl font-extrabold leading-tight text-transparent md:mt-12 md:text-3xl">
        Hello, Ahmed!
      </h1>

      <p className="mt-2 text-sm font-medium text-[#59657A] md:mt-3 md:text-base">
        How can I help you today?
      </p>

    </section>
  );
}
