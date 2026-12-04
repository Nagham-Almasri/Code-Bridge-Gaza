
import { z } from "zod";

export const profileSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(3, "Full name must be at least 3 characters"),

  major: z
    .string()
    .min(1, "Please select your major"),

  bio: z
    .string()
    .trim()
    .min(10, "Bio must be at least 10 characters")
    .max(300, "Bio cannot exceed 300 characters"),

  jobTitle: z
    .string()
    .trim()
    .min(2, "Job title is required"),

  experienceLevel: z.enum(
    ["student", "freshgraduate", "junior", "midlevel"],
    { message: "Please select your experience level" }
  ),

  phone: z
    .string()
    .trim()
    .regex(
      /^(059|056)\d{7}$/,
      "Phone must start with 059 or 056 followed by 7 digits"
    ),

  location: z
    .string()
    .trim()
    .min(2, "Location is required"),

  careerInterests: z
    .array(z.string())
    .min(1, "Select at least one career interest"),

  skills: z
    .array(
      z.object({
        value: z
          .string()
          .trim()
          .min(1, "Skill cannot be empty"),
      })
    )
    .min(1, "Add at least one skill"),
});

export default profileSchema;
