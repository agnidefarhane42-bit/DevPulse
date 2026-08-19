"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslation } from "@/lib/i18n";
import Navbar from "@/components/Navbar";

export default function Onboarding() {
  const { t } = useTranslation();
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const questions = [
    { id: "project_name", q: t.onboarding.questions.project_name, ph: t.onboarding.questions.project_namePlaceholder },
    { id: "project_desc", q: t.onboarding.questions.project_desc, ph: t.onboarding.questions.project_descPlaceholder },
    { id: "target_audience", q: t.onboarding.questions.target_audience, ph: t.onboarding.questions.target_audiencePlaceholder },
    { id: "tone", q: t.onboarding.questions.tone, ph: t.onboarding.questions.tonePlaceholder },
    { id: "favorite_posts", q: t.onboarding.questions.favorite_posts, ph: t.onboarding.questions.favorite_postsPlaceholder },
    { id: "goal", q: t.onboarding.questions.goal, ph: t.onboarding.questions.goalPlaceholder },
    { id: "avoid", q: t.onboarding.questions.avoid, ph: t.onboarding.questions.avoidPlaceholder },
    { id: "github_username", q: t.onboarding.questions.github_username, ph: t.onboarding.questions.githubUsernamePlaceholder },
  ];

  const current = questions[step];
  const progress = ((step + 1) / questions.length) * 100;

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await fetch("/api/onboarding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(answers),
      });
      router.push("/dashboard");
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen flex items-center justify-center px-6 pt-20" style={{ background: "var(--bg-primary)" }}>
        <div className="w-full max-w-xl">
          <div className="mb-8">
            <div className="flex justify-between text-sm mb-2" style={{ color: "var(--text-muted)" }}>
              <span>{step + 1} / {questions.length}</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="w-full rounded-full h-2" style={{ background: "var(--bg-card)" }}>
              <div className="h-2 rounded-full transition-all duration-500" style={{ width: `${progress}%`, background: "var(--gradient)" }} />
            </div>
          </div>

          <h2 className="text-2xl md:text-3xl font-bold mb-2">{current.q}</h2>
          <p className="text-sm mb-6" style={{ color: "var(--text-muted)" }}>{t.onboarding.subtitle}</p>

          <textarea
            className="w-full rounded-xl p-4 text-white focus:outline-none resize-none h-36 transition-colors"
            style={{ background: "var(--bg-card)", border: "1px solid var(--border)", color: "var(--text-primary)" }}
            placeholder={current.ph}
            value={answers[current.id] || ""}
            onChange={(e) => setAnswers({ ...answers, [current.id]: e.target.value })}
          />

          <div className="flex gap-3 mt-6">
            {step > 0 && (
              <button onClick={() => setStep(step - 1)} className="btn-secondary">
                {t.onboarding.back}
              </button>
            )}
            <button
              onClick={() => step < questions.length - 1 ? setStep(step + 1) : handleSubmit()}
              disabled={!answers[current.id] || loading}
              className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {step === questions.length - 1
                ? loading ? t.onboarding.training : t.onboarding.finish
                : t.onboarding.next}
            </button>
          </div>
        </div>
      </main>
    </>
  );
}
