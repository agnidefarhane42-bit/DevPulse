"use client";

import { useState } from "react";
import { useTranslation } from "@/lib/i18n";

export default function FAQ() {
  const { t } = useTranslation();
  const questions = [t.faq.q1, t.faq.q2, t.faq.q3, t.faq.q4, t.faq.q5];
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="section" style={{ background: "var(--bg-secondary)" }}>
      <div className="container max-w-3xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">{t.faq.title}</h2>
        </div>

        <div className="space-y-3">
          {questions.map((q, i) => (
            <div key={i} className="card cursor-pointer" onClick={() => setOpen(open === i ? null : i)}>
              <div className="flex items-center justify-between">
                <h3 className="font-medium pr-4">{q.question}</h3>
                <svg
                  className={`w-5 h-5 flex-shrink-0 transition-transform ${open === i ? "rotate-180" : ""}`}
                  fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                </svg>
              </div>
              {open === i && (
                <p className="mt-4 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  {q.answer}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
