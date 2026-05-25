/* AlphaEcons — multi-step wizard form (React, inline Babel)
   ---------------------------------------------------------
   9 questions, one per screen. Keyboard-first:
     - Enter advances (with validation)
     - ← / Esc goes back
     - 1-9 quick-picks radio options on choice screens
   Progress bar, transparent counter, validation, success state.
   ========================================================= */
const { useState, useEffect, useRef, useMemo, useCallback } = React;

// ---- question schema -------------------------------------------------------
const QUESTIONS = [
  {
    id: "role",
    type: "choice",
    title: "Are you a student, sibling, or parent?",
    hint: "Just so we know who we're talking to.",
    options: ["Student", "Sibling", "Parent"],
  },
  {
    id: "name",
    type: "text",
    title: "What's your full name?",
    placeholder: "e.g. Tan Wei Ling",
    validate: (v) => (v && v.trim().length >= 2 ? null : "Please enter your full name."),
  },
  {
    id: "email",
    type: "email",
    title: "What's your email?",
    placeholder: "you@email.com",
    hint: "We'll send confirmations + lesson info here.",
    validate: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((v || "").trim()) ? null : "That doesn't look like a valid email."),
  },
  {
    id: "phone",
    type: "tel",
    title: "And your phone number?",
    placeholder: "+65 9123 4567",
    hint: "Singapore numbers are fine — no need for country code.",
    validate: (v) => ((v || "").replace(/\D/g, "").length >= 8 ? null : "Please enter at least 8 digits."),
  },
  {
    id: "channel",
    type: "choice",
    title: "How should we reach you?",
    hint: "Pick whichever you check most often.",
    options: ["Telegram", "WhatsApp"],
  },
  {
    id: "year",
    type: "choice",
    title: "What year are you in (as of 2026)?",
    options: ["JC1", "JC2", "JC3", "Sec 4", "Others"],
  },
  {
    id: "school",
    type: "text",
    title: "Which school?",
    placeholder: "e.g. Raffles Institution",
    validate: (v) => (v && v.trim().length >= 2 ? null : "Please tell us your school."),
  },
  {
    id: "subject",
    type: "choice",
    title: "Which subject are you taking?",
    options: ["H1 Economics", "H2 Economics"],
  },
  {
    id: "source",
    type: "choice",
    title: "How did you hear about AlphaEcons?",
    options: [
      "Word of mouth",
      "Flyers",
      "Referral from current / ex-student",
      "Instagram",
      "TikTok",
      "小红书 / RedNote",
      "Others",
    ],
  },
];

