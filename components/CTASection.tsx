"use client";

import Link from "next/link";
import { useTranslation } from "@/lib/i18n";

export default function CTASection() {
  const { t } = useTranslation();

  return (
    <section className="section">
      <div className="container">
        <div className="relative rounded-3xl p-12 md:p-16 text-center overflow-hidden" style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}>
          <div className="glow glow-purple" style={{ top: "-100px", right: "-100px", opacity: 0.1 }} />
          <div className="glow glow-blue" style={{ bottom: "-100px", left: "-100px", opacity: 0.1 }} />
          <h2 className="text-4xl md:text-5xl font-bold mb-4 relative z-10">{t.cta.title}</h2>
          <p className="text-lg mb-8 relative z-10" style={{ color: "var(--text-secondary)" }}>{t.cta.subtitle}</p>
          <Link href="/onboarding" className="btn-primary text-lg px-10 py-4 relative z-10 inline-block">
            {t.cta.button}
          </Link>
        </div>
      </div>
    </section>
  );
}
