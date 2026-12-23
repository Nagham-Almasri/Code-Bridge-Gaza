"use client";

import { useRouter } from "next/navigation";
import { FiChevronLeft } from "react-icons/fi";
import { useForm, useWatch } from "react-hook-form";
import { useSignup } from "@/app/(auth)/signup/_context/SignupContext";
import { handleSignup } from "../../../action/signup.action";import { toast } from "react-toastify";
import { useState } from "react";



export default function SkillsInputs() {
const router = useRouter()
const { signupData, updateSkills } = useSignup();
const [isLoading, setIsLoading] = useState(false);

const skillsList = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Next.js",
  "Node.js",
  "Python",
  "UI/UX",
  "Figma",
  "SQL",
  "PostgreSQL",
  "Git",
];


const {
  register,
  handleSubmit,
  control,
  setError,
  formState: { errors },
} = useForm({
  defaultValues: {
    skills: [],
    otherEnabled: false,
    otherSkills: "",
    acceptTerms: false,
  },
});

const otherEnabled = useWatch({ control, name: "otherEnabled" });

// "Go, Docker , Go" -> ["Go", "Docker"]
function parseOtherSkills(text) {
  const seen = new Set();
  return (text || "")
    .split(",")
    .map((s) => s.trim())
    .filter((s) => {
      const key = s.toLowerCase();
      if (!s || seen.has(key)) return false;
      seen.add(key);
      return true;
    });
}

async function handleSkillsData(formValues) {
  const checked = Array.isArray(formValues.skills)
    ? formValues.skills
    : formValues.skills
      ? [formValues.skills]
      : [];
  const typed = formValues.otherEnabled
    ? parseOtherSkills(formValues.otherSkills)
    : [];
  const skills = [
    ...checked,
    ...typed.filter(
      (s) => !checked.some((c) => c.toLowerCase() === s.toLowerCase())
    ),
  ];

  if (skills.length === 0) {
    setError("skills", { message: "Select at least one skill" });
    return;
  }

  const data = { skills, acceptTerms: formValues.acceptTerms };

  setIsLoading(true);

  try {
    updateSkills(data);

    const formData = {
      ...signupData,
      skills: {
        ...signupData.skills,
        ...data,
      },
    };

    const sentData = {
      fullName: formData.personal?.fullName,
      email: formData.personal?.email,
      password: formData.personal?.password,
      confirmPassword: formData.personal?.confirmPassword,
      major: formData.career?.major,
      experienceLevel: formData.career?.experienceLevel,
      skills: formData.skills.skills,
      acceptTerms: formData.skills.acceptTerms,
    };

    if (
      Object.values(sentData).some(
        (value) =>
          value === undefined ||
          value === null ||
          value === ""
      )
    ) {
      toast.error("Please complete all required fields");
      router.push("/signup/personal");
      return;
    }

    const result = await handleSignup(sentData);

    if (result.success) {
      sessionStorage.setItem(
        "verificationEmail",
        result.email
      );

      toast.success(result.message, {
        position: "top-right",
        style: { padding: "0.5rem" },
      });

      router.push("/verify-email");
    } else {
      toast.error(result.message || "Registration failed", {
        position: "top-right",
        style: { padding: "0.5rem" },
      });
    }
  } catch (error) {
    toast.error("Something went wrong. Please try again.");
  } finally {
    setIsLoading(false);
  }
}


  return (
 
<form onSubmit={handleSubmit(handleSkillsData)}>

{/* skills */}
  <div className="space-y-3">
    <label className="font-bold text-slate-900">
      Your Skills *
    </label>

    <div className="grid grid-cols-2 gap-3">
      {skillsList.map((skill) => (
        <label
          key={skill}
          className="flex items-center gap-3 rounded-xl border border-slate-200 p-3 cursor-pointer hover:border-violet-400"
        >
          <input
            type="checkbox"
            value={skill}
            {...register("skills")}
            className="h-4 w-4 accent-violet-600"
          />

          <span className="text-sm font-medium text-slate-600">
            {skill}
          </span>
        </label>
      ))}

      <label className="flex items-center gap-3 rounded-xl border border-slate-200 p-3 cursor-pointer hover:border-violet-400">
        <input
          type="checkbox"
          {...register("otherEnabled")}
          className="h-4 w-4 accent-violet-600"
        />

        <span className="text-sm font-medium text-slate-600">
          Other
        </span>
      </label>
    </div>

    {otherEnabled && (
      <div>
        <input
          type="text"
          placeholder="e.g. Docker, Flutter, Java"
          {...register("otherSkills", {
            validate: (value) => {
              const list = parseOtherSkills(value);
              if (list.length === 0) return "Type at least one skill";
              if (list.length > 10) return "Add up to 10 skills here";
              if (list.some((s) => s.length > 50))
                return "Each skill must be 50 characters or less";
              return true;
            },
          })}
          className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm outline-none focus:border-violet-500"
        />
        <p className="mt-1 text-xs text-slate-400">
          Separate skills with commas.
        </p>

        {errors.otherSkills && (
          <p className="mt-1 text-sm text-red-500">
            {errors.otherSkills.message}
          </p>
        )}
      </div>
    )}

    {errors.skills && (
      <p className="text-sm text-red-500">
        {errors.skills.message}
      </p>
    )}
  </div>
 

 {/* terms checkbox */}
<div>
  <label className="flex cursor-pointer items-start gap-3 text-sm font-medium text-slate-500 mt-5">

    <input
      type="checkbox"
      {...register("acceptTerms", {
        required: "You must agree to the terms and conditions",
      })}
      className="mt-0.5 h-5 w-5 rounded border-slate-300 accent-violet-600"
    />

<span>
  I agree to the{" "}
  <a
    href="/terms"
    target="_blank"
    rel="noopener noreferrer"
    className="font-bold text-violet-600"
  >
    Terms & Conditions
  </a>
  {" "}and{" "}
  <a
    href="/privacy-policy"
    target="_blank"
    rel="noopener noreferrer"
    className="font-bold text-violet-600"
  >
    Privacy Policy
  </a>.
</span>

  </label>

  {errors.acceptTerms && (
    <p className="text-sm text-red-500 mt-2">
      {errors.acceptTerms.message}
    </p>
  )}
</div>


{isLoading ? <>
    <button
          type="submit"
          disabled
          className="my-5 h-14 w-full rounded-2xl bg-gradient-to-r from-blue-500 to-violet-600 text-base font-extrabold text-white shadow-lg shadow-violet-300/70 transition cursor-not-allowed opacity-50"
        >
          Create Account
        </button></> :<>
    <button
          type="submit"
          className="my-5 h-14 w-full rounded-2xl bg-gradient-to-r from-blue-500 to-violet-600 text-base font-extrabold text-white shadow-lg shadow-violet-300/70 transition hover:scale-[1.01]"
        >
          Create Account
        </button></>}


</form>

  );
}