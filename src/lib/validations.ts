import { projects } from "@/data/projects";
import { budgetRanges, projectTypes } from "@/types";
import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(80, "Name must be 80 characters or fewer."),
  email: z
    .string()
    .trim()
    .min(3, "Enter a valid email address.")
    .max(160, "Email is too long.")
    .email("Enter a valid email address."),
  company: z
    .string()
    .trim()
    .max(120, "Company name must be 120 characters or fewer."),
  projectType: z
    .string()
    .trim()
    .refine(
      (value) => (projectTypes as readonly string[]).includes(value),
      "Select a project type.",
    ),
  budget: z.union([z.literal(""), z.enum(budgetRanges)]),
  message: z
    .string()
    .trim()
    .min(20, "Please share a bit more detail, at least 20 characters.")
    .max(4000, "Message must be 4000 characters or fewer."),
  interest: z
    .string()
    .trim()
    .refine(
      (value) => value === "" || projects.some((project) => project.slug === value),
      "Unknown project.",
    ),
  website: z.string().max(0),
  formStartedAt: z.number().int(),
});

export type ContactPayload = z.infer<typeof contactSchema>;

export function fieldErrorsFromZod(error: z.ZodError) {
  const fieldErrors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !fieldErrors[key]) {
      fieldErrors[key] = issue.message;
    }
  }
  return fieldErrors;
}
