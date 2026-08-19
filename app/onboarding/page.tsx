"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const QUESTIONS = [
  {
    id: "project_name",
    question: "What is the name of your project/app?",
    placeholder: "e.g. DevPulse, MySaaS, CoolApp",
  },
  {
    id: "project_desc",
    question: "Describe your project in 2-3 sentences. What does it do?",
    placeholder: "e.g. DevPulse is a SaaS that turns GitHub activity into social media content...",
  },
  {
    id: "target_audience",
    question: "Who is your target audience?",
    placeholder: "e.g. Developers, indie hackers, startup founders...",
  },
  {
    id: "tone",
    question: "What tone do you want for your posts?",
    placeholder: "e.g. Technical but friendly, casual, inspirational, educational...",
  },
  {
    id: "favorite_posts",
    question: "Give me 2-3 examples of posts you liked (or links). What did you like about them?",
    placeholder: "e.g. I liked this post about building in public because it was honest and raw...",
  },
  {
    id: "goal",
    question: "What is your main goal with social media?",
    placeholder: "e.g. Build in public, attract users, get feedback, find co-founders...",
  },
  {
    id: "avoid",
    question: "Any words, topics, or styles you want to AVOID?",
    placeholder: "e.g. No hype language, no emojis, no clickbait...",
  },
  {
    id: "github_username",
    question: "What is your GitHub username?",
    placeholder: "e.g. ibrahim-dev",
  },
];

export default function Onboarding() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const current = QUESTIONS[step];
  const progress = ((step + 1) / QUESTIONS.length) * 100;

  const handleNext = () => {
    if (step < QUESTIONS.length - 1) {
      setStep(step + 1);
    } else {
      handleSubmit();
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/onboarding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(answers),
      });
      if (res.ok) {
        router.push("/dashboard");
      }
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6">
      <div className="w-full max-w-lg">
        <div className="mb-8">
          <div className="flex justify-between text-sm text-gray-500 mb-2">
            <span>
              Question {step + 1} of {QUESTIONS.length}
            </span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-gray-800 rounded-full h-2">
            <div
              className="bg-brand-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <h2 className="text-2xl font-semibold mb-6">{current.question}</h2>

        <textarea
          className="w-full bg-gray-900 border border-gray-700 rounded-lg p-4 text-white placeholder-gray-500 focus:border-brand-500 focus:outline-none resize-none h-32"
          placeholder={current.placeholder}
          value={answers[current.id] || ""}
          onChange={(e) =>
            setAnswers({ ...answers, [current.id]: e.target.value })
          }
        />

        <div className="flex gap-3 mt-6">
          {step > 0 && (
            <button
              onClick={() => setStep(step - 1)}
              className="border border-gray-700 text-gray-300 px-6 py-3 rounded-lg font-medium hover:border-gray-500 transition-colors"
            >
              Back
            </button>
          )}
          <button
            onClick={handleNext}
            disabled={!answers[current.id] || loading}
            className="flex-1 bg-brand-600 hover:bg-brand-700 disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            {step === QUESTIONS.length - 1
              ? loading
                ? "Training AI..."
                : "Finish & Train AI"
              : "Next"}
          </button>
        </div>
      </div>
    </main>
  );
}
