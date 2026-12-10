import { projects } from "@/data/projects";
import { projectTypes } from "@/types";
import { z } from "zod";

const BUDGET_NUMBER = /\d[\d,]*(?:\.\d+)?/g;

function normalizeBudgetForValidation(value: string) {
  return value
    .trim()
    .replace(/[₹$€£]/g, "")
    .replace(/\s*\((INR|USD|EUR|GBP|ZAR)\)\s*/gi, " ")
    .replace(/\b(rs\.?|inr|usd|eur|gbp|zar|rand)\b/gi, "")
    .replace(/(?<!\d)R(?=\s*\d)/g, "")
    .trim();
}

export const budgetCurrencies = [
  { code: "INR", label: "Rupees", symbol: "₹" },
  { code: "USD", label: "US Dollar", symbol: "$" },
  { code: "EUR", label: "Euro", symbol: "€" },
  { code: "GBP", label: "Pound", symbol: "£" },
  { code: "ZAR", label: "Rand", symbol: "R" },
] as const;

export type BudgetCurrencyCode = (typeof budgetCurrencies)[number]["code"];

export function getBudgetCurrency(code: string) {
  return budgetCurrencies.find((item) => item.code === code) ?? budgetCurrencies[0];
}

export function budgetValidationMessage(value: string) {
  const trimmed = value.trim();
  if (!trimmed) return "";
  if (trimmed.length > 80) return "Budget must be 80 characters or fewer.";

  const normalized = normalizeBudgetForValidation(trimmed);
  if (!normalized || !/\d/.test(normalized)) {
    return "Enter a budget amount with numbers.";
  }
  if (!/^[0-9\s,.\-–—to]+$/i.test(normalized)) {
    return "Use numbers only — digits and commas are fine.";
  }

  const amounts = normalized.match(BUDGET_NUMBER) ?? [];
  if (amounts.length === 0) return "Enter a budget amount with numbers.";

  for (const amount of amounts) {
    const numeric = Number(amount.replace(/,/g, ""));
    if (!Number.isFinite(numeric) || numeric <= 0) {
      return "Enter a valid budget greater than 0.";
    }
    if (numeric > 100_000_000) {
      return "That budget looks too high — check the amount.";
    }
  }

  return "";
}

export function isValidBudgetInput(value: string) {
  return budgetValidationMessage(value) === "";
}

/** Prefix amounts with the selected currency symbol. */
export function formatBudgetWithCurrency(value: string, currencyCode: string = "INR") {
  const trimmed = value.trim();
  if (!trimmed) return "";
  const currency = getBudgetCurrency(currencyCode);
  const amountsOnly = trimmed
    .replace(/[₹$€£]/g, "")
    .replace(/\s*\((INR|USD|EUR|GBP|ZAR)\)\s*/gi, " ")
    .replace(/\b(rs\.?|inr|usd|eur|gbp|zar|rand)\b/gi, "")
    .replace(/(?<!\d)R(?=\s*\d)/g, "")
    .trim();
  if (!amountsOnly) return "";
  const withSymbol = amountsOnly.replace(BUDGET_NUMBER, (amount) => `${currency.symbol}${amount}`);
  return `${withSymbol} (${currency.code})`;
}

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(80, "Name must be 80 characters or fewer."),
  email: z
    .string()
    .transform((value) => value.trim().replace(/[\u200B-\u200D\uFEFF]/g, "").replace(/\s+/g, "").toLowerCase())
    .pipe(
      z
        .string()
        .min(5, "Enter a valid email address.")
        .max(160, "Email is too long.")
        .regex(
          /^[a-z0-9](?:[a-z0-9._%+-]*[a-z0-9])?@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/i,
          "Enter a valid email address.",
        ),
    ),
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
  budget: z
    .string()
    .trim()
    .max(80, "Budget must be 80 characters or fewer.")
    .superRefine((value, ctx) => {
      const message = budgetValidationMessage(value);
      if (!message) return;
      ctx.addIssue({ code: "custom", message });
    }),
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
