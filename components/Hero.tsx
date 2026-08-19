"use client";

import Link from "next/link";
import { useTranslation } from "@/lib/i18n";

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      <div className="glow glow-purple" style={{ top: "-200px", right: "-200px" }} />
      <div className="glow glow-blue" style={{ bottom: "-200px", left: "-200px" }} />

      <div className="container text-center relative z-10">
        <div className="inline-block px-4 py-2 rounded-full text-xs font-medium mb-8" style={{ background: "var(--accent-light)", color: "var(--accent)" }}>
          {t.hero.badge}
        </div>

        <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
          <span style={{ color: "var(--text-primary)" }}>{t.hero.title1}</span>
          <br />
          <span className="gradient-text">{t.hero.title2}</span>
          <br />
          <span style={{ color: "var(--text-primary)" }}>{t.hero.title3}</span>
        </h1>

        <p className="text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed" style={{ color: "var(--text-secondary)" }}>
          {t.hero.subtitle}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/onboarding" className="btn-primary text-lg px-8 py-4">
            {t.hero.cta}
          </Link>
          <a href="#how-it-works" className="btn-secondary text-lg px-8 py-4">
            {t.hero.ctaSecondary}
          </a>
        </div>

        <div className="mt-16 relative">
          <div className="rounded-2xl p-1" style={{ background: "var(--gradient)" }}>
            <div className="rounded-xl p-6" style={{ background: "var(--bg-secondary)" }}>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <div className="font-mono text-sm text-left" style={{ color: "var(--text-secondary)" }}>
                <p className="mb-2"><span style={{ color: "var(--accent)" }}>$</span> devpulse generate</p>
                <p className="mb-2 text-green-400">✓ GitHub activity analyzed (47 commits, 3 PRs)</p>
                <p className="mb-2 text-green-400">✓ Voice profile loaded</p>
                <p className="mb-2 text-green-400">✓ 5 posts generated</p>
                <p className="mb-2"><span className="text-blue-400">→ LinkedIn:</span> "Just shipped the onboarding flow for DevPulse..."</p>
                <p className="mb-2"><span className="text-blue-400">→ Twitter:</span> "Week 3 of building in public. Mistral AI integration is 🔥"</p>
                <p><span style={{ color: "var(--accent)" }}>$</span> <span className="animate-pulse">_</span></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
