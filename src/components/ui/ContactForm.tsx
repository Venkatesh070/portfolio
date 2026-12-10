"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState, Suspense, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { useSearchParams } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { projects } from "@/data/projects";
import {
  budgetCurrencies,
  contactSchema,
  formatBudgetWithCurrency,
  type BudgetCurrencyCode,
  type ContactPayload,
} from "@/lib/validations";
import { isProjectType } from "@/lib/utils";
import type { ContactResponse, ProjectType } from "@/types";
import { projectTypes } from "@/types";
import { Button } from "@/components/ui/Button";

const fieldClass =
  "w-full rounded-none border-0 border-b border-black/20 bg-transparent px-0 py-3 text-sm text-[#0e0e0e] transition placeholder:text-[#8a847c] focus:border-black";

type FormValues = ContactPayload;

function ContactFormFields({
  defaultProjectType = "",
  interest = "",
}: {
  defaultProjectType?: ProjectType | "";
  interest?: string;
}) {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [currency, setCurrency] = useState<BudgetCurrencyCode>("INR");
  const knownProject = projects.find((project) => project.slug === interest);

  useEffect(() => {
    const node = document.getElementById("contact-form");
    if (!(node instanceof HTMLFormElement)) return;
    node.dataset.startedAt = String(Date.now());
  }, []);

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      projectType: defaultProjectType,
      budget: "",
      message: "",
      interest: knownProject?.slug ?? "",
      website: "",
      formStartedAt: 0,
    },
  });

  async function onSubmit(values: FormValues) {
    setStatus("idle");
    setServerMessage("");
    const form = document.getElementById("contact-form");
    const startedAt = Number(form instanceof HTMLFormElement ? form.dataset.startedAt : "");

    if (!Number.isFinite(startedAt) || startedAt <= 0) {
      setStatus("error");
      setServerMessage("Please wait a moment and send the form again.");
      return;
    }

    const payload = {
      ...values,
      budget: formatBudgetWithCurrency(values.budget, currency),
      interest: knownProject?.slug ?? "",
      website: values.website ?? "",
      formStartedAt: startedAt,
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await response.json().catch(() => null)) as ContactResponse | null;

      if (!response.ok || !data?.ok) {
        if (data?.fieldErrors) {
          for (const [key, message] of Object.entries(data.fieldErrors)) {
            if (!message) continue;
            if (
              key === "name" ||
              key === "email" ||
              key === "company" ||
              key === "projectType" ||
              key === "budget" ||
              key === "message"
            ) {
              setError(key, { message });
            }
          }
        }
        setStatus("error");
        setServerMessage(data?.message || "The message could not be sent. Please try again.");
        return;
      }

      setStatus("success");
      setCurrency("INR");
      reset({
        name: "",
        email: "",
        company: "",
        projectType: defaultProjectType,
        budget: "",
        message: "",
        interest: knownProject?.slug ?? "",
        website: "",
        formStartedAt: 0,
      });
    } catch (error) {
      console.error("Enquiry delivery failed.", error);
      setStatus("error");
      setServerMessage("The enquiry could not be delivered. Please try again in a moment.");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="rounded-2xl border border-mint/30 bg-mint/10 p-6">
        <h3 className="text-lg font-medium text-foreground">Message sent.</h3>
        <p className="mt-2 text-sm leading-6 text-muted">
          Thanks. I have your project details and will reply by email.
        </p>
        <Button
          type="button"
          variant="secondary"
          className="mt-5"
          onClick={() => setStatus("idle")}
        >
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form id="contact-form" className="space-y-4" onSubmit={handleSubmit(onSubmit)} noValidate>
      {knownProject ? (
        <p className="rounded-xl border border-accent/20 bg-accent/10 px-3 py-2 text-sm text-accent-bright">
          Regarding {knownProject.name}
        </p>
      ) : null}
      {status === "error" ? (
        <p role="alert" className="rounded-xl border border-red-400/30 bg-red-400/10 px-3 py-2 text-sm text-red-200">
          {serverMessage}
        </p>
      ) : null}

      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <Field label="Full name" htmlFor="name" error={errors.name?.message}>
        <input
          id="name"
          autoComplete="name"
          placeholder="Enter your full name..."
          className={fieldClass}
          aria-invalid={Boolean(errors.name)}
          {...register("name")}
        />
      </Field>

      <Field label="Email address" htmlFor="email" error={errors.email?.message}>
        <input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="Enter your email address..."
          className={fieldClass}
          aria-invalid={Boolean(errors.email)}
          {...register("email")}
        />
      </Field>

      <Field label="Company name" htmlFor="company" optional error={errors.company?.message}>
        <input
          id="company"
          autoComplete="organization"
          placeholder="Company name"
          className={fieldClass}
          aria-invalid={Boolean(errors.company)}
          {...register("company")}
        />
      </Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Project type" htmlFor="projectType" error={errors.projectType?.message}>
          <div className="relative">
            <select
              id="projectType"
              className={`${fieldClass} appearance-none pr-10`}
              aria-invalid={Boolean(errors.projectType)}
              aria-describedby={errors.projectType ? "projectType-error" : undefined}
              {...register("projectType")}
            >
              <option value="">Select a project type</option>
              {projectTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            <ChevronDown aria-hidden="true" className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-faint" />
          </div>
        </Field>

        <Field label="Budget" htmlFor="budget" optional error={errors.budget?.message}>
          <div className="flex items-end gap-3 border-b border-black/20 focus-within:border-black">
            <label className="sr-only" htmlFor="budget-currency">
              Currency
            </label>
            <select
              id="budget-currency"
              value={currency}
              onChange={(event) => setCurrency(event.target.value as BudgetCurrencyCode)}
              className="shrink-0 appearance-none border-0 bg-transparent py-3 pr-6 text-sm font-semibold text-[#0e0e0e] outline-none"
            >
              {budgetCurrencies.map((item) => (
                <option key={item.code} value={item.code}>
                  {item.symbol} {item.label}
                </option>
              ))}
            </select>
            <input
              id="budget"
              className={`${fieldClass} border-0 focus:border-transparent`}
              placeholder="e.g. 75,000"
              maxLength={80}
              aria-invalid={Boolean(errors.budget)}
              aria-describedby={errors.budget ? "budget-error" : undefined}
              {...register("budget")}
            />
          </div>
        </Field>
      </div>

      <Field label="Project description" htmlFor="message" error={errors.message?.message}>
        <textarea
          id="message"
          rows={6}
          className={`${fieldClass} min-h-32 resize-y`}
          placeholder="Enter your main text here..."
          aria-invalid={Boolean(errors.message)}
          {...register("message")}
        />
      </Field>

      <input type="hidden" {...register("interest")} />

      <Button type="submit" disabled={isSubmitting} aria-busy={isSubmitting} className="mt-2 w-full rounded-none py-3.5 sm:w-auto">
        {isSubmitting ? "Sending..." : "Submit Form →"}
      </Button>
      <p className="text-xs leading-5 text-faint">
        Your note comes straight to me. I read every inquiry personally.
      </p>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  error,
  optional = false,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  optional?: boolean;
  children: ReactNode;
}) {
  const errorId = `${htmlFor}-error`;
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 flex items-center justify-between text-sm text-foreground">
        {label}
        {optional ? <span className="text-xs text-faint">Optional</span> : null}
      </label>
      {children}
      {error ? (
        <p id={errorId} className="mt-1.5 text-sm text-red-300">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function ContactForm({
  defaultProjectType = "",
  interest = "",
}: {
  defaultProjectType?: ProjectType | "";
  interest?: string;
}) {
  return (
    <ContactFormFields defaultProjectType={defaultProjectType} interest={interest} />
  );
}

function QueryContactFormInner({
  defaultProjectType = "",
  interest = "",
}: {
  defaultProjectType?: ProjectType | "";
  interest?: string;
}) {
  const searchParams = useSearchParams();
  const typeParam = searchParams.get("projectType") ?? "";
  const projectParam = searchParams.get("project") ?? interest;
  const projectType = isProjectType(typeParam) ? typeParam : defaultProjectType;

  return (
    <ContactFormFields
      key={`${projectType}:${projectParam}`}
      defaultProjectType={projectType}
      interest={projectParam}
    />
  );
}

export function QueryContactForm(props: {
  defaultProjectType?: ProjectType | "";
  interest?: string;
}) {
  return (
    <Suspense fallback={<ContactForm {...props} />}>
      <QueryContactFormInner {...props} />
    </Suspense>
  );
}
