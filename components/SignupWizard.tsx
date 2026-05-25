"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  channelOptions,
  roleOptions,
  sourceOptions,
  subjectOptions,
  type SignupFieldId,
  validateSignupField,
  yearOptions,
} from "@/lib/signup-schema";

type ChoiceQuestion = {
  id: SignupFieldId;
  type: "choice";
  title: string;
  hint?: string;
  options: readonly string[];
};

type TextQuestion = {
  id: SignupFieldId;
  type: "text" | "email" | "tel";
  title: string;
  placeholder: string;
  hint?: string;
};

type Question = ChoiceQuestion | TextQuestion;

const QUESTIONS: readonly Question[] = [
  {
    id: "role",
    type: "choice",
    title: "Are you a student, sibling, or parent?",
    hint: "Just so we know who we're talking to.",
    options: roleOptions,
  },
  {
    id: "name",
    type: "text",
    title: "What's your full name?",
    placeholder: "e.g. Tan Wei Ling",
  },
  {
    id: "email",
    type: "email",
    title: "What's your email?",
    placeholder: "you@email.com",
    hint: "We'll send confirmations + lesson info here.",
  },
  {
    id: "phone",
    type: "tel",
    title: "And your phone number?",
    placeholder: "+65 9123 4567",
    hint: "Singapore numbers are fine — no need for country code.",
  },
  {
    id: "channel",
    type: "choice",
    title: "How should we reach you?",
    hint: "Pick whichever you check most often.",
    options: channelOptions,
  },
  {
    id: "year",
    type: "choice",
    title: "What year are you in (as of 2026)?",
    options: yearOptions,
  },
  {
    id: "school",
    type: "text",
    title: "Which school?",
    placeholder: "e.g. Raffles Institution",
  },
  {
    id: "subject",
    type: "choice",
    title: "Which subject are you taking?",
    options: subjectOptions,
  },
  {
    id: "source",
    type: "choice",
    title: "How did you hear about AlphaEcons?",
    options: sourceOptions,
  },
];

type WizardValues = Partial<Record<SignupFieldId, string>> & {
  website?: string;
};

