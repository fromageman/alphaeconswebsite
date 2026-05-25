"use client";

import { useState } from "react";

const faqs = [
  {
    question: "Where are lessons held?",
    answer:
      "Both online (Zoom, with iPad annotation) and in-person around central Singapore. London-based students can join the online cohort. The pedagogy is identical — we built the notes for both formats from day one.",
  },
  {
    question: "What does a typical lesson look like?",
    answer:
      "90 minutes. We open with a story or a contemporary headline that frames the week's concept, build the framework on the board, then run a past-year question end-to-end against the Cambridge mark scheme. You leave with a 1-page summary and a focused homework set.",
  },
  {
    question: "Who's the tutor, and what are their credentials?",
    answer:
      "I'm an A-grade A-Level Economics alumnus of the Singaporean system, now based in London on a finance-adjacent role. I've coached JC students through H1 and H2 Economics for 6+ years, including students who went from C/D bands into the A range.",
  },
  {
    question: "Is there a free trial?",
    answer:
      "Yes — every enquiry begins with a free 30-minute consultation. We diagnose where you are, what's blocking your grade, and whether we're a fit. No commitment, no fee, no hard sell.",
  },
  {
    question: "What about pricing & packages?",
    answer:
      "I'll walk you through it in the consultation, once we've scoped what you actually need — weekly sessions, exam-sprint intensives, or essay-only critique cycles. No two students get the same plan; pricing follows the plan.",
  },
  {
    question: "My child is in Sec 4 — can they start now?",
    answer:
      "Absolutely. A pre-JC head-start on demand, supply and the central economic problem pays compound interest — JC1 lecturers move fast. We run light foundation sessions in the Sec 4 holiday window.",
  },
];

export function FaqAccordion() {
  const [open, setOpen] = useState(0);

  return (
    <div className="faq-list">
      {faqs.map((item, index) => {
        const isOpen = open === index;

        return (
          <div className="faq-item" data-open={isOpen ? "true" : "false"} key={item.question}>
            <button
              className="faq-trigger"
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? -1 : index)}
            >
              {item.question}
              <span className="ico" aria-hidden="true" />
            </button>
            <div className="faq-body">
              <div>
                <p>{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