// ---- main component --------------------------------------------------------
function Wizard() {
  const [step, setStep] = useState(0);
  const [values, setValues] = useState({});
  const [error, setError] = useState(null);
  const [done, setDone] = useState(false);
  const inputRef = useRef(null);

  const total = QUESTIONS.length;
  const q = QUESTIONS[step] || null;

  // autofocus text inputs on step change
  useEffect(() => {
    setError(null);
    if (inputRef.current && q?.type !== "choice") {
      const t = setTimeout(() => inputRef.current.focus(), 60);
      return () => clearTimeout(t);
    }
  }, [step]);

  const setValue = (id, v) => setValues((prev) => ({ ...prev, [id]: v }));

  const validateCurrent = useCallback(() => {
    if (!q) return null;
    const v = values[q.id];
    if (q.type === "choice") {
      if (!v) return "Pick one to continue.";
      return null;
    }
    if (q.validate) return q.validate(v);
    return v && String(v).trim().length > 0 ? null : "This is required.";
  }, [q, values]);

  const next = useCallback(() => {
    const err = validateCurrent();
    if (err) { setError(err); return; }
    if (step < total - 1) {
      setStep(step + 1);
    } else {
      // submit
      setDone(true);
      // host-side: in production this POSTs to a CRM / sheet. We just log + retain.
      try { window.parent?.postMessage({ type: "alphaecons_signup", payload: values }, "*"); } catch {}
      console.log("[alphaecons signup]", values);
    }
  }, [step, total, validateCurrent, values]);

  const back = useCallback(() => {
    setError(null);
    if (step > 0) setStep(step - 1);
  }, [step]);

  // keyboard
  useEffect(() => {
    if (done) return;
    const onKey = (e) => {
      if (e.key === "Enter") {
        if (e.target.tagName === "TEXTAREA") return;
        e.preventDefault();
        next();
      } else if (e.key === "Escape") {
        e.preventDefault();
        back();
      } else if (q?.type === "choice" && /^[1-9]$/.test(e.key)) {
        const idx = parseInt(e.key, 10) - 1;
        if (idx < q.options.length) {
          setValue(q.id, q.options[idx]);
          // also advance after a beat for delight
          setTimeout(() => {
            setError(null);
            setStep((s) => Math.min(s + 1, total - 1) === s ? s : s + 1);
            // if last step on key-pick, submit
          }, 180);
          if (step === total - 1) {
            setTimeout(() => {
              setDone(true);
              try { window.parent?.postMessage({ type: "alphaecons_signup", payload: { ...values, [q.id]: q.options[idx] } }, "*"); } catch {}
            }, 200);
          }
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [q, step, total, next, back, done, values]);

  if (done) return <Done values={values} onReset={() => { setDone(false); setStep(0); setValues({}); }} />;

  const progress = ((step) / total) * 100;

  return (
    <div className="wizard" aria-live="polite">
      <div className="wizard-header">
        <div className="wizard-progress" aria-hidden="true">
          <div className="bar" style={{ width: `${progress}%` }} />
        </div>
        <div className="wizard-counter">{String(step + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</div>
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
              onChange={(v) => { setValue(q.id, v); setError(null); }}
            />
          ) : (
            <input
              ref={inputRef}
              id={`q-${q.id}`}
              className="input-big"
              type={q.type}
              value={values[q.id] || ""}
              placeholder={q.placeholder}
              autoComplete={q.id === "email" ? "email" : q.id === "phone" ? "tel" : q.id === "name" ? "name" : "off"}
              inputMode={q.type === "tel" ? "tel" : q.type === "email" ? "email" : "text"}
              onChange={(e) => { setValue(q.id, e.target.value); setError(null); }}
            />
          )}
          {error ? <div className="wizard-error" role="alert">{error}</div> : null}
        </div>

        <div className="wizard-actions">
          <button className="wizard-back" onClick={back} disabled={step === 0} style={{ opacity: step === 0 ? 0.3 : 1 }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6"/></svg>
            Back
          </button>
          <span className="enter-hint">
            press <kbd>↵</kbd>
          </span>
          <button className="btn btn-primary wizard-next" onClick={next}>
            {step === total - 1 ? "Submit" : "Continue"}
            <svg className="arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
          </button>
        </div>
      </div>
    </div>
  );
}

function ChoiceField({ question, value, onChange }) {
  return (
    <div className="choice-grid" role="radiogroup" aria-label={question.title}>
      {question.options.map((opt, i) => {
        const checked = value === opt;
        return (
          <button
            type="button"
            key={opt}
            role="radio"
            aria-checked={checked}
            className="choice"
            data-checked={checked}
            onClick={() => onChange(opt)}
          >
            <span className="kbd" aria-hidden="true">{i + 1}</span>
            {opt}
          </button>
        );
      })}
    </div>
  );
}

function Done({ values, onReset }) {
  return (
    <div className="wizard">
      <div className="wizard-done fade-in">
        <div className="check" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg>
        </div>
        <span className="eyebrow">You're in</span>
        <h3>Thanks{values.name ? `, ${values.name.split(" ")[0]}` : ""} — talk soon.</h3>
        <p>
          We'll reach out via <strong>{values.channel || "your preferred channel"}</strong>{" "}
          within 24 hours to schedule a free consultation.
        </p>
        <button className="btn btn-ghost" onClick={onReset} style={{ marginTop: 12 }}>Submit another response</button>
      </div>
    </div>
  );
}

// mount
const root = ReactDOM.createRoot(document.getElementById("wizard-root"));
root.render(<Wizard />);