export function SignupWizard() {
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<WizardValues>({});
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const total = QUESTIONS.length;
  const q = QUESTIONS[step];

  useEffect(() => {
    setError(null);
    if (inputRef.current && q.type !== "choice") {
      const timer = window.setTimeout(() => inputRef.current?.focus(), 60);
      return () => window.clearTimeout(timer);
    }
  }, [q.type, step]);

  const setValue = (id: SignupFieldId | "website", value: string) => {
    setValues((previous) => ({ ...previous, [id]: value }));
  };

  const validateCurrent = useCallback(
    (nextValues: WizardValues = values) => validateSignupField(q.id, nextValues[q.id]),
    [q.id, values],
  );

  const submit = useCallback(
    async (nextValues: WizardValues = values) => {
      const err = validateCurrent(nextValues);
      if (err) {
        setError(err);
        return;
      }

      setIsSubmitting(true);
      setError(null);

      try {
        const response = await fetch("/api/signup", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(nextValues),
        });

        if (!response.ok) {
          const payload = (await response.json().catch(() => null)) as { error?: string } | null;
          throw new Error(payload?.error || "Something went wrong. Please try again.");
        }

        setValues(nextValues);
        setDone(true);
      } catch (submitError) {
        setError(
          submitError instanceof Error
            ? submitError.message
            : "Something went wrong. Please try again.",
        );
      } finally {
        setIsSubmitting(false);
      }
    },
    [validateCurrent, values],
  );

  const next = useCallback(() => {
    if (isSubmitting) return;

    const err = validateCurrent();
    if (err) {
      setError(err);
      return;
    }

    if (step < total - 1) {
      setStep(step + 1);
    } else {
      void submit();
    }
  }, [isSubmitting, step, submit, total, validateCurrent]);

  const back = useCallback(() => {
    if (isSubmitting) return;

    setError(null);
    if (step > 0) setStep(step - 1);
  }, [isSubmitting, step]);

  useEffect(() => {
    if (done) return;

    const onKey = (event: KeyboardEvent) => {
      if (isSubmitting) return;

      if (event.key === "Enter") {
        if ((event.target as HTMLElement | null)?.tagName === "TEXTAREA") return;
        event.preventDefault();
        next();
      } else if (event.key === "Escape") {
        event.preventDefault();
        back();
      } else if (q.type === "choice" && /^[1-9]$/.test(event.key)) {
        const index = Number.parseInt(event.key, 10) - 1;
        const option = q.options[index];
        if (!option) return;

        const nextValues = { ...values, [q.id]: option };
        setValues(nextValues);
        window.setTimeout(() => {
          setError(null);
          if (step === total - 1) void submit(nextValues);
          else setStep(step + 1);
        }, 180);
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [back, done, isSubmitting, next, q, step, submit, total, values]);

  if (done) {
    return (
      <Done
        values={values}
        onReset={() => {
          setDone(false);
          setStep(0);
          setValues({});
          setError(null);
        }}
      />
    );
  }

  const progress = (step / total) * 100;

  return (
    <div className="wizard" aria-live="polite">
      <input
        className="sr-only"
        type="text"
        name="website"
        aria-label="Leave this field blank"
        autoComplete="off"
        tabIndex={-1}
        value={values.website || ""}
        onChange={(event) => setValue("website", event.target.value)}
      />
      <div className="wizard-header">
        <div className="wizard-progress" aria-hidden="true">
          <div className="bar" style={{ width: `${progress}%` }} />
        </div>
        <div className="wizard-counter">
          {String(step + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </div>
      </div>

      <div className="wizard-step fade-in" key={step}>
        <div className="wizard-q">
          <span className="num">{String(step + 1).padStart(2, "0")}</span>
          <div>
            <label htmlFor={`q-${q.id}`}>{q.title}</label>
            {q.hint ? <div className="hint">{q.hint}</div> : null}
          </div>
        </div>

        <div className="wizard-field">
          {q.type === "choice" ? (
            <ChoiceField
              question={q}
              value={values[q.id]}
              onChange={(value) => {
                setValue(q.id, value);
                setError(null);
              }}
            />
          ) : (
            <input
              ref={inputRef}
              id={`q-${q.id}`}
              className="input-big"
              type={q.type}
              value={values[q.id] || ""}
              placeholder={q.placeholder}
              autoComplete={
                q.id === "email" ? "email" : q.id === "phone" ? "tel" : q.id === "name" ? "name" : "off"
              }
              inputMode={q.type === "tel" ? "tel" : q.type === "email" ? "email" : "text"}
              onChange={(event) => {
                setValue(q.id, event.target.value);
                setError(null);
              }}
            />
          )}
          {error ? (
            <div className="wizard-error" role="alert">
              {error}
            </div>
          ) : null}
        </div>

        <div className="wizard-actions">
          <button
            className="wizard-back"
            type="button"
            onClick={back}
            disabled={step === 0 || isSubmitting}
            style={{ opacity: step === 0 ? 0.3 : 1 }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M15 18l-6-6 6-6" />
            </svg>
            Back
          </button>
          <span className="enter-hint">
            press <kbd>↵</kbd>
          </span>
          <button className="btn btn-primary wizard-next" type="button" onClick={next} disabled={isSubmitting}>
            {step === total - 1 ? (isSubmitting ? "Submitting..." : "Submit") : "Continue"}
            <svg className="arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

function ChoiceField({
  question,
  value,
  onChange,
}: {
  question: ChoiceQuestion;
  value?: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="choice-grid" role="radiogroup" aria-label={question.title}>
      {question.options.map((option, index) => {
        const checked = value === option;

        return (
          <button
            type="button"
            key={option}
            role="radio"
            aria-checked={checked}
            className="choice"
            data-checked={checked}
            onClick={() => onChange(option)}
          >
            <span className="kbd" aria-hidden="true">
              {index + 1}
            </span>
            {option}
          </button>
        );
      })}
    </div>
  );
}

function Done({ values, onReset }: { values: WizardValues; onReset: () => void }) {
  const firstName = values.name?.split(" ")[0];

  return (
    <div className="wizard">
      <div className="wizard-done fade-in">
        <div className="check" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6L9 17l-5-5" />
          </svg>
        </div>
        <span className="eyebrow">You&apos;re in</span>
        <h3>Thanks{firstName ? `, ${firstName}` : ""} — talk soon.</h3>
        <p>
          We&apos;ll reach out via <strong>{values.channel || "your preferred channel"}</strong> within
          24 hours to schedule a free consultation.
        </p>
        <button className="btn btn-ghost" type="button" onClick={onReset} style={{ marginTop: 12 }}>
          Submit another response
        </button>
      </div>
    </div>
  );
}
