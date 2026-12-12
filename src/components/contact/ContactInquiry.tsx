"use client";

import { useEffect, useMemo, useState } from "react";
import { trackEvent, trackVisitorName } from "@/lib/analytics";
import { services } from "@/data/services";
import {
  budgetCurrencies,
  budgetValidationMessage,
  formatBudgetWithCurrency,
  getBudgetCurrency,
  type BudgetCurrencyCode,
} from "@/lib/validations";
import { isEmail, normalizeEmail } from "@/lib/utils";
import { launchTimelines, type LaunchTimeline, type ProjectType } from "@/types";

const steps = [
  { id: "services", label: "Services" },
  { id: "scope", label: "Scope" },
  { id: "details", label: "Details" },
  { id: "review", label: "Review" },
] as const;

const scopeOptions = [
  "New product from scratch",
  "Improve an existing app",
  "MVP for fundraising or launch",
  "Not sure yet",
] as const;

const locationOptions = [
  "India",
  "United States",
  "United Kingdom",
  "United Arab Emirates",
  "Singapore",
  "Australia",
  "South Africa",
  "Canada",
  "Germany",
  "Other",
] as const;

type Status = "idle" | "success" | "error";

export function ContactInquiry() {
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState<string[]>([]);
  const [scope, setScope] = useState("");
  const [budget, setBudget] = useState("");
  const [currency, setCurrency] = useState<BudgetCurrencyCode>("INR");
  const [launch, setLaunch] = useState<LaunchTimeline | "">("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState("");
  const [otherCountry, setOtherCountry] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [startedAt, setStartedAt] = useState(0);
  const [fieldError, setFieldError] = useState("");
  const [deliveredTo, setDeliveredTo] = useState({
    email: false,
    whatsapp: false,
    telegram: false,
  });

  useEffect(() => {
    setStartedAt(Date.now());
  }, []);

  const selectedServices = useMemo(
    () => services.filter((service) => selected.includes(service.title)),
    [selected],
  );

  const toggleService = (title: string) => {
    setSelected((current) =>
      current.includes(title) ? current.filter((item) => item !== title) : [...current, title],
    );
    setFieldError("");
  };

  const projectType: ProjectType =
    selectedServices[0]?.inquiryType ?? "Other";

  const resolvedLocation =
    location === "Other" ? otherCountry.trim() : location.trim();

  const canContinue = () => {
    if (step === 0) return selected.length > 0;
    if (step === 1) return Boolean(scope);
    if (step === 2) {
      return (
        name.trim().length >= 2 &&
        isEmail(email) &&
        message.trim().length >= 20
      );
    }
    return true;
  };

  const next = () => {
    if (step === 0 && selected.length === 0) {
      setFieldError("Choose at least one service.");
      return;
    }
    if (step === 1) {
      if (!scope) {
        setFieldError("Select the closest scope option.");
        return;
      }
      const budgetError = budgetValidationMessage(budget);
      if (budgetError) {
        setFieldError(budgetError);
        return;
      }
    }
    if (step === 2) {
      if (name.trim().length < 2) {
        setFieldError("Please enter your full name.");
        return;
      }
      const normalizedEmail = normalizeEmail(email);
      if (!normalizedEmail) {
        setFieldError("Enter your email address.");
        return;
      }
      if (!isEmail(normalizedEmail)) {
        setFieldError("Enter a valid email address (example: you@company.com).");
        return;
      }
      if (normalizedEmail !== email) setEmail(normalizedEmail);
      if (location === "Other" && otherCountry.trim().length < 2) {
        setFieldError("Enter your country.");
        return;
      }
      if (message.trim().length < 20) {
        setFieldError("Share a bit more detail — at least 20 characters.");
        return;
      }
    }
    setFieldError("");
    setStep((current) => Math.min(current + 1, steps.length - 1));
  };

  const back = () => {
    setFieldError("");
    setStep((current) => Math.max(current - 1, 0));
  };

  const editStep = (target: number) => {
    setFieldError("");
    setStatus("idle");
    setServerMessage("");
    setStep(target);
  };

  const submit = async () => {
    setSubmitting(true);
    setStatus("idle");
    setServerMessage("");

    const budgetValue = formatBudgetWithCurrency(budget, currency);

    const composed = [
      `Services: ${selectedServices.map((service) => service.title).join(", ")}`,
      `Scope: ${scope}`,
      budgetValue ? `Budget: ${budgetValue}` : null,
      launch ? `Launch: ${launch}` : null,
      resolvedLocation ? `Location: ${resolvedLocation}` : null,
      "",
      "Project description:",
      message.trim(),
    ]
      .filter((line) => line !== null)
      .join("\n");

    const payload = {
      name: name.trim(),
        email: normalizeEmail(email),
      company: company.trim(),
      projectType,
      budget: budgetValue,
      message: composed,
      interest: "",
      website: "",
      formStartedAt: startedAt,
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await response.json().catch(() => null)) as
        | {
            ok?: boolean;
            message?: string;
            emailSent?: boolean;
            whatsappSent?: boolean;
            telegramSent?: boolean;
            fieldErrors?: Record<string, string>;
          }
        | null;

      if (!response.ok || !data?.ok) {
        const fieldMessage = data?.fieldErrors
          ? Object.values(data.fieldErrors).find(Boolean)
          : "";
        setStatus("error");
        setServerMessage(
          fieldMessage || data?.message || "The enquiry could not be sent. Please try again.",
        );
        void trackEvent("enquiry_error", {
          method: "contact_enquiry",
          status: response.status,
        });
        return;
      }

      setDeliveredTo({
        email: Boolean(data.emailSent),
        whatsapp: Boolean(data.whatsappSent),
        telegram: Boolean(data.telegramSent),
      });
      setStatus("success");
      void trackVisitorName(name);
      void trackEvent("generate_lead", {
        method: "contact_enquiry",
        visitor_name: name.trim().slice(0, 80),
        project_type: projectType,
        scope,
        currency,
      });
    } catch (error) {
      console.error("Enquiry delivery failed.", error);
      setStatus("error");
      setServerMessage(
        "The enquiry could not be delivered. Please try again in a moment.",
      );
      void trackEvent("enquiry_error", { method: "contact_enquiry" });
    } finally {
      setSubmitting(false);
    }
  };

  if (status === "success") {
    return (
      <div className="ct-card ct-success" role="status">
        <div className="ct-success-inner">
          <div className="ct-success-top">
            <div className="ct-success-mark" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path
                  d="M5 12.5 9.5 17 19 7.5"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <p className="ct-step-label">Enquiry received</p>
            <h2>Thank you. I’ll review your project shortly.</h2>
            <p className="ct-success-lead">
              {deliveredTo.whatsapp
                ? "Your enquiry was delivered to my email and WhatsApp."
                : deliveredTo.telegram
                  ? "Your enquiry was delivered to my email and Telegram."
                  : "Your enquiry was delivered to my email."}{" "}
              I’ll reply personally, usually within one business day.
            </p>
            <div className="ct-success-tags" aria-label="Delivery channels">
              {deliveredTo.email ? <span>Sent to email</span> : null}
              {deliveredTo.whatsapp ? <span>Sent to WhatsApp</span> : null}
              {deliveredTo.telegram ? <span>Sent to Telegram</span> : null}
              <span>~1 business day reply</span>
            </div>
          </div>

          <div className="ct-success-panel">
            <article>
              <span className="ct-success-num" aria-hidden="true">
                01
              </span>
              <div>
                <strong>What happens next</strong>
                <p>I’ll read your note carefully and follow up with clear questions or a first direction.</p>
              </div>
            </article>
            <article>
              <span className="ct-success-num" aria-hidden="true">
                02
              </span>
              <div>
                <strong>How I’ll reach you</strong>
                <p>Expect a personal reply on the email you shared, or WhatsApp if that’s easier.</p>
              </div>
            </article>
          </div>

          <div className="ct-success-actions">
            <button
              type="button"
              className="ct-btn ct-btn-dark"
              onClick={() => {
                setStatus("idle");
                setStep(0);
                setSelected([]);
                setScope("");
                setBudget("");
                setCurrency("INR");
                setLaunch("");
                setName("");
                setEmail("");
                setLocation("");
                setOtherCountry("");
                setCompany("");
                setMessage("");
                setStartedAt(Date.now());
              }}
            >
              Send another enquiry
              <span className="ct-btn-icon" aria-hidden="true">
                <span>→</span>
                <span>→</span>
              </span>
            </button>
            <a className="ct-success-home" href="/">
              Back to home
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="ct-card">
      <div className="ct-steps" aria-label="Form progress">
        <p className="ct-steps-current">
          <span className="ct-steps-count">
            {String(step + 1).padStart(2, "0")}
            <em> / {String(steps.length).padStart(2, "0")}</em>
          </span>
          <strong>{steps[step]?.label}</strong>
        </p>
        <div className="ct-steps-track">
          {steps.map((item, index) => {
            const active = index === step;
            const done = index < step;
            return (
              <div
                key={item.id}
                className={`ct-step${active ? " is-active" : ""}${done ? " is-done" : ""}`}
                aria-current={active ? "step" : undefined}
              >
                <span className="ct-step-text">
                  {String(index + 1).padStart(2, "0")} {item.label}
                </span>
                <i aria-hidden="true" />
              </div>
            );
          })}
        </div>
      </div>

      {step === 0 ? (
        <div className="ct-panel">
          <h2>What do you need?</h2>
          <p className="ct-lead">Choose as many as apply.</p>
          <div className="ct-service-grid">
            {services.map((service) => {
              const on = selected.includes(service.title);
              return (
                <button
                  key={service.title}
                  type="button"
                  className={`ct-service${on ? " is-on" : ""}`}
                  aria-pressed={on}
                  onClick={() => toggleService(service.title)}
                >
                  <span className="ct-service-copy">
                    <strong>{service.title}</strong>
                    <span>{service.description}</span>
                  </span>
                  <i aria-hidden="true" />
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      {step === 1 ? (
        <div className="ct-panel">
          <h2>Project scope</h2>
          <p className="ct-lead">Pick the closest fit. You can refine this later.</p>
          <div className="ct-choice-list">
            {scopeOptions.map((option) => {
              const on = scope === option;
              return (
                <button
                  key={option}
                  type="button"
                  className={`ct-choice${on ? " is-on" : ""}`}
                  aria-pressed={on}
                  onClick={() => {
                    setScope(option);
                    setFieldError("");
                  }}
                >
                  <i aria-hidden="true" />
                  <strong>{option}</strong>
                </button>
              );
            })}
          </div>

          <div className="ct-field ct-budget-field">
            <span>
              Budget <em>optional</em>
            </span>
            <div className="ct-budget-input">
              <label className="ct-budget-currency-wrap">
                <span className="sr-only">Currency</span>
                <select
                  className="ct-budget-currency-select"
                  value={currency}
                  onChange={(event) => setCurrency(event.target.value as BudgetCurrencyCode)}
                  aria-label="Budget currency"
                >
                  {budgetCurrencies.map((item) => (
                    <option key={item.code} value={item.code}>
                      {item.symbol} {item.label}
                    </option>
                  ))}
                </select>
              </label>
              <input
                value={budget}
                onChange={(event) => {
                  setBudget(event.target.value);
                  setFieldError("");
                }}
                onBlur={() => {
                  const budgetError = budgetValidationMessage(budget);
                  if (budgetError) setFieldError(budgetError);
                }}
                inputMode="decimal"
                placeholder="75,000"
                maxLength={80}
                aria-label={`Budget amount in ${getBudgetCurrency(currency).label}`}
                aria-invalid={Boolean(fieldError && budget.trim())}
              />
            </div>
          </div>

          <div className="ct-pill-block">
            <p className="ct-pill-label">Launch</p>
            <div className="ct-pill-row" role="radiogroup" aria-label="Launch">
              {launchTimelines.map((option) => {
                const on = launch === option;
                return (
                  <button
                    key={option}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    className={`ct-pill${on ? " is-on" : ""}`}
                    onClick={() => setLaunch(on ? "" : option)}
                  >
                    <i aria-hidden="true" />
                    <span>{option}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      ) : null}

      {step === 2 ? (
        <div className="ct-panel">
          <h2>Your details</h2>
          <p className="ct-lead">So I know how to reach you and what to reply about.</p>
          <div className="ct-fields">
            <label className="ct-field">
              <span>Name</span>
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                onBlur={() => {
                  if (name.trim().length >= 2) void trackVisitorName(name);
                }}
                autoComplete="name"
                placeholder="Your name"
              />
            </label>
            <label className="ct-field">
              <span>Email</span>
              <input
                type="email"
                inputMode="email"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setFieldError("");
                }}
                autoComplete="email"
                placeholder="you@company.com"
              />
            </label>
            <label className="ct-field">
              <span>
                Location <em>optional</em>
              </span>
              <select
                value={location}
                onChange={(event) => {
                  const value = event.target.value;
                  setLocation(value);
                  if (value !== "Other") setOtherCountry("");
                  setFieldError("");
                }}
                aria-label="Location"
              >
                <option value="">Select location</option>
                {locationOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
            {location === "Other" ? (
              <label className="ct-field">
                <span>Enter country</span>
                <input
                  value={otherCountry}
                  onChange={(event) => {
                    setOtherCountry(event.target.value);
                    setFieldError("");
                  }}
                  autoComplete="country-name"
                  placeholder="Your country"
                />
              </label>
            ) : null}
            <label className={`ct-field${location === "Other" ? " ct-field-wide" : ""}`}>
              <span>
                Company <em>optional</em>
              </span>
              <input
                className="is-outline"
                value={company}
                onChange={(event) => setCompany(event.target.value)}
                autoComplete="organization"
                placeholder="yourcompany.com"
              />
            </label>
            <label className="ct-field ct-field-wide">
              <span>Project description</span>
              <textarea
                className="is-soft"
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                rows={5}
                placeholder="What’s not working today, and what would a good result look like?"
              />
            </label>
          </div>
        </div>
      ) : null}

      {step === 3 ? (
        <div className="ct-panel">
          <h2>Review</h2>
          <p className="ct-lead">Check this once, then send it through. Tap Edit to change anything.</p>
          <dl className="ct-review">
            <div>
              <div className="ct-review-head">
                <dt>Services</dt>
                <button type="button" className="ct-edit" onClick={() => editStep(0)}>
                  Edit
                </button>
              </div>
              <dd>{selectedServices.map((service) => service.title).join(", ")}</dd>
            </div>
            <div>
              <div className="ct-review-head">
                <dt>Scope</dt>
                <button type="button" className="ct-edit" onClick={() => editStep(1)}>
                  Edit
                </button>
              </div>
              <dd>{scope}</dd>
            </div>
            <div>
              <div className="ct-review-head">
                <dt>Budget</dt>
                <button type="button" className="ct-edit" onClick={() => editStep(1)}>
                  Edit
                </button>
              </div>
              <dd>{formatBudgetWithCurrency(budget, currency) || "Not provided"}</dd>
            </div>
            <div>
              <div className="ct-review-head">
                <dt>Launch</dt>
                <button type="button" className="ct-edit" onClick={() => editStep(1)}>
                  Edit
                </button>
              </div>
              <dd>{launch || "Not provided"}</dd>
            </div>
            <div>
              <div className="ct-review-head">
                <dt>Name</dt>
                <button type="button" className="ct-edit" onClick={() => editStep(2)}>
                  Edit
                </button>
              </div>
              <dd>{name}</dd>
            </div>
            <div>
              <div className="ct-review-head">
                <dt>Email</dt>
                <button type="button" className="ct-edit" onClick={() => editStep(2)}>
                  Edit
                </button>
              </div>
              <dd>{email}</dd>
            </div>
            <div>
              <div className="ct-review-head">
                <dt>Location</dt>
                <button type="button" className="ct-edit" onClick={() => editStep(2)}>
                  Edit
                </button>
              </div>
              <dd>{resolvedLocation || "Not provided"}</dd>
            </div>
            <div>
              <div className="ct-review-head">
                <dt>Company</dt>
                <button type="button" className="ct-edit" onClick={() => editStep(2)}>
                  Edit
                </button>
              </div>
              <dd>{company.trim() || "Not provided"}</dd>
            </div>
            <div>
              <div className="ct-review-head">
                <dt>Description</dt>
                <button type="button" className="ct-edit" onClick={() => editStep(2)}>
                  Edit
                </button>
              </div>
              <dd>{message}</dd>
            </div>
          </dl>
          {status === "error" ? (
            <p className="ct-error" role="alert">
              {serverMessage}
            </p>
          ) : null}
        </div>
      ) : null}

      {fieldError ? (
        <p className="ct-error" role="alert">
          {fieldError}
        </p>
      ) : null}

      <div className="ct-actions">
        <p>
          Step {step + 1} of {steps.length}
        </p>
        <div className="ct-actions-btns">
          {step > 0 ? (
            <button type="button" className="ct-btn ct-btn-ghost" onClick={back}>
              Back
            </button>
          ) : null}
          {step < steps.length - 1 ? (
            <button
              type="button"
              className="ct-btn ct-btn-dark"
              onClick={next}
              disabled={!canContinue()}
            >
              Continue
              <span className="ct-btn-icon" aria-hidden="true">
                <span>→</span>
                <span>→</span>
              </span>
            </button>
          ) : (
            <button
              type="button"
              className="ct-btn ct-btn-dark"
              onClick={submit}
              disabled={submitting}
              aria-busy={submitting}
            >
              {submitting ? "Sending…" : "Send enquiry"}
              <span className="ct-btn-icon" aria-hidden="true">
                <span>→</span>
                <span>→</span>
              </span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
